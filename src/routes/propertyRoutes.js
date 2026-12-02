import express from "express";
import { adminAuth } from "../middleware/adminAuth.middleware.js";
import { getProperties, getPropertyById } from "../controllers/admin/properties/property.controller.js";


const router=express.Router();

router.get("/",adminAuth,getProperties);
router.get("/:id",adminAuth,getPropertyById);
router.patch("/:id/edit",adminAuth,)


export default router;