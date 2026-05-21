import { asyncHandler } from "../middleware/asyncHandler.js";
import ExerciseService from "../services/exerciseService.js";

export const getExercises = asyncHandler(async (req, res) => {

    const exercises = await ExerciseService.getAllAvailable(req.user.id);

    res.status(200).json(exercises);
});

export const createExercise = asyncHandler(async(req, res) => {
    const customExercise = await ExerciseService.createCustom(req.user.id, req.body);

    res.status(201).json(customExercise);
});

export const updateExercise = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // service handles checking ownership automatically
    const updatedExercise = await ExerciseService.updateCustom(id, req.user.id, req.body);

    res.status(200).json(updatedExercise);
});

export const deleteExercise = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const result = await ExerciseService.deleteCustom(id, req.user.id)

    res.status(200).json(result);
});
