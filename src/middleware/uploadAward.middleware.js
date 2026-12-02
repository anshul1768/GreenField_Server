import multer from "multer";

import cloudinary from "../utils/cloudinary.config.js";

import { CloudinaryStorage } from "multer-storage-cloudinary-v2";



const storage=new CloudinaryStorage({
    cloudinary,
    params:{
        folder:"greenField-RS/awards",
        allowed_formats:["jpg","jpeg","png","webp"]
    },
});


const uploadAwardImage=multer({
    storage,
    limits:{
        fileSize:10*1024*1024,
    }
}).single("image");


export default uploadAwardImage;
