import mongoose from "mongoose";



const videoSchema = new mongoose.Schema({

    videoFile: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        tpye: String,
        required: true,
    },
    duration: {
        type: String,
        required: true
    },
    view: {
        type: Number,
        default: 0
    },
    isPublished: {
        type: Boolean,
        default: true
    },
    onwer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }


},
    { timestamps: true })


const Video = mongoose.model("Video", videoSchema)

export default Video