const userModel = require("../../models/userModel");
const categoryModel = require("../../models/categoryModel");
const quizModel = require("../../models/quizModel");
const questionModel = require("../../models/questionModel");
const attemptModel = require("../../models/attemptModel");

let viewDashboard = async (req, res) => {
    try {

        let totalUsers = await userModel.countDocuments();

        let totalCategories = await categoryModel.countDocuments();

        let totalQuizzes = await quizModel.countDocuments();

        let totalQuestions = await questionModel.countDocuments();

        let totalAttempts = await attemptModel.countDocuments({
            status: "Completed"
        });

        let averageData = await attemptModel.aggregate([
            {
                $match: {
                    status: "Completed"
                }
            },
            {
                $group: {
                    _id: null,
                    averageScore: { $avg: "$percentage" }
                }
            }
        ]);

        let averageScore = averageData.length > 0
            ? Number(averageData[0].averageScore.toFixed(2))
            : 0;

        let recentResults = await attemptModel
            .find({ status: "Completed" })
            .populate("user", "name email")
            .select("-questions")
            .sort({ submittedAt: -1 })
            .limit(5);

        res.send({
            status: 1,
            message: "Dashboard data found successfully",
            data: {
                totalUsers,
                totalCategories,
                totalQuizzes,
                totalQuestions,
                totalAttempts,
                averageScore,
                recentResults
            }
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

module.exports = { viewDashboard };