const { CustomError } = require("../utils/custom_error");
const { verifyJWT } = require("../utils/verify_jwt");
require("dotenv").config()

function getToken(req){
     const authHeader = req.headers.authorization;
    if(authHeader && authHeader.startsWith("Bearer "))return authHeader.split(" ")[1];
    return null;
}

function authMiddleware(req,res,next){
    const token = getToken(req)
    if(!token)return next(new CustomError("Invalid token",400))
    const decode = verifyJWT(token,1)
    if(!decode)return next(new CustomError("Invalid token",400))
    req.user = decode
    next()
}

module.exports = {authMiddleware}