const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const authMiddleware = (...allowedRoles) => {
 return async (req, res, next) => {
    try {
        // authz logics
        // 1. get token request from headers
        const authHeaders = req.headers.authorization;

        if (!authHeaders || !authHeaders.startsWith("Bearer ")) {
            return res.status(401).json({messages:"access decline. Token messing"});

        }
        // wen need segregate the Bearer word and  Token 

        const token = authHeaders.split(" ")[1];

        // 2. verify jwt token
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        // 3. find logged -in user with in DB (duel check)
        const user = await userModel.findById(decode.userId).select("-password");
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        // 4. Attach the user details to request
        req.user = user
        // 5. RBAC role based access control
        if(allowedRoles.length > 0 && !allowedRoles.includes(user.role) ) {
            return res.status(403).json({message: "Forbidden. You don't have permission access this"})
        }
        // 6. Allow request to continue
        next();
    }catch(err){
        return res.status(401).json({message: "Invalid Token "});
    }
 }
};

module.exports = authMiddleware;