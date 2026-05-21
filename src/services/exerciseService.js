import Exercise from "../models/exercise.js";

class ExerciseService {
    
    async getAllAvailable(userId) {
        return await Exercise.find({
            $or: [
                {userId: null }, 
                { userId: userId } // user's custom exercises
            ]
        });
    }

    async createCustom(userId, exerciseData) {
        const customExercise = new Exercise({
            ...exerciseData,
            userId: userId
        });
        return await customExercise.save();
    }

    async updateCustom(exerciseId, userId, updateData) {
        const updatedExercise = await Exercise.findOneAndUpdate(
            { _id: exerciseId, userId: userId },
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedExercise) {
            throw new Error("Exercise not found or you're unauthorized to update it.")
        }

        return updatedExercise
    }

    async deleteCustom(exerciseId, userId) {
        const deletedExercise = await Exercise.findOneAndDelete({
            _id: exerciseId,
            userId: userId // ensures they own it
        });

        if (!deletedExercise) {
            throw new Error("Exercise not found or you're unauthorized to delete it.")
        }

        return { message: "Custom exercise successfully deleted."};
    }
}

export default new ExerciseService();