import jwt from "jsonwebtoken";
import User from "../models/user.js";
import { asyncHandler } from "./asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        // extract the raw token string from "Bearer <token>"
        token = req.headers.authorization.split(" ")[1];

        // verify token
        const secret = process.env.JWT_SECRET
        const decoded = jwt.verify(token, secret);

        //fetch the user from db and attach request object (excluding pass)
        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            res.status(401);
            throw new Error("Not authorized, user record not found");
        }

        return next();
    }

    if (!token) {
        res.status(401)
        throw new Error("Not authorized, no token provided.")
    }
})