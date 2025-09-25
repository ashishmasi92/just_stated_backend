import express, { urlencoded } from "express"
import "./src/db/db.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import fs from "fs"
import dotenv from "dotenv"

dotenv.config()

let app = express()
let port = process.env.PORT
app.use(cors({
    origin: "*"
}))



// Routes






app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))
app.use(cookieParser())
app.set("view engine", 'ejs')

//routes
import userRouter from "./src/routes/user.route.js"
import uploadRouter from "./src/routes/upload.js"


// 
app.use("/api/v1/users",userRouter)
// http://localhost:5004/api/v1/users
app.use(uploadRouter)


app.get("/", (req, res) => {

    // res.json({
    //     message: "hello world!!"
    // })
    res.render("root", { files: files })
})







app.listen(port, () => {
    console.log(`server is running on port ${port}`);

})







