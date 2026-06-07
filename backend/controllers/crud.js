const Todo = require('../schema/TodoSchema');
const User = require('../schema/userSchema');
const jwt = require('jsonwebtoken');


const createTodo = async (req, res, next) => {
    try {
        const { title, description } = req.body;

        const {_id: userId} = req.user;

        const todo = await Todo.create({ title, description, createdBy: userId });
  

        await User.findByIdAndUpdate(
            userId,
            { $push: { todo: todo._id } }
        );


        res.status(201).json({
            success: true,
            data: todo
        });
    } catch (err) {
        next(err);
    }
};

const getAllTodo = async (req, res, next) => {
    try {

        const{_id:userId} = req.user;
        
        const todos = await Todo.find({createdBy: userId});

        res.status(200).json({
            success: true,
            count: todos.length,
            data: todos
        });
    } catch (err) {
        next(err);
    }
};

const editTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body; 

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { title, description },
            { new: true, runValidators: true }
        );

        if (!updatedTodo) {
            res.status(404);
            throw new Error("Todo not found");
        }

        res.status(200).json({
            success: true,
            data: updatedTodo
        });
    } catch (err) {
        next(err);
    }
};

const deleteTodo = async (req, res, next) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findByIdAndDelete(id);

        if (!todo) {
            res.status(404);
            throw new Error("Todo not found");
        }

        
        await User.findByIdAndUpdate(todo.createdBy, {
            $pull: { todo: todo._id }
        });

        res.status(200).json({
            success: true,
            message: "Todo deleted"
        });
    } catch (err) {
        next(err);
    }
};


module.exports = { createTodo, editTodo, getAllTodo, deleteTodo };