
import { ApiResponse } from "../utils/ApiResponse.js";
import Property from "../../database/models/property.model.js";
import { ApiError } from "../utils/ApiError.js";


const createProject = async (req, res) => {
  //

console.log("BODY:", req.body);
console.log("FILES:", req.files);

console.log("CHECK:", {
  propertyName: req.body.propertyName,
  propertyPrice: req.body.propertyPrice,
  propertyType: req.body.propertyType,
  propertySize: req.body.propertySize,
  propertyLocation: req.body.propertyLocation,
  thumbnail: req.files?.thumbnail?.[0],
  images: req.files?.images,
});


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
    imageNames,
  } = req.body;

  console.log("REQUEST BODY:", req.body);
  console.log("REQ FILES:", req.files);

  // Uploaded files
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

  if (
    Number(propertyPrice) < 0 ||
    !Number.isFinite(Number(propertyPrice))
  ) {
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
  let parsedImageNames = [];

  try {
    parsedAmenities = JSON.parse(amenities || "[]");
    parsedFaqs = JSON.parse(faqs || "[]");
    parsedConnectivity = JSON.parse(connectivity || "[]");
    parsedImageNames = JSON.parse(imageNames || "[]");

    if (
      !Array.isArray(parsedAmenities) ||
      !Array.isArray(parsedFaqs) ||
      !Array.isArray(parsedConnectivity) ||
      !Array.isArray(parsedImageNames)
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

  // Validate additional images
  if (!imagesFile.length) {
    throw new ApiError(400, "At least one property image is required");
  }

  // Validate image names count
  if (parsedImageNames.length !== imagesFile.length) {
    throw new ApiError(
      400,
      "Every property image must have a corresponding name"
    );
  }

  // Validate individual image names
  if (
    parsedImageNames.some(
      (name) => typeof name !== "string" || !name.trim()
    )
  ) {
    throw new ApiError(400, "Please provide a valid name for every image");
  }

  // Prepare additional images
  const images = imagesFile.map((image, index) => ({
    name: parsedImageNames[index].trim(),

    // CloudinaryStorage commonly provides path and filename.
    // Keep fallbacks in case your adapter provides secure_url/public_id.
    url: image.path || image.secure_url,
    public_id: image.filename || image.public_id,
  }));

  // Validate uploaded image data
  if (
    images.some((image) => !image.url || !image.public_id)
  ) {
    throw new ApiError(400, "Unable to read uploaded image details");
  }

  // Prepare thumbnail
  const thumbnailDetails = {
    url: thumbnailFile.path || thumbnailFile.secure_url,
    public_id: thumbnailFile.filename || thumbnailFile.public_id,
  };

  if (!thumbnailDetails.url || !thumbnailDetails.public_id) {
    throw new ApiError(400, "Unable to read thumbnail details");
  }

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
