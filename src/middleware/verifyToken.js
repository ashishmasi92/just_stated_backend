import { User } from "../model/youtube/user.model.js";
import customResponse from "../utils/customResponse.js";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

async function verifyToken(req, res, next) {

    try {

        let headerToken = req.headers?.authorization

        let token = req.cookies?.refreshtoken || headerToken


        if (!token) {
            return customResponse(res, 400, false, "user don't have token ")
        }


        if (token.startsWith("Bearer")) {
            token = token.replace("Bearer ", "")
        }




        let decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET)

        console.log(decoded);

        if (!decoded) {
            return customResponse(res, 400, false, "invaild token")
        }


        let foundUser = await User.findById(decoded.id)

        if (!foundUser) {
            return customResponse(res, 400, false, "no user exist sign in please")
        }



        req.userInfo = foundUser

        next()

    } catch (error) {
        console.log("error", error);
        return customResponse(res, 500, false, "internal error")

    }

}



export default verifyToken