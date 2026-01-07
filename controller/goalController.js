const { validationError, notFoundError, dbError, authError} = require('../errors/errors');
const asyncHandler = require("express-async-handler")
const Goal = require("../models/goalModel")
const User = require('../models/userModel')


// @desc Get goals
// @route GET api/goals
// @access Public
const getGoals = asyncHandler(async (request,response,next) => {
    const goals = await Goal.find({user: request.user.id})
    response.status(200).json({message:'Successfull', data:goals})
})

// @desc Create goals
// @route POST api/goals/create
// @access Public
const createGoals = asyncHandler (async (request,response,next) => {

    if (!request.body.text){
        response.status(400)
        return(next(validationError(`Please provide goal.`)))
    }

    const goal = await Goal.create({
        user: request.user,
        text: request.body.text
    })
    response.status(201).json({
        message:`Goal ${request.body.text} is created`,
        data:goal
    })
})

// @desc Update goals
// @route PUT api/goals/update
// @access Public
const updateGoals = asyncHandler(async (request,response) => {
    const goal = await Goal.findById(request.params.id)
    const user = await User.findById(request.user)
    if (goal.user.id != user.id){
        return(next(authError("You can only change your goals")))
    }
    const updategoal = await Goal.findByIdAndUpdate(request.params.id,request.body)
    response.status(200).json({
        message:`Update Goal ${request.params.id}`,
        data: updategoal
    })
})

// @desc Delete goals
// @route DELETE api/goals/update
// @access Public
const deleteGoals = asyncHandler(async (request,response,next) => {
    const goal = await Goal.findByIdAndDelete(request.params.id)
    const user = await User.findById(request.user)
    if (goal.user.id != user.id){
        return(next(authError("You can only change your goals")))
    }
    if(!goal){
        response.status(404)
        return next(notFoundError("No Goal with this id is present."))
    }
    response.status(200).json({message:`Delete Goal ${request.params.id}`})
})


module.exports = {
    getGoals,
    createGoals,
    updateGoals,
    deleteGoals
}