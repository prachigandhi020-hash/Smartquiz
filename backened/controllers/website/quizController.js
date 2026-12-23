const quizModel = require("../../models/quizModel");
const categoryModel = require("../../models/categoryModel");

let viewQuiz = async (req, res) => {
    try {
        let { category, difficulty } = req.query;

        let activeCategories = await categoryModel.find({
            status: true
        });

        let categoryIds = activeCategories.map((v) => v._id);

        let filter = {
            status: true,
            category: { $in: categoryIds }
        };

        if (category) {
            filter.category = {
                $in: categoryIds,
                $eq: category
            };
        }

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        let quiz = await quizModel.find(filter)
            .populate("category", "name");

        res.send({
            status: 1,
            message: "Quizzes found successfully",
            data: quiz
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};
let getQuizDetails = async (req, res) => {
    try {
        let { id } = req.params;

        let quiz = await quizModel.findOne({
            _id: id,
            status: true
        }).populate("category", "name status");

        if (!quiz || !quiz.category || !quiz.category.status) {
            return res.send({
                status: 0,
                message: "Quiz not found or inactive"
            });
        }

        res.send({
            status: 1,
            message: "Quiz details found successfully",
            data: quiz
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

module.exports = { viewQuiz,getQuizDetails };