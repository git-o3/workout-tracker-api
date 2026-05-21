import User from "../models/user.js";
import jwt from "jsonwebtoken";

class AuthService {

    async registerUser(userData) {
        const { email, name, password } = userData;

        // check if the user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            throw new Error("A user with email already exists.");
        }

        // create the user in the database
        const newUser = await User.create({
            name,
            email,
            password
        });

        //  attempt to generate the token safely
        try {
            const token = this.generateToken(newUser._id);

            return {
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email
                },
                token
            };
        } catch (error) {
            //  If token generation blows up, delete the user we just created!
            await User.findByIdAndDelete(newUser._id);
            
            // pass the original error up so to know exactly why it failed
            throw new Error(`User creation rolled back. JWT signing failed: ${error.message}`);
        }
    }

    async loginUser(email, password) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("Invalid email or password.");
        }

        
        const token = this.generateToken(user._id);

        return {
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            token
        };
    }

    generateToken(userId) {
        const secret = process.env.JWT_SECRET;

        return jwt.sign(
            { id: userId },
            secret,
            { expiresIn: "7d" }
        );
    }
}

export default new AuthService();