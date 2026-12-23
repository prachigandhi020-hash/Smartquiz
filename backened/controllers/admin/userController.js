const userModel = require("../../models/userModel");

let viewUser = async (req, res) => {
    try {
        let user = await userModel.find().select("-password");

        res.send({
            status: 1,
            message: "Users found successfully",
            data: user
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
            let user = await userModel.findOne({ _id: v });

            if (!user) {
                return res.send({
                    status: 0,
                    message: "User not found"
                });
            }

            await userModel.updateOne(
                { _id: v },
                { $set: { status: !user.status } }
            );
        }

        res.send({
            status: 1,
            message: "User status updated successfully"
        });

    } catch (error) {
        res.status(400).send({
            status: 0,
            message: "Something went wrong"
        });
    }
};

module.exports = { viewUser, changeStatus };