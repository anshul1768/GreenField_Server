import multer from "multer";

import cloudinary from "../utils/cloudinary.config.js";

import { CloudinaryStorage } from "multer-storage-cloudinary-v2";

const storage= new CloudinaryStorage({
    cloudinary,
    params:{
        folder: "greenField-RS",
        allowed_formats: ["jpg", "jpeg", "png", "webp"
        ]
    }
})




const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB per file
        files: 10 // 1 thumbnail + 9 gallery images
    }
});
const uploadProjectImages = upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "images", maxCount: 9 }
]);

export default uploadProjectImages;