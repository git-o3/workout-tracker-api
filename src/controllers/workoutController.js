import { asyncHandler } from "../middleware/asyncHandler.js";
import WorkoutService from "../services/workoutService.js";

export const createWorkoutPlan = asyncHandler(async (req, res) => {
    const workoutPlan = await WorkoutService.createWorkout(req.user.id, req.body);

    res.status(201).json(workoutPlan)
});

export const getActiveWorkoutPlans = asyncHandler(async (req, res) => {
    const plans = await WorkoutService.getActiveWorkout(req.user.id);

    res.status(200).json(plans);
});

export const updateWorkoutPlan = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const updatedPlan = await WorkoutService.updateWorkoutout(id, req.user.id, req.body);

    res.status(200).json(updatedPlan);
});

export const deleteWorkoutPlan = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const result = await WorkoutService.deleteWorkout(id, req.user.id);

    res.status(200).json(result);
});

export const getWorkoutReport = asyncHandler(async (req, res) => {
    const report = await WorkoutService.getProgressReport(req.user.id);

    res.status(200).json(report);
});