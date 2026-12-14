const authService = require("../services/userAuth.service");
const jwt = require("jsonwebtoken");

const registerApi = async (req, res, next) => {
    try{
        const {username, email, password, role } = req.body;

        if(!username || !email || !password || !role){
           return res.status(400).json({message: "All field are required"});

        }

        const user = await authService.registerUser(username, email, password, role);

        res.status(201).json({message: "User Account Created"});

    } catch(err){
        next(err);
    }

};

const loginApi = async (req, res, next) => {
    try{
        const {email, password} = req.body;

        if(!email || !password){
             return res.status(400).json({message: "All field are required"});
        }

        const user = await authService.loginUser(email, password);

        // token generation 

        const token = jwt.sign(
            {
                userId: user._id,
                username : user.username,
                email : user.email,
                // password : user.password,
                role : user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES
            }
        );

        res.status(200).json({
            message: "login successful",
            token
        });


    } catch(err){
        next(err);
    }
};


module.exports = {
    registerApi, loginApi
}