const express = require("express")
const router = express.Router()
const {getGoals,
    createGoals,
    updateGoals,
    deleteGoals} = require("../controller/goalController")
const {protect} = require("../middleware/authMiddleware")

// API Routes
router.get('/',protect,getGoals)

router.post('/create',protect,createGoals)

router.put('/update/:id',protect,updateGoals)

router.delete('/delete/:id',protect,deleteGoals)

module.exports = router