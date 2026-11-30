import Property from "../../../database/models/property.model.js"
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import mongoose from "mongoose";
const getProjects=async(req,res)=>{
     try {
        const properties=await Property.find() || [];

        return res.status(200).json(new ApiResponse(201,"properties fetched successfully",properties));


     } catch (error) {
        throw new ApiError(500,"Internal Server Error");
     }
     

}

const getSingleProject=async(req,res)=>{
   const {id}=req.params;
   if (!mongoose.Types.ObjectId.isValid(id)) {
  throw new ApiError(400, "Invalid property ID");
}
   const property=await Property.findById(id);

   if (!property) {
    throw new ApiError(404, "Property not found");
  }


  return res.status(200).json(
    new ApiResponse(
      200,
      "Property fetched successfully",
      property
    )
  );

}

export {getProjects,getSingleProject};