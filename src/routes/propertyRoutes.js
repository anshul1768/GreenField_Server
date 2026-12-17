import express from "express";
import { adminAuth } from "../middleware/adminAuth.middleware.js";
import { getProperties, getPropertyById, updatePropertyById } from "../controllers/admin/properties/property.controller.js";
import uploadProjectImages from "../middleware/upload.middleware.js";

const router=express.Router();

router.get("/",adminAuth,getProperties);
router.get("/:id",adminAuth,getPropertyById);
router.patch(
  "/:id/edit",

  (req, res, next) => {
    console.log("1. Update route reached");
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
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    next();
  },

  updatePropertyById
);

export default router;