import express from "express";
import { dashboardDetails, login, register } from "../controllers/admin/adminController.js";
import { adminAuth } from "../middleware/adminAuth.middleware.js";
import { getCurrentAdmin } from "../controllers/admin/adminController.js";
import { createTestimonial, getTestimonials } from "../controllers/testimonials/testimonial.controller.js";
import uploadAwardImage from "../middleware/uploadAward.middleware.js";
import { createAward, getAwards } from "../controllers/awards/awardController.js";
const router=express.Router();

router.post("/register",register)
router.post("/login",login)
router.get("/me",adminAuth,getCurrentAdmin)
router.get("/dashboarddetails",adminAuth,dashboardDetails)
router.post("/create-testimonial",adminAuth,createTestimonial);
router.post("/create-awards",adminAuth,uploadAwardImage,createAward);





export default router