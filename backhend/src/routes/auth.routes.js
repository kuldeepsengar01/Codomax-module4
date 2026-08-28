const express = require('express');
const UserController = require('../controller/auth.controller');
const middlware = require('../middleware/auth.midleware');
const router = express.Router();

router.post('/user/register',UserController.RagisterUser);

router.post('/user/login',middlware.authUser,UserController.LoginUser);

router.get('/user/profile',middlware.authUser,UserController.UserProfile);

module.exports = router