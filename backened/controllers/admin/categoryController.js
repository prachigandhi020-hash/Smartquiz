const categoryModel = require("../../models/categoryModel");

let createCategory = async (req, res) => {

    try {
        console.log("Category Body:", req.body);
        let { name } = req.body;

        let checkCategory = await categoryModel.findOne({ name: name });

        if (checkCategory) {

            res.send({
                status: 0,
                message: "Category already exists"
            });

        } else {

            let category = await categoryModel.create({ name });

            res.send({
                status: 1,
                message: "Category added successfully",
                data: category
            });

        }

    } catch (error) {
         console.log("Category Error:", error.message);

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};

let viewCategory = async (req, res) => {

    try {

        let category = await categoryModel.find();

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

let getCategoryDetails = async (req, res) => {

    try {

        let { id } = req.params;

        let category = await categoryModel.findById(id);

        if (category) {

            res.send({
                status: 1,
                message: "Category found successfully",
                data: category
            });

        } else {

            res.send({
                status: 0,
                message: "Category not found"
            });

        }

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let updateCategory = async (req, res) => {

    try {

        let { id } = req.params;

        let { name,status } = req.body;

        let obj = {
            name: name,
            status: status
        };

        let updateRes = await categoryModel.updateOne(
            { _id: id },
            { $set: obj },
            { runValidators: true }
        );

        res.send({
            status: 1,
            message: "Category updated successfully",
            data: updateRes
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let deleteCategory = async (req, res) => {

    try {

        let { id } = req.params;

        let deleteRes = await categoryModel.deleteOne({ _id: id });

        res.send({
            status: 1,
            message: "Category deleted successfully",
            data: deleteRes
        });

    } catch (error) {

        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });

    }

};
let changeStatus = async (req, res) => {

    try {

        let { ids } = req.body;

        for (let v of ids) {

            let { status } = await categoryModel.findOne({ _id: v });

            await categoryModel.updateOne(
                { _id: v },
                {
                    $set: {
                        status: !status
                    }
                }
            );

        }

        res.send({
            message: "Category status updated successfully",
            status: 1
        });

    } catch (error) {

        res.status(400).send({
            message: "Something went wrong",
            status: 0
        });

    }

};

module.exports = { createCategory,viewCategory,getCategoryDetails,updateCategory,deleteCategory,changeStatus };