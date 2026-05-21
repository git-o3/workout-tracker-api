import { Router } from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = Router()

// public registration endpoint
router.post("/register", registerUser);


// public login endpoint
router.post("/login", loginUser);

export default router;