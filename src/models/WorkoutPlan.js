import mongoose from "mongoose";

const Schema = mongoose.Schema

const workoutPlanSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    name: {
        type: String,
        required: true
    },
    exercises: [
        {
            exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: "Exercise", required: true },
            sets: Number,
            reps: Number,
            weight: Number,
            weightUnit: {
                type: String,
                enum: [ "lbs", "kg"],
                default: "lbs"
            }
        }
    ],
    scheduledAt: {
        type: Date,
        required: true
    },
    comments: String,
    status: {
        type: String,
        enum: ["In Progress","Completed"],
        default: "In Progress"
    }
}, { timestamps: true })

const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema)

export default WorkoutPlan

