import Lead from "../../../database/models/leads.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
const siteVisit=async(req,res)=>{

    try {
        const {customerName,customerPhone,customerEmail,projectInterested,budget,source,status,sessionId,consentToContact}=req.body;

    const customer=await Lead.findOne({customerPhone});

    if(customer){
        throw new ApiError(409,"Customer already exists.")
    }

    const newCustomer=await Lead.create({
        customerName,
        customerPhone,
        customerEmail,
        projectInterested,
        budget,
        source,
        status,
        sessionId,
        consentToContact
    });

    if(!newCustomer){
        throw new ApiError(500,"Internal Server Error");
    }

    res.status(201).json(new ApiResponse(201,"Customer added successfully"));

    } catch (error) {
        throw new ApiError(500,"Internal server Error");
    }
}

export {siteVisit};