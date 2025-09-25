import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const userschema = new mongoose.Schema({

    watchHistroy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video"
    }],
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        index: true

    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },


    avatar: {
        type: String,

    },
    coverImage: {
        type: String
    },
    password: {
        type: String,
        required: true,

    },
    refreshToken: {
        type: String,

    },


},
    { timestamps: true })

userschema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next()
    }

    this.password = await bcrypt.hash(this.password, 10)
    next()
})

userschema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password)

}
userschema.methods.generateAccessToken = function () {

    let token = jwt.sign({
        id: this._id,
        email: this.email,
        username: this.username
    },
        process.env.ACCESSS_TOKEN_SECRET,
        { expiresIn: "1d" }

    )

    return token
}


userschema.methods.generateRefreshToken = function () {
    let token = jwt.sign({
        id: this._id,

    },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "5d" }

    )

    return token

}





export const User = mongoose.model("User", userschema)

