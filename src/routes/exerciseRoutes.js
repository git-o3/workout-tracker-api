import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getExercises,
  createExercise,
  updateExercise,
  deleteExercise
} from "../controllers/exerciseController.js";

const router = express.Router();


router.use(protect);

// maps to GET /api/exercises & POST /api/exercises
router.route("/")
  .get(getExercises)
  .post(createExercise);

// maps to PUT /api/exercises/:id & DELETE /api/exercises/:id
router.route("/:id")
  .put(updateExercise)
  .delete(deleteExercise);

export default router;