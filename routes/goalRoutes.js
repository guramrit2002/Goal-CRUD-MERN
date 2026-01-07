const express = require("express")
const router = express.Router()
const {getGoals,
    createGoals,
    updateGoals,
    deleteGoals} = require("../controller/goalController")

// API Routes
router.get('/',getGoals)

router.post('/create',createGoals)

router.put('/update/:id',updateGoals)

router.delete('/delete/:id',deleteGoals)

module.exports = router