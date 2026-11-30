import express from "express";
import { adminAuth } from "../middleware/adminAuth.middleware.js";
import { addCallNote, getLeadById, leads, updateLeadStatus } from "../controllers/admin/leads/lead.controller.js";


const router=express.Router();


router.get("/",adminAuth,leads);
router.get("/:id",adminAuth,getLeadById);
router.patch("/:id/status",adminAuth,updateLeadStatus);
router.post("/:id/notes",adminAuth,addCallNote);

export default router;