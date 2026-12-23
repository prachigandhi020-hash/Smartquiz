const attemptModel = require("../../models/attemptModel");

let viewResult = async (req, res) => {
    try {
        let result = await attemptModel
            .find({ status: "Completed" })
            .populate("user", "name email")
            .select("-questions")
            .sort({ submittedAt: -1 });

        res.send({
            status: 1,
            message: "Results found successfully",
            data: result
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

let getResultDetails = async (req, res) => {
    try {
        let { id } = req.params;

        let result = await attemptModel.findOne({
            _id: id,
            status: "Completed"
        }).populate("user", "name email");

        if (!result) {
            return res.send({
                status: 0,
                message: "Result not found"
            });
        }

        res.send({
            status: 1,
            message: "Result details found successfully",
            data: result
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

module.exports = { viewResult, getResultDetails };