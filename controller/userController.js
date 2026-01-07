const { validationError, notFoundError, dbError } = require('../errors/errors');
const asyncHandler = require("express-async-handler")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const User = require('../models/userModel')


// @desc Register New User
// @route POST api/user/
// @access Public
const registerUser = asyncHandler(async (request, response, next) => {

    const {name, email, password} = request.body

    // check for required data validation
    if (!name || !email || !password){
        response.status(400)
        return next(validationError("Please enter the required fields."))
    }

    // check if user exists
    const userExists = await User.findOne({email})
    if (userExists){
        response.status(400)
        return next(dbError("User already exists with this email."))
    }

    // hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create User
    const user = await User.create({
        name,
        email,
        password:hashedPassword
    })

    if (user){
        response.status(200).json({
            message:"User is Created",
            data:{
                "user_id":user._id,
                "user_name":user.name,
                "user_email":user.email,
                access_token:generateJWT(user._id),
                token_type:"Bearer"
            }
        })
    } else {
        response.status(400)
        return dbError("Invalid user data")
    }
    
})

// @desc Authenticate New User
// @route POST api/user/login
// @access Public
const authUser = asyncHandler(async (request, response, next) => {
    const {email, password} = request.body

    // check for required data validation
    if (!email || !password){
        response.status(400)
        return next(validationError("Please enter the required fields."))
    }

    // check for user email 
    const user = await User.findOne({email})

    // check for user password
    if (user && (await bcrypt.compare(password,user.password))){
        response.status(200).json(
            {
                message:"succesfull",
                access_token:generateJWT(user._id),
                token_type:"Bearer"
            }
        )
    }else{
        response.status(400)
        return next(validationError("Password or email is not correct."))
    }
})

// @desc Authenticate New User
// @route POST api/user/<id>
// @access Protected
const getUser = asyncHandler(async (request, response, next) => {
    response.status(200).json({
        message:"User data fetched successfully",
        data:request.user
    })
})

const generateJWT = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'30d'})
}
module.exports = {
    registerUser, authUser, getUser
}
