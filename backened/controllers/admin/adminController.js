const adminModel = require("../../models/adminModel");
const bcrypt = require("bcryptjs");
let jwt = require("jsonwebtoken");

let login = async (req, res) => {
    try {
        //  console.log("Body received:", !!req.body);
        let { email, password } = req.body;
//         console.log("Database:", adminModel.db.name);
// console.log("Collection:", adminModel.collection.name);
// console.log("Received Email:", email);
        let checkEmailDB = await adminModel.findOne({ email: email });
        console.log("Email Found:", !!checkEmailDB);
        if (checkEmailDB) {

            if (checkEmailDB.status === false) {
                return res.send({
                    message: "Admin account is inactive",
                    status: 0
                });
            }

            let dbPassword = checkEmailDB.password;
//             console.log("Received Password Length:", password.length);
// console.log("ENV Password Length:", process.env.ADMINPASSWORD.length);
// console.log("Database Hash Length:", dbPassword.length);

// console.log("Postman vs ENV:", password === process.env.ADMINPASSWORD);
// console.log("ENV vs Database:",
//     bcrypt.compareSync(process.env.ADMINPASSWORD, dbPassword)
// );


            let checkPassword = bcrypt.compareSync(password, dbPassword);
            // console.log("Password Match:", checkPassword);

            if (checkPassword) {

                let token = jwt.sign(
                    { id: checkEmailDB._id },
                    process.env.TOKENKEY,
                    { expiresIn: "1d" }
                );

                res.send({
                    message: "Login successfully",
                    status: 1,
                    data: {
                        id: checkEmailDB._id,
                        name: checkEmailDB.name,
                        email: checkEmailDB.email
                    },
                    token
                });

            } else {
                res.send({
                    message: "Invalid email or password",
                    status: 0
                });
            }

        } else {
            res.send({
                message: "Invalid email or password",
                status: 0
            });
        }

    } catch (error) {
          console.log(error);
        res.status(500).send({
            message: "Something went wrong",
            status: 0
        });
    }
};

module.exports = { login };