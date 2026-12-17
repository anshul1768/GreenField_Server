import Property from "../../../../database/models/property.model.js";
import { ApiResponse } from "../../../utils/ApiResponse.js";

const getProperties = async (req,res) => {
  try {
    const allProperties = await Property.find();
  if (!allProperties.length === 0) {
    res.status(200).json(new ApiResponse(200, "No properties found", []));
  }

  res
    .status(200)
    .json(
      new ApiResponse(200, "Properties fetched successfully", allProperties),
    );
  } catch (error) {
    res.status(500).json(new ApiResponse(500,"Internal Server Error"));
  }
  // console.log(allProperties);
};


const getPropertyById=async(req,res)=>{
    try {
        const singleProperty=await Property.findById(req.params.id);

    if(!singleProperty){
        res.status(404).json(new ApiResponse(404,"Property doesn't exists"));
    }

    res.status(200).json(new ApiResponse(200,"Property fetched successfully",singleProperty));
    } catch (error) {
        res.status(500).json(new ApiResponse(500,"Internal Server Error"));
    }
}


const updatePropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await Property.findById(id);

    if (!property) {
      throw new ApiError(404, "Property not found");
    }

    const body = req.body || {};

    // Update only fields that are present
    const simpleFields = [
      "propertyName",
      "propertyPrice",
      "propertyType",
      "propertySize",
      "propertyLocation",
      "status",
    ];

    simpleFields.forEach((field) => {
      if (body[field] !== undefined) {
        property[field] = body[field];
      }
    });

    // Parse JSON fields only when provided
    const jsonFields = ["amenities", "faqs", "connectivity"];

    jsonFields.forEach((field) => {
      if (body[field] !== undefined) {
        try {
          const parsed = JSON.parse(body[field]);

          if (!Array.isArray(parsed)) {
            throw new Error(`${field} must be an array`);
          }

          property[field] = parsed;
        } catch (error) {
          throw new ApiError(400, `Invalid ${field} format`);
        }
      }
    });

    // Update thumbnail only when a new one is uploaded
    const thumbnailFile = req.files?.thumbnail?.[0];

    if (thumbnailFile) {
      // Existing Cloudinary image cleanup can be added here
      property.propertyThumbnail = {
        url: thumbnailFile.path || thumbnailFile.secure_url,
        public_id: thumbnailFile.filename || thumbnailFile.public_id,
      };
    }

    // Update gallery only when existingImages or new images are provided
    const imagesFile = req.files?.images || [];

    if (body.existingImages !== undefined || imagesFile.length > 0) {
      let existingImages;

      if (body.existingImages !== undefined) {
        try {
          existingImages = JSON.parse(body.existingImages);

          if (!Array.isArray(existingImages)) {
            throw new Error("existingImages must be an array");
          }
        } catch {
          throw new ApiError(400, "Invalid existingImages format");
        }
      } else {
        existingImages = property.propertyImages || [];
      }

      const newImages = imagesFile.map((image) => ({
        name: image.originalname,
        url: image.path || image.secure_url,
        public_id: image.filename || image.public_id,
      }));

      property.propertyImages = [
        ...existingImages,
        ...newImages,
      ];
    }

    await property.save();

    return res.status(200).json(
      new ApiResponse(200, property, "Property updated successfully")
    );

  } catch (error) {
    console.error("Update Property Error:", error);

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(500, error.message || "Failed to update property");
  }
};

export { getProperties ,getPropertyById,updatePropertyById};
