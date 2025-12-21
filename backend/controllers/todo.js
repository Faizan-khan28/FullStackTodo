const Todo = require("../model/todo")

const addTodo = async (req , res) => {
    const todo = new Todo({
        text : req.body.text,
        completed : req.body.completed
    })

    try {
        const newTodo = await todo.save()
        res.status(201).json({message: "todo created succsesfully", newTodo})
    } catch (error) {
        console.log(error)
        res.status(400).json({message: "error Occuring",error})
    }
}

const getTodo = async (req , res) => {
    try {
        const todos = await Todo.find()
        res.status(201).json({message: "todo get successfully", todos})
    } catch (error) {
        console.log(error)
        res.status(400).json({message: "error occuring getTodo",error})
    }
}

const updateTodo = async (req , res) => {
    try {
        const updateTodos = await Todo.findByIdAndUpdate(req.params.id , req.body, {
            new: true,
        })
        res.status(201).json({message: "todo update successfully", updateTodos})
    } catch (error) {
        console.log(error)
        res.status(400).json({message: "error occuring updating todo", error})
    }
}

const deleteTodo = async (req , res) => {
    try {
        const deleteTodos = await Todo.findByIdAndDelete(req.params.id)
        res.status(201).json({message: "todo delete successfully", deleteTodos})
    } catch (error) {
        console.log(error)
        res.status(400).json({message: "error occuring deleting the todo", error})
    }
}

module.exports = {
    addTodo,
    getTodo,
    updateTodo,
    deleteTodo
}