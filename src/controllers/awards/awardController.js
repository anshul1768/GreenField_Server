

//create award

import Award from "../../../database/models/awards.model.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

const createAward=async(req,res)=>{
    try {
        const {title,ceremonyName,location,description} = req.body;

    if(!title || !ceremonyName || !location || !description){
        resizeBy.status(400).json(new ApiResponse(400,"Bad Request"));
    }
    const image={
        url:req.file.secure_url,
        public_id:req.file.public_id
    }
    const newAward=await new Award({
        title,
        ceremonyName,
        location,
        description,
        image:image
    });
    newAward.save();
    console.log(newAward);

    res.status(201).json(new ApiResponse(201,"Award created successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500,"Internal Server Error"));
    }
}

const getAwards=async(req,res)=>{
    try {
        const allAwards=await Award.find();

    if(!allAwards){
        res.status(404).json(new ApiResponse(404,"No awards found"));
    }

    res.status(200).json(new ApiResponse(200,"Awards fetched successfully",allAwards));
    } catch (error) {
        res.status(500).json(500,"Internal Server Error");
    }
}

export {createAward,getAwards};