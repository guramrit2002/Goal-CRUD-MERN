const jwt = require('jsonwebtoken')
const asyncHandler = require("express-async-handler")
const User = require("../models/userModel")
const {authError,noToken} = require('../errors/errors')

const protect = asyncHandler(async (request,response,next) => {
    let token
    if (request.headers.authorization && request.headers.authorization.startsWith('Bearer')){
        try {
            // get the token
            token = request.headers.authorization.split(' ')[1]
            // verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            // get user from token - user id as payload - setting it in request
            request.user = await User.findById(decoded.id).select('-password')

            next()

        } catch (error) {
            console.error(error)
            return (next(authError("Something Went Wrong")))
        }
    }else{
        console.error("token is required")
        return(next(noToken('Auth token should be provided in headers.')))
    }
}
)

module.exports = {protect}