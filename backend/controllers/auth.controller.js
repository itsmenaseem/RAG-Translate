const { asyncHandler } = require("../utils/async_handler");

const { User } =  require("../models/user.model");

const mongoose = require("mongoose");
const { CustomError } = require("../utils/custom_error");
const { verifyJWT } = require("../utils/verify_jwt");


const signup = asyncHandler(async(req, res, next) => {
    if(!req.body) return next(new CustomError("Please provide a body", 400));
    const { email, password, name } = req.body;
    if (!email || !password || !name) return next(new CustomError("All fields are required", 400));

    const existingUser = await User.findOne({ email });
    if (existingUser) return next(new CustomError("Email already in use", 409));
        
    const user = await User.create({ email, password, name });
    const userObj = user.toObject();
    userObj.password = undefined;
    userObj.sessions = undefined;

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

   res.cookie("refresh-token", refreshToken, {
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    httpOnly: true, 
    secure:true,         
    sameSite: "None",         
    });

    return res.status(201).json({
        success: true,
        message: "User created",
        accessToken,
        userObj
    });
});


 const login = asyncHandler(async (req, res, next) => {
    if(!req.body)return next(new CustomError("Please provide a body",400))
    const { email, password } = req.body
    if (!email || !password) return next(new CustomError("All fields are required", 400))
    const user = await User.findOne({ email })
    if (!user) return next(new CustomError("Invalid credential", 400))
    const isPasswordMatched = await user.comparePassword(password)
    if (!isPasswordMatched) return next(new CustomError("Invalid credential", 400))
    const accessToken = user.generateAccessToken()
    const refreshToken = user.generateRefreshToken()
    const userObj = user.toObject()
    userObj.password = undefined
    userObj.sessions = undefined
    res.cookie("refresh-token", refreshToken, {
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    httpOnly: true, 
    secure:true,         
    sameSite: "None",         
    });

    return res.status(200).json({
        success: true,
        message: "Logged in successfully",
        accessToken,
        userObj
    })
})


 const logout = asyncHandler((async (req, res, next) => {
    res.cookie("refresh-token", "", {
         maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        httpOnly: true,
        secure: true,             
        sameSite: "None", 
    })
    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    })
}))

 const refresh = asyncHandler(async (req, res, next) => {
    
    const token = req.cookies["refresh-token"]
    if (!token) return next(new CustomError("Missing refresh token", 400))
        const decode = verifyJWT(token, 2)
        if (!decode || !mongoose.Types.ObjectId.isValid(decode.id)) return next(new CustomError("Invalid token", 400))
        const user = await User.findById(decode.id)
        if (!user) return next(new CustomError("user not found", 404))
        const accessToken = user.generateAccessToken()
        return res.status(200).json({
            success: true,
            message: "Token refreshed",
            accessToken
        })
})

module.exports = {signup,login,logout,refresh}