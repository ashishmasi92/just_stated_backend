import multer from "multer";
import fs from "fs"
import path from "path";


const dir = path.resolve("public/temp")


let storage = multer.diskStorage({
    destination:(req,file,cb) =>{
        cb(null,dir)
    },
    filename: function (req,file,cb){
        
        cb(null, `${Date.now()}-${file.originalname.split(".").join(".")}`)
    }
})






export const upload = multer({
    storage:storage
   
})