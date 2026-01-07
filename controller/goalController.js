const { validationError, notFoundError } = require('../errors/errors');
const asyncHandler = require("express-async-handler")

// @desc Get goals
// @route GET api/goals
// @access Public
const getGoals = asyncHandler(async (request,response,next) => {
    response.status(200).json({message:'Get Goals'})
})

// @desc Create goals
// @route POST api/goals/create
// @access Public
const createGoals = asyncHandler (async (request,response,next) => {
    // console.log(request.body) without express body parser middleware it will give undefined 
    console.log(request.body)
    if (!request.body.goal_name){
        response.status(400)
        return(next(validationError(`Please provide goal name.`)))
    }
    response.status(201).json({message:`Goal ${request.body.goal} is created`})
})

// @desc Update goals
// @route PUT api/goals/update
// @access Public
const updateGoals = asyncHandler(async (request,response) => {
    response.status(200).json({message:`Update Goal ${request.params.id}`})
})

// @desc Delete goals
// @route DELETE api/goals/update
// @access Public
const deleteGoals = asyncHandler(async (request,response) => {
    response.status(200).json({message:`Delete Goal ${request.params.id}`})
})


module.exports = {
    getGoals,
    createGoals,
    updateGoals,
    deleteGoals
}