import express from "express";
import { siteVisit } from "../controllers/site/siteVisit.controller.js";
const router=express.Router();

router.post("/",siteVisit);


export default router;