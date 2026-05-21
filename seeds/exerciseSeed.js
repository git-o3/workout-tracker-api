import mongoose from "mongoose";
import dotenv from "dotenv";
import Exercise from "../src/models/exercise.js";

dotenv.config();

const defaultExercises = [
 
  { name: "Barbell Bench Press", description: "Flat bench press for chest development", category: "strength", muscleGroup: "chest" },
  { name: "Incline Dumbbell Press", description: "Incline press focusing on upper chest", category: "strength", muscleGroup: "chest" },
  { name: "Barbell Back Squat", description: "Compound lower-body movement targeting quads and glutes", category: "strength", muscleGroup: "legs" },
  { name: "Romanian Deadlift", description: "Hinge movement focusing on hamstrings and glutes", category: "strength", muscleGroup: "legs" },
  { name: "Pull-Ups", description: "Bodyweight upper body pull targeting the latissimus dorsi", category: "strength", muscleGroup: "back" },
  { name: "Overhead Barbell Press", description: "Standing vertical press for shoulder development", category: "strength", muscleGroup: "shoulders" },
  
 
  { name: "Running", description: "Outdoor or treadmill jogging for aerobic capacity", category: "cardio", muscleGroup: "legs" },
  { name: "Rowing Machine", description: "Full body cardiovascular endurance activity", category: "cardio", muscleGroup: "full body" },
  { name: "Jump Rope", description: "High-intensity cardio training for conditioning", category: "cardio", muscleGroup: "legs" },
  
  
  { name: "Hamstring Stretch", description: "Static reach stretching the rear upper leg", category: "flexibility", muscleGroup: "legs" },
  { name: "Child's Pose", description: "Resting yoga pose stretching the spine and shoulders", category: "flexibility", muscleGroup: "back" }
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("Missing MONGODB_URI environment variable.");
    }

   
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("🔄 Connected to MongoDB for seeding...");

    
    const count = await Exercise.countDocuments({ userId: null });
    if (count > 0) {
      console.log("⚠️ Database already contains global exercises. Skipping seeder to avoid duplicates.");
      process.exit(0);
    }

    
    await Exercise.insertMany(defaultExercises);
    console.log(`✅ Success! Seeded ${defaultExercises.length} global exercises into the database.`);
    
   
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedDatabase();