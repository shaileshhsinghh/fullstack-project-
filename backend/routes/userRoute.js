const express = require('express');
const router = express.Router();
const { createTodo, editTodo, getAllTodo, deleteTodo} = require('../controllers/crud');
const {registerUser, loginUser} = require('../controllers/authController');
const Authorisation = require('../middlewares/authorisation');

router.post('/create',Authorisation, createTodo);

router.get('/seeall',Authorisation, getAllTodo);

router.patch('/todo/:id',Authorisation, editTodo);

router.delete('/todo/:id',Authorisation, deleteTodo);

router.post('/register',registerUser);

router.post('/login',loginUser);




module.exports = router;