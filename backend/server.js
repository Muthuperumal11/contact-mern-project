const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const contectRouter = require("./routes/ContectRoute")

const app = express()
app.use(express.json())
app.use(cors())

app.use('/contects' , contectRouter)

mongoose.connect('mongodb://127.0.0.1:27017/contect')
.then(()=>{console.log("mongoDB connected successfully")})
.catch(()=>{console.log("MongoDB connecting failed")})

app.get('/' , (req , res) => {
    res.send("contect project server created")
})

app.listen(5000 , (req , res) => {
    console.log("serever created")
})