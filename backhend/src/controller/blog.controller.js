const BlogModel = require('../models/blog.mdel'); 
async function CreateBlog(req, res) {

try {

    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: 'Title and Content Required'
        });
    }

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

    const blogs = await BlogModel
        .find({
            author: id
        })
        .populate('author', 'name email');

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

async function updateBlog(req, res) {

try {

    const { id } = req.params;
    const { title, content } = req.body;

    // Find Blog
    const blog = await BlogModel.findById(id);

    if (!blog) {
        return res.status(404).json({
            message: 'Blog Not Found'
        });
    }

    // Check Blog Owner
    if (blog.author.toString() !== req.user.id) {
        return res.status(403).json({
            message: 'You are not authorized to update this blog'
        });
    }

    // Update fields
    if (title) {
        blog.title = title;
    }

    if (content) {
        blog.content = content;
    }

    await blog.save();

    return res.status(200).json({
        message: 'Blog Updated Successfully',
        blog
    });

} catch (error) {

    console.log('UPDATE BLOG ERROR:', error);

    return res.status(500).json({
        message: error.message
    });
}
}

async function deleteBlog(req, res) {

try {

    const { id } = req.params;

    // Find Blog
    const blog = await BlogModel.findById(id);

    if (!blog) {
        return res.status(404).json({
            message: 'Blog Not Found'
        });
    }

    if (blog.author.toString() !== req.user.id) {
        return res.status(403).json({
            message: 'You are not authorized to delete this blog'
        });
    }

    // Delete Blog
    await BlogModel.findByIdAndDelete(id);

    return res.status(200).json({
        message: 'Blog Deleted Successfully'
    });

} catch (error) {

    console.log('DELETE BLOG ERROR:', error);

    return res.status(500).json({
        message: error.message
    });
}

}

module.exports = {
CreateBlog,
getAllBlogs,
getUserBlog,
updateBlog,
deleteBlog
};
