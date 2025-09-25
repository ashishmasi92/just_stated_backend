import mongoose from "mongoose";


const todoSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    title: {
        type: String,
required:true
    },
    description: {
        type: String,
        maxlength: 100
    },

    completed: {
        type: Boolean,
        default: false
    }

},
    { timestamps: true })


export const Todo = mongoose.model("todo", todoSchema)

