const express = require('express');

const UserController = require('../controller/auth.controller');

const middlware = require('../middleware/auth.midleware');

const router = express.Router();

router.post(
'/user/register',
UserController.RagisterUser
);

// Login par auth middleware nahi lagega
router.post(
'/user/login',
UserController.LoginUser
);


router.get(
'/user/profile',
middlware.authUser,
UserController.UserProfile
);


router.put(
'/user/update-profile',
middlware.authUser,
UserController.UpdateUser
);


router.delete(
'/user/delete-profile',
middlware.authUser,
UserController.DeleteUser
);

module.exports = router;
