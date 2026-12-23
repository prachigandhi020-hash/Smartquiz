const categoryModel = require("../../models/categoryModel");

let viewCategory = async (req, res) => {
    try {
        let category = await categoryModel.find({
            status: true
        });

        res.send({
            status: 1,
            message: "Categories found successfully",
            data: category
        });

    } catch (error) {
        console.log(error);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

module.exports = { viewCategory };