const Todo = require('../schema/userSchema');

const createTodo = async (req, res, next) => {
    try {
        const { title, description } = req.body;

        const todo = await Todo.create({ title, description });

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
        const todos = await Todo.find();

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

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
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

        res.status(200).json({
            success: true,
            message: "Todo deleted"
        });
    } catch (err) {

        next(err);

    }
};


module.exports = { createTodo, editTodo, getAllTodo, deleteTodo};