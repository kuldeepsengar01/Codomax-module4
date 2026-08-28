const BlogModel = require('../models/blog.mdel');


async function CreateBlog(req, res) {

    try {

        const { title, content } = req.body;

        // Check fields
        if (!title || !content) {
            return res.status(400).json({
                message: 'Title and Content Required'
            });
        }

        // Create Blog
        const blog = await BlogModel.create({
            title,
            content,
            author: req.user.id
        });

        return res.status(201).json({
            message: 'Blog Created Successfully',
            blog
        });

    } catch (error) {

        console.log('CREATE BLOG ERROR:', error);

        return res.status(500).json({
            message: error.message
        });
    }
}


async function getAllBlogs(req, res) {
    try {

        const blogs = await BlogModel
            .find()
            .populate('author', 'name email');

        return res.status(200).json({
            message: 'Fetched Blogs Successfully',
            blogs
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });
    }
}

async function getUserBlog(req, res) {

    try {

        const { id } = req.params;

        const blogs = await BlogModel.find({
            author: id
        });

        return res.status(200).json({
            message: 'User Blogs Fetched Successfully',
            blogs
        });

    } catch (error) {

        console.log('GET USER BLOGS ERROR:', error);

        return res.status(500).json({
            message: error.message
        });
    }
}


module.exports = {
    CreateBlog,
    getAllBlogs,
    getUserBlog
};

