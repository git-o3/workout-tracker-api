import authService from "../services/authService.js";
import { asyncHandler } from "../middleware/asyncHandler.js";


export const registerUser = asyncHandler(async (req, res) => {
  
  const result = await authService.registerUser(req.body);
  res.status(201).json(result);
});


export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);
  res.status(200).json(result);
});