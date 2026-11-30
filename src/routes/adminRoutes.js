import express from "express";
import { dashboardDetails, login, register } from "../controllers/admin/adminController.js";
import { adminAuth } from "../middleware/adminAuth.middleware.js";
import { getCurrentAdmin } from "../controllers/admin/adminController.js";
const router=express.Router();

router.post("/register",register)
router.post("/login",login)
router.get("/me",adminAuth,getCurrentAdmin)
router.get("/dashboarddetails",adminAuth,dashboardDetails)
// router.post("/create")





export default router