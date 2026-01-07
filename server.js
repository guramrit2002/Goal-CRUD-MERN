const express = require('express')
const dotenv = require('dotenv').config()
const connectDb = require('./config/db')
const {errorHandler} = require('./middleware/errorMiddleware')
const port = process.env.PORT
const app = express()

// making connection with db
connectDb()

// middlewares for parsing request body
app.use(express.json())
app.use(express.urlencoded({extended:false}))


// Common Routers for Controller
app.use('/api/goals', require('./routes/goalRoutes'))
app.use('/api/users', require('./routes/userRoutes'))

// middleware for error handeling
app.use(errorHandler)

app.listen(port,() => console.log(`${process.env.NODE_ENV} server is running on port ${port}`))
