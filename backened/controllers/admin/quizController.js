const quizModel = require("../../models/quizModel");
const categoryModel = require("../../models/categoryModel");
const questionModel = require("../../models/questionModel");

let parentCategory = async (req, res) => {

    try {

        let category = await categoryModel.find({ status: true });

        res.send({
            status: 1,
            message: "Category found successfully",
            data: category
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let createQuiz = async (req, res) => {

    try {

        let {
            name,
            category,
            difficulty,
            duration,
            questionCount,
            status
        } = req.body;

        let checkCategory = await categoryModel.findOne({
            _id: category,
            status: true
        });

        if (!checkCategory) {
            return res.send({
                status: 0,
                message: "Invalid or inactive category"
            });
        }

        // New Validation

        if (status === true || status === "true") {

            return res.send({
                status: 0,
                message: "Please add questions before activating the quiz"
            });

        }

        let obj = {
            name,
            category,
            difficulty,
            duration,
            questionCount,
            status: false
        };

        let quiz = await quizModel.create(obj);

        res.send({
            status: 1,
            message: "Quiz added successfully",
            data: quiz
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let viewQuiz = async (req, res) => {

    try {

        let quiz = await quizModel.find().populate("category", "name");

        res.send({
            status: 1,
            message: "Quiz found successfully",
            data: quiz
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let getQuizDetails = async (req, res) => {

    try {

        let { id } = req.params;

        let quiz = await quizModel.findById(id);

        if (quiz) {

            res.send({
                status: 1,
                message: "Quiz found successfully",
                data: quiz
            });

        } else {

            res.send({
                status: 0,
                message: "Quiz not found"
            });

        }

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let updateQuiz = async (req, res) => {

    try {

        let { id } = req.params;

        let {
            name,
            category,
            difficulty,
            duration,
            questionCount,
            status
        } = req.body;

        let checkCategory = await categoryModel.findOne({
            _id: category,
            status: true
        });

        if (!checkCategory) {
            return res.send({
                status: 0,
                message: "Invalid or inactive category"
            });
        }

        // New Validation

        let totalQuestions = await questionModel.countDocuments({
            quiz: id
        });

        if (status === true || status === "true") {

            if (totalQuestions < questionCount) {

                return res.send({
                    status: 0,
                    message: `Please add ${questionCount - totalQuestions} more questions before activating the quiz`
                });

            }

        }

        let obj = {
            name,
            category,
            difficulty,
            duration,
            questionCount,
            status: status === true || status === "true"
        };

        let updateRes = await quizModel.updateOne(
            { _id: id },
            { $set: obj },
            { runValidators: true }
        );

        res.send({
            status: 1,
            message: "Quiz updated successfully",
            data: updateRes
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let changeStatus = async (req, res) => {
        console.log("NEW CHANGE STATUS FUNCTION CALLED");

    try {

        let { ids } = req.body;

        for (let v of ids) {

            let quiz = await quizModel.findOne({ _id: v });

            if (!quiz) {

                return res.send({
                    status: 0,
                    message: "Quiz not found"
                });

            }

            let { status, questionCount, category } = quiz;
            console.log("Quiz ID:", v);
            console.log("Current Status:", status);
            console.log("Status Type:", typeof status);
            console.log("Required Questions:", questionCount)
            // Validation before activating quiz

            if (status === false) {

                let totalQuestions = await questionModel.countDocuments({
                    quiz: v
                });
                console.log("Available Questions:", totalQuestions);
                console.log("Required Questions:", questionCount);

                if (totalQuestions < questionCount) {

                    return res.send({
                        status: 0,
                        message: `Please add ${questionCount - totalQuestions} more questions before activating the quiz`
                    });

                }

                let checkCategory = await categoryModel.findOne({
                    _id: category,
                    status: true
                });

                if (!checkCategory) {

                    return res.send({
                        status: 0,
                        message: "Category is inactive or not found"
                    });

                }

            }

            await quizModel.updateOne(
                { _id: v },
                { $set: { status: !status } }
            );

        }

        res.send({
            message: "Quiz status updated successfully",
            status: 1
        });

    } catch (error) {

        res.status(400).send({
            message: "Something went wrong",
            status: 0
        });

    }

};
let deleteQuiz = async (req, res) => {

    try {

        let { id } = req.params;

        let deleteRes = await quizModel.deleteOne({
            _id: id
        });

        res.send({
            status: 1,
            message: "Quiz deleted successfully",
            data: deleteRes
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
module.exports = { parentCategory,createQuiz,viewQuiz,getQuizDetails,updateQuiz,changeStatus,deleteQuiz };