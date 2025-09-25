import express from "express";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import fs from "fs"
// import pkg from "multer-storage-cloudinary";
// let { CloudinaryStorage } = pkg

dotenv.config()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_CLOUD_API_KEY,
    api_secret: process.env.CLOUDINARY_CLOUD_SECRET_KEY, // ✅ fixed typo here
});


export const uploadfile = async (localfilePath) => {
    try {
        if (!localfilePath) {
            throw new Error("no file provided")
        }

        let response = await cloudinary.uploader.upload(localfilePath, {
            resource_type: "auto",
            folder: "image_uploads"
        })

        // file has been uploaded
        // console.log("file", response);
        fs.unlinkSync(localfilePath)
        return {
            success: true,
            cloudinary: response
        }

    } catch (error) {
        fs.unlinkSync(localfilePath)
        console.error('Cloudinary upload failed:', error.message);
        return {
            success: false,
            error: error
        }
    }

}


export default uploadfile

















// const storage = new CloudinaryStorage({
//     cloudinary: cloudinary,
//     params: {
//         folder: "user_upload",
//         format: async (req, file) => "png",
//         public_id: (req, file) => {
//             const nameWithoutExt = file.originalname.split(".")[0];
//             return `${Date.now()}-${nameWithoutExt}`;
//         }
//     }

// })


// const upload = multer({ storage: storage, limits: { fileSize: 100 * 1024 * 1024 } })



// export default upload