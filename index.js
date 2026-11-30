import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import healthRouter from "./src/routes/healthCheckRoutes.js";
import connectDB from "./database/connection.js";
import adminRouter from "./src/routes/adminRoutes.js"
import projectRouter from "./src/routes/adminUploadRoutes.js"
import siteRouter from "./src/routes/siteVisitRoutes.js"
import cookieParser from "cookie-parser";
import { getProjects, getSingleProject } from "./src/controllers/public projects/getProjectController.js";

import leadsRouter from "./src/routes/lead.route.js";
const port =process.env.PORT||8706;
const  app=express();

//middlewares
app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}))

//healthcheck route
app.use("/api/health",healthRouter);

//public routes for project fetching and leads fetching.

app.use("/api/public/getprojects",getProjects);
app.use("/api/public/getproject/:id",getSingleProject);

//admin routes

app.use("/api/admin",adminRouter);
app.use("/api/admin/project",projectRouter);

//leads route
app.use("/api/admin/leads",leadsRouter);

//site visit route
app.use("/api/user/site_visit",siteRouter);

connectDB();
app.listen(port,()=>{
    const url=`http://localhost:${port}/api/health/`
    console.log(`Server is up on ${url} `)
})