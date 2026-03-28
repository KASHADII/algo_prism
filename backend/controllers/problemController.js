import Problem from "../models/Problem.js";

// @desc    Get logged in user's problems
// @route   GET /api/problems
// @access  Private
const getProblems = async (req, res) => {
    const problems = await Problem.find({ userId: req.user._id });
    res.json(problems);
};

// @desc    Create a new problem
// @route   POST /api/problems
// @access  Private
const createProblem = async (req, res) => {
    const { title, platform, topic, difficulty, status, notes } = req.body;

    const problem = new Problem({
        userId: req.user._id,
        title,
        platform,
        topic,
        difficulty,
        status,
        notes,
    });

    const createdProblem = await problem.save();
    res.status(201).json(createdProblem);
};

// @desc    Update a problem (including Spaced Repetition logic)
// @route   PUT /api/problems/:id
// @access  Private
const updateProblem = async (req, res) => {
    const { title, platform, topic, difficulty, status, notes, recallQuality } = req.body;

    const problem = await Problem.findById(req.params.id);

    if (!problem) {
        res.status(404).json({ message: "Problem not found" });
        return;
    }

    if (problem.userId.toString() !== req.user._id.toString()) {
        res.status(401).json({ message: "Not authorized to update this problem" });
        return;
    }

    problem.title = title || problem.title;
    problem.platform = platform || problem.platform;
    problem.topic = topic || problem.topic;
    problem.difficulty = difficulty || problem.difficulty;
    problem.status = status || problem.status;
    problem.notes = notes !== undefined ? notes : problem.notes;

    // Spaced Repetition Logic triggered by recallQuality ('easy', 'hard')
    if (recallQuality) {
        let newInterval = problem.interval;
        if (recallQuality === "easy") {
            newInterval = problem.interval === 1 ? 3 : problem.interval * 2;
            problem.status = "Solved";
        } else if (recallQuality === "hard") {
            newInterval = 1;
            problem.status = "Revision Needed";
        }
        
        problem.interval = newInterval;
        
        // Calculate nextReviewDate based on new interval
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + newInterval);
        problem.nextReviewDate = nextDate;
    }

    const updatedProblem = await problem.save();
    res.json(updatedProblem);
};

// @desc    Delete a problem
// @route   DELETE /api/problems/:id
// @access  Private
const deleteProblem = async (req, res) => {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
        res.status(404).json({ message: "Problem not found" });
        return;
    }

    if (problem.userId.toString() !== req.user._id.toString()) {
        res.status(401).json({ message: "Not authorized to delete this problem" });
        return;
    }

    await problem.deleteOne();
    res.json({ message: "Problem removed" });
};

export { getProblems, createProblem, updateProblem, deleteProblem };
