import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Problem from "./models/Problem.js";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/dsatracker";
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const seedData = async () => {
    try {
        await connectDB();

        // 1. Clear existing test data
        await User.deleteMany({ email: "test@example.com" });
        // Can't easily delete just test user's problems without the ID, 
        // so we'll just create a fresh user and let the old ones get orphaned or run a cleanup
        console.log("Cleared existing test user.");

        // 2. Create Test User
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        const testUser = await User.create({
            name: "Test User",
            email: "test@example.com",
            password: hashedPassword,
        });

        console.log("Test User Created:", testUser.email);

        // 3. Create Sample Problems
        const now = new Date();
        const pastDate = (days) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
        const futureDate = (days) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

        const sampleProblems = [
            // Overdue issues (High Decay, red warning)
            {
                userId: testUser._id,
                title: "LRU Cache",
                platform: "LeetCode",
                topic: "Design",
                difficulty: "Medium",
                status: "Revision Needed",
                nextReviewDate: pastDate(5),
                interval: 1,
            },
            {
                userId: testUser._id,
                title: "Word Ladder",
                platform: "LeetCode",
                topic: "Graphs",
                difficulty: "Hard",
                status: "Revision Needed",
                nextReviewDate: pastDate(2),
                interval: 3,
            },
            // Due Today (Warning, yellow)
            {
                userId: testUser._id,
                title: "Merge Intervals",
                platform: "LeetCode",
                topic: "Arrays",
                difficulty: "Medium",
                status: "Revision Needed",
                nextReviewDate: now,
                interval: 2,
            },
            {
                userId: testUser._id,
                title: "Binary Tree Maximum Path Sum",
                platform: "LeetCode",
                topic: "Trees",
                difficulty: "Hard",
                status: "Revision Needed",
                nextReviewDate: now,
                interval: 1,
            },
            // Solved and not due right now
            {
                userId: testUser._id,
                title: "Two Sum",
                platform: "LeetCode",
                topic: "Arrays",
                difficulty: "Easy",
                status: "Solved",
                nextReviewDate: futureDate(10),
                interval: 10,
            },
            {
                userId: testUser._id,
                title: "Valid Anagram",
                platform: "LeetCode",
                topic: "Strings",
                difficulty: "Easy",
                status: "Solved",
                nextReviewDate: futureDate(14),
                interval: 14,
            },
            {
                userId: testUser._id,
                title: "Climbing Stairs",
                platform: "LeetCode",
                topic: "Dynamic Programming",
                difficulty: "Easy",
                status: "Solved",
                nextReviewDate: futureDate(7),
                interval: 7,
            },
            {
                userId: testUser._id,
                title: "Course Schedule",
                platform: "LeetCode",
                topic: "Graphs",
                difficulty: "Medium",
                status: "Solved",
                nextReviewDate: futureDate(5),
                interval: 5,
            },
            {
                userId: testUser._id,
                title: "Longest Increasing Subsequence",
                platform: "LeetCode",
                topic: "Dynamic Programming",
                difficulty: "Medium",
                status: "Solved",
                nextReviewDate: futureDate(3),
                interval: 3,
            },
            {
                userId: testUser._id,
                title: "Trapping Rain Water",
                platform: "LeetCode",
                topic: "Two Pointers",
                difficulty: "Hard",
                status: "Solved",
                nextReviewDate: futureDate(15),
                interval: 15,
            },
            {
                userId: testUser._id,
                title: "Kth Largest Element in an Array",
                platform: "LeetCode",
                topic: "Heaps",
                difficulty: "Medium",
                status: "Revision Needed",
                nextReviewDate: pastDate(1),
                interval: 1,
            },
            {
                userId: testUser._id,
                title: "Reorder List",
                platform: "LeetCode",
                topic: "Linked Lists",
                difficulty: "Medium",
                status: "Solved",
                nextReviewDate: futureDate(4),
                interval: 4,
            },
            {
                userId: testUser._id,
                title: "Minimum Window Substring",
                platform: "LeetCode",
                topic: "Sliding Window",
                difficulty: "Hard",
                status: "Solved",
                nextReviewDate: futureDate(20),
                interval: 20,
            },
            {
                userId: testUser._id,
                title: "Serialize and Deserialize Binary Tree",
                platform: "LeetCode",
                topic: "Trees",
                difficulty: "Hard",
                status: "Revision Needed",
                nextReviewDate: pastDate(4),
                interval: 1,
            },
            {
                userId: testUser._id,
                title: "Clone Graph",
                platform: "LeetCode",
                topic: "Graphs",
                difficulty: "Medium",
                status: "Solved",
                nextReviewDate: futureDate(8),
                interval: 8,
            }
        ];

        await Problem.insertMany(sampleProblems);
        console.log("Seeded", sampleProblems.length, "problems successfully!");

        process.exit();
    } catch (error) {
        console.error("Error with seeding data", error);
        process.exit(1);
    }
};

seedData();
