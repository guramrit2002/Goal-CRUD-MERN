const express = require('express')
const router = express.Router()
const {registerUser, authUser, getUser} = require("../controller/userController")
const {protect} = require("../middleware/authMiddleware")

router.post('/',registerUser)
router.post('/login',authUser)
router.get('/:id',protect,getUser)


module.exports = router