import { User } from "../model/youtube/user.model.js";
import jwt from "jsonwebtoken";
import uploadfile from "../utils/uploadfile.js";
import customResponse from "../utils/customResponse.js"
import fs from "fs"

async function resetPasswordForLoginUser(req, res) {

    try {
        let { oldPassword, newPassword, confirmPassword } = req.body

        if (!oldPassword || !newPassword || !confirmPassword) {
            return customResponse(res, 400, false, "you haven't provide any field")
        }


        if (newPassword !== confirmPassword) {
            return customResponse(res, 400, false, "New password and confirm password do not match")
        }


        let id = req.userInfo._id


        let user = await User.findById(id)

        if (!user) {
            return customResponse(res, 400, false, "user not found")
        }

        const isMatch = await user.isPasswordCorrect(oldPassword)
        if (!isMatch) {

            return customResponse(res, 400, false, "old password is incorrect")
        }

        user.password = newPassword;
        let save = await user.save({ validateBeforeSave: false })

        return customResponse(res, 200, true, "password reset succesfully")
    } catch (error) {
        console.log("reset password error ", error)
        return customResponse(res, 500, false, "internal error")
    }

}


const generateAccessAndRefreshToken = async (userid) => {
    try {
        let user = await User.findById(userid)
        if (!user) {
            throw new Error("no user found for token")
        }

        let token1 = user.genrateAccessToken()
        let tokenRefresh2 = user.genrateRefreshToken()

        user.refreshToken = tokenRefresh2;

        let save = await user.save({ validateBeforeSave: false })

        return {
            accessToken: token1,
            refreshToken: tokenRefresh2
        }

    } catch (error) {

        return customResponse(res, 500, false, "error occur ")


    }

}

async function generateRefreshNewToken(req, res) {
    try {

        let token = req.cookies?.refreshtoken || req.headers?.authorization



        if (!token) {
            return customResponse(res, 400, false, "unathorized token")
        }

        if (token.startsWith("Bearer")) {
            token = token.replace("Bearer ", "")
        }


        let decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET,)



        if (!decoded) {
            return customResponse(res, 400, false, "invalid token")
        }

        let user = await User.findById(decoded.id)

        if (!user) {
            return customResponse(res, 400, false, "invalid refresh token")
        }
        // console.log(token);
        // console.log(user.refreshToken);

        if (token !== user.refreshToken) {
            return customResponse(res, 400, false, "refresh token is not same")
        }

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        }

        let { refreshToken, accessToken } = generateAccessAndRefreshToken(user._id)


        res.cookie("refreshtoken", refreshToken, options)
        res.cookie("accesstoken", accessToken, options)
        return customResponse(res, 200, true, "token refresh successfully", { accessToken })

    } catch (error) {
        console.log("token refresh error ", error);

        return customResponse(res, 500, false, "internal error occur",)


    }

}



async function register(req, res) {
    const { fullName, username, email, password } = req.body;

    // Basic validation
    if ([fullName, username, email, password].some(v => !v?.trim())) {
        return customResponse(res, 400, false, "All fields are required");
    }

    if (password.length < 6) {
        return customResponse(res, 400, false, "Minimum password length is 6 characters");
    }

    if (!email.includes("@")) {
        return customResponse(res, 400, false, "Email must include '@'");
    }

    try {
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return customResponse(res, 400, false, "User already exists");
        }


        const avatarLocalPath = req.files?.avatar?.[0]?.path;
        const coverLocalPath = req.files?.coverImage?.[0]?.path;

        if (!avatarLocalPath) {
            return customResponse(res, 400, false, "Avatar image is required");
        }

        const avatar = await uploadfile(avatarLocalPath);
        const coverImg = coverLocalPath ? await uploadfile(coverLocalPath) : { cloudinary: { url: "" }, success: true };

        if ((coverLocalPath && !coverImg.success)) {
            return customResponse(res, 400, false, "File upload error occurred");
        }


        const newUser = new User({
            fullName,
            username,
            email,
            password,
            avatar: avatar.cloudinary.url,
            coverImage: coverImg.cloudinary.url,
            refreshToken: token

        });

        const savedUser = await newUser.save();





        if (!savedUser) {
            return customResponse(res, 400, false, "Failed to save user");
        }

        return customResponse(res, 200, true, "User registered successfully", savedUser);

    } catch (error) {
        return customResponse(res, 500, false, "Internal server error", error.message);
    }
}




// login process


async function login(req, res) {

    let { email, password } = req.body


    if (!email || !password) {
        return customResponse(res, 400, false, "fill all the required field")
    }

    try {



        let userExist = await User.findOne({ email })

        if (!userExist) {
            return customResponse(res, 400, false, "no user found")
        }


        let isMatch = await userExist.isPasswordCorrect(password)



        if (!isMatch) {
            return customResponse(res, 400, false, "password is incorrect")
        }

        let { accessToken, refreshToken } = await userExist.generateAccessAndRefreshToken(userExist._id)

        const option = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "Strict",
            // maxAge: 2 * 60 * 60 * 1000
        }

        res.cookie("accessToken", accessToken, option);
        res.cookie("refreshToken", refreshToken, option);

        customResponse(res, 200, true, "user logged in successfully", userExist)

    } catch (error) {

        customResponse(res, 500, false, "internal error occur")

    }


}







async function logout(req, res) {

    try {
        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: true,
            sameSite: "strict"
        })
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: true,
            sameSite: "strict"
        })




        let user = req.userInfo
        user.refreshToken = null



        let save = await user.save()

        if (!save) {
            return customResponse(res, 400, false, "something went wrong while save")
        }

        customResponse(res, 200, true, "user logged out successfully ")

    } catch (error) {
        return customResponse(res, 500, false, "internal error occur during logout")
    }
}



function getCurrentUser(req, res) {
    return customResponse(res, 200, true, "current User", req.userInfo)
}




async function changeAvatar(req, res) {

    try {


        let id = req.userInfo._id;

        if (!id) {
            return customResponse(res, 400, false, "token unauthorized")
        }

        let user = await User.findById(id)

        if (!user) {
            return customResponse(res, 400, false, "unauthorized")
        }



        let avatarPath = req.file?.path
        console.log(avatarPath);

        if (!avatarPath) {
            return customResponse(res, 400, false, "No image uploaded");
        }

        let avatar = await uploadfile(avatarPath)
        // console.log(avatar.cloudinary.url);

        if (!avatar.cloudinary.url) {
            return customResponse(res, 400, false, "avatar file is missing")
        }

        user.avatar = avatar.cloudinary.url;
        let save = await user.save()





        if (!save) {
            return customResponse(res, 400, false, "error while save")
        }

        // fs.unlinkSync(avatarPath)
        customResponse(res, 200, true, "Avatar updated successfully", user.avatar)

    } catch (error) {
        return customResponse(res, 500, false, "internal error")
    }

}



export {
    register,
    login,
    logout,
    generateRefreshNewToken,
    resetPasswordForLoginUser,
    changeAvatar

}




