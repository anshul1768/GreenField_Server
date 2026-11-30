
import { ApiResponse } from "../utils/ApiResponse.js";
import Property from "../../database/models/property.model.js";
import { ApiError } from "../utils/ApiError.js";

const createProject = async (req, res) => {
  const {
    propertyName,
    propertyPrice,
    propertyType,
    propertySize,
    propertyLocation,
    status,
    amenities,
    faqs,
    connectivity,
  } = req.body;

  console.log("rquest body dekho.")
  console.log(req.body);
  // Uploaded files

  console.log("REQ FILES:", req.files);

console.log("THUMBNAIL:", req.files?.thumbnail);
console.log("THUMBNAIL FIRST:", req.files?.thumbnail?.[0]);

console.log("IMAGES:", req.files?.images);
  const thumbnailFile = req.files?.thumbnail?.[0];
  const imagesFile = req.files?.images || [];

  // Validate required fields
  if (
    !propertyName?.trim() ||
    propertyPrice === undefined ||
    propertyPrice === "" ||
    !propertyType ||
    !propertySize?.trim() ||
    !propertyLocation?.trim()
  ) {
    throw new ApiError(400, "Please provide all required property details");
  }

  if (Number(propertyPrice) < 0 || !Number.isFinite(Number(propertyPrice))) {
    throw new ApiError(400, "Invalid property price");
  }

  // Check existing property
  const existingProperty = await Property.findOne({
    propertyName: propertyName.trim(),
  });

  if (existingProperty) {
    throw new ApiError(409, "Property already exists");
  }

  // Parse JSON fields
  let parsedAmenities = [];
  let parsedFaqs = [];
  let parsedConnectivity = [];

  try {
    parsedAmenities = JSON.parse(amenities || "[]");
    parsedFaqs = JSON.parse(faqs || "[]");
    parsedConnectivity = JSON.parse(connectivity || "[]");

    if (
      !Array.isArray(parsedAmenities) ||
      !Array.isArray(parsedFaqs) ||
      !Array.isArray(parsedConnectivity)
    ) {
      throw new Error("Expected arrays");
    }
  } catch (error) {
    throw new ApiError(400, "Invalid JSON format in property details");
  }

  // Validate thumbnail
  if (!thumbnailFile) {
    throw new ApiError(400, "Property thumbnail is required");
  }

  // Prepare additional images
  const images = imagesFile.map((image) => ({
    url: image.secure_url,
    public_id: image.public_id,
  }));

  // Prepare thumbnail
  const thumbnailDetails = {
    url: thumbnailFile.secure_url,
    public_id: thumbnailFile.public_id,
  };

  // Create property
  const property = await Property.create({
    propertyName: propertyName.trim(),
    propertyPrice: Number(propertyPrice),
    propertyType,
    propertySize: propertySize.trim(),
    propertyLocation: propertyLocation.trim(),
    propertyThumbnail: thumbnailDetails,
    propertyImages: images,
    status: status || "Available",
    amenities: parsedAmenities,
    faqs: parsedFaqs,
    connectivity: parsedConnectivity,
  });

  return res.status(201).json(
    new ApiResponse(
      201,
      property,
      "Property added successfully"
    )
  );
};

export { createProject };
