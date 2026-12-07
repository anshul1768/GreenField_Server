

//create testimonial

import Testimonial from "../../../database/models/testimonial.model.js";
import { ApiResponse } from "../../utils/ApiResponse.js";


const createTestimonial=async(req,res)=>{
    try {
        const {name,role,location,isPublished,rating,review}=req.body;

    if(!role || !rating || !review){
        res.status(404).json(new ApiResponse(404,"Bad Request"));
    }
    name?.trim();
    location?.trim();
    role?.trim();
    const newTestimonial=await  new Testimonial({
        name,
        location,
        role,
        review,
        rating,
        isPublished,
    });

    await newTestimonial.save();
    

    res.status(201).json(201,"New teatimonial created");
    } catch (error) {
        res.status(500).json(500,"Internal Server Error");
    }
}


const getTestimonials = async (req, res) => {
    try {
        const testimonials = await Testimonial.find({
            isPublished: true
        }).sort({ createdAt: -1 });

        return res.status(200).json(
            new ApiResponse(
                200,
                "Testimonials fetched successfully",
                testimonials
            )
        );

    } catch (error) {
        console.error("Get Testimonials Error:", error);

        return res.status(500).json(
            new ApiResponse(500, "Internal Server Error")
        );
    }
};

export {createTestimonial,getTestimonials};