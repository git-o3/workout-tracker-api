import mongoose from "mongoose";


const Schema = mongoose.Schema

const exerciseSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },
    description : {
        type: String
    },
    category : {
        type: String,
        enum: ["cardio", "strength", "flexibility"],
    },
    muscleGroup: {
        type: String
    }
})

const Exercise = mongoose.model("Exercise", exerciseSchema)

export default Exercise;