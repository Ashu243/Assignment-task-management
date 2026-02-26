const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const jwt = require('jsonwebtoken')

const VerifyUser = asyncHandler(async(req, res, next)=>{
    const token = req.cookies?.accessToken
    if(!token) throw new ApiError(401, "Unauthorized User")


    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

    const user = await User.findById(decoded._id).select("-password")
    if(!user) throw new ApiError(401, "Invalid Access Token")

    req.user = user
    next()

})

module.exports = {VerifyUser}