const express = require('express');

const blogController = require('../controller/blog.controller');

const middlware = require('../middleware/auth.midleware');

const router = express.Router();

router.post(
'/blog/create-blog',
middlware.authUser,
blogController.CreateBlog
);

router.get(
'/blog/all-blogs',
blogController.getAllBlogs
);

router.get(
'/blog/user/:id',
blogController.getUserBlog
);

router.put(
'/blog/update/:id',
middlware.authUser,
blogController.updateBlog
);

router.delete(
'/blog/delete/:id',
middlware.authUser,
blogController.deleteBlog
);

module.exports = router;
