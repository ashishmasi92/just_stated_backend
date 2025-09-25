import express from "express"
import {
    register,
    login,
    logout,
    generateRefreshNewToken,
    resetPasswordForLoginUser,
    changeAvatar
} from "../controllers/user.controller.js"
import { upload } from "../middleware/multer.middleware.js"
import verifyToken from "../middleware/verifyToken.js"

let userRouter = express.Router()

userRouter.post("/register",
    upload.fields(
        [
            { name: "avatar", maxCount: 1 },
            { name: "coverImage", maxCount: 1 }
        ]
    )
    , register)
userRouter.post("/login", login)
userRouter.delete("/logout", verifyToken, logout)
userRouter.get("/refresh-token", generateRefreshNewToken)
userRouter.post("/reset-password", verifyToken, resetPasswordForLoginUser)
userRouter.patch("/update-avatar",verifyToken,upload.single("avatar"),changeAvatar)

export default userRouter