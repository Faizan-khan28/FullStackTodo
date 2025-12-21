const express = require('express');
const {addTodo,getTodo,updateTodo,deleteTodo} = require("../controllers/todo")
// const getTodo = require("../controllers/todo")

const router = express.Router();

router.post("/create", addTodo)
router.get("/getTodo", getTodo)
router.put("/update/:id",updateTodo)
router.delete("/delete/:id",deleteTodo)

module.exports = router; 