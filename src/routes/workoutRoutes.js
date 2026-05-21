import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createWorkoutPlan,
  getActiveWorkoutPlans,
  updateWorkoutPlan,
  deleteWorkoutPlan,
  getWorkoutReport
} from "../controllers/workoutController.js";

const router = express.Router();


router.use(protect);

// maps t: GET /api/workouts/reports
router.route("/reports")
  .get(getWorkoutReport);

// maps to GET /api/workouts & POST /api/workouts
router.route("/")
  .get(getActiveWorkoutPlans)
  .post(createWorkoutPlan);

// maps to PUT /api/workouts/:id & DELETE /api/workouts/:id
router.route("/:id")
  .put(updateWorkoutPlan)
  .delete(deleteWorkoutPlan);

export default router;