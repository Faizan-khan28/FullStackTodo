const express = require('express')
const env = require('dotenv');
const mongoose = require('mongoose')
const todoRoutes = require('./routes/todo')
const userRoutes = require("./routes/userRoute")
const cors = require("cors");
const app = express();

env.config()

const Port = process.env.Port || 8003 ;
const Db_URL = process.env.databaseURL;

// middleware
app.use(express.json());
app.use(cors({
    origin : process.env.FRONTEND_URL,
    credentials : true,
    methods : "GET,POST,PUT,DELETE",
    allowedHeaders : ["Content-type", "Authorization"]
}));

try {
    mongoose.connect(Db_URL)
    console.log('Connected to MongoDB')
} catch (error) {
    console.log(error)
}

// routes

app.use("/todo", todoRoutes)
app.use("/user", userRoutes)

app.get("/" , (req, res) => {
    res.send("server started");
})

app.listen(Port, ()=> console.log(`server started at port: ${Port}`))