import WorkoutPlan from "../models/workoutPlan.js";

class WorkoutService {

    async createWorkout(userId, workoutData) {
        const plan = new WorkoutPlan({
            ...workoutData,
            userId: userId // ensure the plan belongs to the logged-in user
        });

        return await plan.save();
    }

    async getActiveWorkout(userId) {
        return await WorkoutPlan.find({
            userId: userId,
            status: "In Progress"
        })
        .populate("exercises.exerciseId")
        .sort({ scheduledAt: 1})
    }

    async updateWorkout(workoutId, userId, updateData) {
        const updatedPlan = await WorkoutPlan.findOneAndUpdate(
            { _id: workoutId, userId: userId },
            { $set: updateData },
            { new: true, runValidators: true }
        ).populate("exercises.exerciseId");

        if (!updatedPlan) {
            throw new Error("Workout plan not found or unauthorized to update.")
        }

        return updatedPlan;
    }

    async deleteWorkout(workoutId, userId) {
        const deletedPlan = await WorkoutPlan.findOneAndDelete({
            _id: workoutId,
            userId: userId // ensures ownership check
        });

        if (!deletedPlan) {
            throw new Error("Workout plan not found or unauthorized to delete.");
        }

        return { message: "Workout plan successfully deleted." };
    }

    async getProgressReport(userId) {
        const completedWorkouts = await WorkoutPlan.find({
          userId: userId,
          status: "Completed"  
        }).populate("exercises.exerciseId");

        // basic progress calculations
        const totalWorkouts = completedWorkouts.length;

        let totalExercisesTracked = 0;
        completedWorkouts.forEach(plan => {
            totalExercisesTracked += plan.exercises.length;
        })

        return {
            summary: {
                totalCompletedWorkouts: totalWorkouts,
                totalExercisesLogged: totalExercisesTracked
            },
            history: completedWorkouts
        };
    }
}

export default new WorkoutService();