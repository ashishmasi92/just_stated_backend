import mongoose from "mongoose";
import bcrypt from "bcrypt"


const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true
    },
    password: {
        type: String,
    }
})

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return
    }

    this.password = await bcrypt.hash(this.password, 10)
    next()

})

userSchema.method.isPasswordCorrect = async function (password) {

    let isCorrect = await bcrypt.compare(password, this.password)

    return isCorrect

}

export default User = mongoose.model("user", userSchema)