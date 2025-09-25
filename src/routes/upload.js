import express from "express"
import { upload } from "../middleware/multer.middleware.js";
let uploadRouter = express.Router()


uploadRouter.post("/upload", upload.single("file"), (req, res) => {
    console.log(req.body, req.file)
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }
        console.log("Uploaded file:", JSON.stringify(req.file, null, 2));
        res.json({
            success: true,
            message: "Successfully uploaded",
            file: req.file
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message
        });
    }

})

export default uploadRouter

