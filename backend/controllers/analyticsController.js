import Problem from "../models/Problem.js";

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private
const getAnalytics = async (req, res) => {
    try {
        const userId = req.user._id;

        const totalProblems = await Problem.countDocuments({ userId });
        const solvedProblems = await Problem.countDocuments({ userId, status: "Solved" });
        const revisionNeeded = await Problem.countDocuments({ userId, status: "Revision Needed" });

        // Problems by topic
        const topicDistribution = await Problem.aggregate([
            { $match: { userId } },
            { $group: { _id: "$topic", count: { $sum: 1 } } }
        ]);

        // Problems by difficulty
        const difficultyDistribution = await Problem.aggregate([
            { $match: { userId } },
            { $group: { _id: "$difficulty", count: { $sum: 1 } } }
        ]);

        // Weakest topics based on problems that need revision
        const weakTopics = await Problem.aggregate([
            { $match: { userId, status: "Revision Needed" } },
            { $group: { _id: "$topic", revisionCount: { $sum: 1 } } },
            { $sort: { revisionCount: -1 } },
            { $limit: 3 }
        ]);

        res.json({
            totalProblems,
            solvedProblems,
            revisionNeeded,
            topicDistribution,
            difficultyDistribution,
            weakTopics
        });
    } catch (error) {
        res.status(500).json({ message: "Server error retrieving analytics" });
    }
};

export { getAnalytics };
