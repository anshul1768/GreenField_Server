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


const updatePropertyById=async(req,res)=>{
    const {id}=req.params.id;

    if(!id){
        res.status(404).json(new ApiResponse(404,"Id is missing"));
    }

    const propertyToUpdate=await Property.findById(id);


    if(!propertyToUpdate){
        res.status(404).json(new ApiResponse(404,"No property to find"));
    }

    
}

export { getProperties ,getPropertyById};
