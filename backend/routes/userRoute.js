const express = require('express');
const router = express.Router();
const { createTodo, editTodo, getAllTodo, deleteTodo} = require('../controllers/crud');

router.post('/create', createTodo);

router.get('/seeall',getAllTodo);

router.patch('/todo/:id',editTodo);

router.delete('/todo/:id',deleteTodo);

module.exports = router;