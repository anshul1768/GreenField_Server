import express from "express";
import uploadProjectImages from "../middleware/upload.middleware.js";
import { createProject } from "../controllers/project.controller.js";
import { adminAuth } from "../middleware/adminAuth.middleware.js";
const router=express.Router();

//

// router.post("/create-property",adminAuth,uploadProjectImages,createProject);
router.post(
  "/create-property",

  (req, res, next) => {
    console.log("1. Route reached");
    next();
  },

  adminAuth,

  (req, res, next) => {
    console.log("2. Admin authenticated");
    next();
  },

  uploadProjectImages,

  (req, res, next) => {
    console.log("3. Multer executed");
    console.log("FILES:", req.files);
    next();
  },

  createProject
);



export default router;