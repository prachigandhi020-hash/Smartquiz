const questionModel = require("../../models/questionModel");
const categoryModel = require("../../models/categoryModel");
const quizModel = require("../../models/quizModel");


// Parent Category

let parentCategory = async (req, res) => {

    try {

        let category = await categoryModel.find({
            status: true
        });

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


// Parent Quiz

let parentQuiz = async (req, res) => {

    try {

        let { id } = req.params;

        let quiz = await quizModel.find({
            category: id
        });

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


// Create Question

let createQuestion = async (req, res) => {

    try {

        let {
            quiz,
            question,
            optionA,
            optionB,
            optionC,
            optionD,
            correctAnswer
        } = req.body;

        let checkQuiz = await quizModel.findById(quiz);

        if (!checkQuiz) {

            return res.send({
                status: 0,
                message: "Quiz not found"
            });

        }

        let obj = {
            quiz,
            question,
            optionA,
            optionB,
            optionC,
            optionD,
            correctAnswer
        };

        let questionData = await questionModel.create(obj);

        res.send({
            status: 1,
            message: "Question added successfully",
            data: questionData
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};


// View Question

let viewQuestion = async (req, res) => {

    try {

        let question = await questionModel.find()
            .populate({
                path: "quiz",
                select: "name category",
                populate: {
                    path: "category",
                    select: "name"
                }
            });

        res.send({
            status: 1,
            message: "Question found successfully",
            data: question
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};


// Get Question Details

let getQuestionDetails = async (req, res) => {

    try {

        let { id } = req.params;

        let question = await questionModel.findById(id)
            .populate("quiz", "name category");

        if (question) {

            res.send({
                status: 1,
                message: "Question found successfully",
                data: question
            });

        } else {

            res.send({
                status: 0,
                message: "Question not found"
            });

        }

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};


// Update Question

let updateQuestion = async (req, res) => {

    try {

        let { id } = req.params;

        let {
            quiz,
            question,
            optionA,
            optionB,
            optionC,
            optionD,
            correctAnswer
        } = req.body;

        let checkQuiz = await quizModel.findById(quiz);

        if (!checkQuiz) {

            return res.send({
                status: 0,
                message: "Quiz not found"
            });

        }

        // Get existing question

        let oldQuestion = await questionModel.findById(id);

        if (!oldQuestion) {

            return res.send({
                status: 0,
                message: "Question not found"
            });

        }

        // Validation when changing quiz

        if (String(oldQuestion.quiz) !== String(checkQuiz._id)) {

            let oldQuiz = await quizModel.findById(
                oldQuestion.quiz
            );

            if (oldQuiz && oldQuiz.status === true) {

                let totalQuestions =
                    await questionModel.countDocuments({
                        quiz: oldQuestion.quiz
                    });

                if (totalQuestions <= oldQuiz.questionCount) {

                    return res.send({
                        status: 0,
                        message: "Please deactivate the old quiz before moving this question"
                    });

                }

            }

        }

        let obj = {
            quiz,
            question,
            optionA,
            optionB,
            optionC,
            optionD,
            correctAnswer
        };

        let updateRes = await questionModel.updateOne(
            { _id: id },
            { $set: obj },
            { runValidators: true }
        );

        res.send({
            status: 1,
            message: "Question updated successfully",
            data: updateRes
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};


// Delete Question

let deleteQuestion = async (req, res) => {

    try {

        let { id } = req.params;

        let question = await questionModel.findById(id);

        if (!question) {

            return res.send({
                status: 0,
                message: "Question not found"
            });

        }

        let quiz = await quizModel.findById(question.quiz);

        // Validation before deleting question

        if (quiz && quiz.status === true) {

            let totalQuestions =
                await questionModel.countDocuments({
                    quiz: question.quiz
                });

            if (totalQuestions <= quiz.questionCount) {

                return res.send({
                    status: 0,
                    message: "Please deactivate the quiz before deleting this question"
                });

            }

        }

        let deleteRes = await questionModel.deleteOne({
            _id: id
        });

        res.send({
            status: 1,
            message: "Question deleted successfully",
            data: deleteRes
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};


module.exports = {
    parentCategory,
    parentQuiz,
    createQuestion,
    viewQuestion,
    getQuestionDetails,
    updateQuestion,
    deleteQuestion
};