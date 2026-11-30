import Lead from "../../../../database/models/leads.model.js";
import { ApiError } from "../../../utils/ApiError.js";
import { ApiResponse } from "../../../utils/ApiResponse.js";

const leads = async (req, res) => {
  try {
    const allLeads = await Lead.find().populate(
      "projectInterested",
      "propertyName",
    );

    if (allLeads.length === 0) {
      res.status(200).json(new ApiResponse(200, "No leads found"));
    }

    res
      .status(200)
      .json(new ApiResponse(200, "Leads fetched successfully", allLeads));
  } catch (error) {
    res.staus(500).json(new ApiResponse(500, "Internal Server Error"));
  }
};

const getLeadById = async (req, res) => {
  try {
    const { id } = req.params;
    const singleLead = await Lead.findById(req.params.id)
      .populate("projectInterested", "propertyName");


    if (!singleLead) {
      res.status(404).json(new ApiResponse(200, "Lead not found"));
    }

    res
      .status(200)
      .json(new ApiResponse(200, "Lead Fetched successfully", singleLead));
  } catch (error) {
    res.status(500).json(new ApiResponse(500,"Internal Server Error"));
  }
};


const updateLeadStatus=async(req,res)=>{
    try {
        const id=req.params.id;
        const {status}=req.body;
    if(!id || !status){
        res.status(400).json(new ApiResponse(400,"Id or status missing"));
    }
    const lead=await Lead.findById(id);

    if(!lead){
        res.status(404).json(new ApiResponse(404,"Customer Not Found"));
    }

    lead.status=status;
    await lead.save();
    res.status(200).json(new ApiResponse(200,"Status updated successfully"))

    } catch (error) {
        res.status(500).json(new ApiResponse(500,"Internal Server Error"));
    }
    
}

const addCallNote=async(req,res)=>{
    try {
        const {note}=req.body;

     if (!note || !note.trim()) {
      return res.status(400).json(
        new ApiResponse(400, "Please enter conversation details")
      );
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          callNotes: {
            note: note.trim(),
            createdAt: new Date(),
          },
        },
      },
      { new: true, runValidators: true }
    );
    if (!lead) {
      return res.status(404).json(
        new ApiResponse(404, "Lead not found")
      );
    }

    return res.status(200).json(
      new ApiResponse(200, "Call note added successfully", lead)
    );
    } catch (error) {
        console.error(error);
    return res.status(500).json(
      new ApiResponse(500, "Internal Server Error")
    );
    }
  } 
  

export { leads, getLeadById , updateLeadStatus,addCallNote};
