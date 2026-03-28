import mongoose from "mongoose";

const problemSchema = mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        title: {
            type: String,
            required: true,
        },
        platform: {
            type: String,
            default: "Other",
        },
        topic: {
            type: String,
            required: true,
        },
        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: true,
        },
        status: {
            type: String,
            enum: ["Solved", "Revision Needed"],
            default: "Revision Needed",
        },
        notes: {
            type: String,
            default: "",
        },
        nextReviewDate: {
            type: Date,
            default: Date.now,
        },
        interval: {
            type: Number,
            default: 1, // days
        },
    },
    {
        timestamps: true,
    }
);

const Problem = mongoose.model("Problem", problemSchema);

export default Problem;
