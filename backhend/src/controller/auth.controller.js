const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

async function RagisterUser(req, res) {
try {

    const { name, email, mobile, password } = req.body;

    // Check all fields
    if (!name || !email || !mobile || !password) {
        return res.status(400).json({
            message: "Please Fill All Details"
        });
    }

    // Check existing user
    const existingUser = await UserModel.findOne({
        email
    });

    if (existingUser) {
        return res.status(409).json({
            message: "User Already Registered"
        });
    }

    // Hash Password
    const hashpassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await UserModel.create({
        name,
        email,
        mobile,
        password: hashpassword
    });

    // Generate JWT
    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    // Cookie
    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(201).json({
        message: "User Created Successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile
        }
    });

} catch (error) {

    console.log("REGISTER ERROR:", error);

    return res.status(500).json({
        message: error.message
    });
}

}

async function LoginUser(req, res) {
try {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and Password Required"
        });
    }

    const user = await UserModel.findOne({
        email
    });

    if (!user) {
        return res.status(401).json({
            message: "Invalid Email OR Password Please Register"
        });
    }

    const isValidPassword = await bcrypt.compare(
        password,
        user.password
    );

    if (!isValidPassword) {
        return res.status(401).json({
            message: "Invalid Password"
        });
    }

    // Generate Token
    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    // Set Cookie
    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
        message: "User Login Successfully",
        user: {
            id: user._id,
            name: user.name,
            mobile: user.mobile,
            email: user.email
        }
    });

} catch (error) {

    console.log("LOGIN ERROR:", error);

    return res.status(500).json({
        message: error.message
    });
}
}

async function UserProfile(req, res) {

try {

    const user = await UserModel
        .findById(req.user.id)
        .select('-password');

    if (!user) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    return res.status(200).json({
        message: "Profile Get Successfully",
        user
    });

} catch (error) {

    console.log("PROFILE ERROR:", error);

    return res.status(500).json({
        message: error.message
    });
}

}

async function UpdateUser(req, res) {
try {

    const { name, email, mobile, password } = req.body;

    // Find Logged In User
    const user = await UserModel.findById(req.user.id);

    if (!user) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    // Update Name
    if (name) {
        user.name = name;
    }

    // Update Email
    if (email) {

        // Check email already used by another user
        const existingUser = await UserModel.findOne({
            email,
            _id: { $ne: req.user.id }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email Already Used"
            });
        }

        user.email = email;
    }

    // Update Mobile
    if (mobile) {
        user.mobile = mobile;
    }

    // Update Password
    if (password) {
        user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    return res.status(200).json({
        message: "Profile Updated Successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile
        }
    });

} catch (error) {

    console.log("UPDATE USER ERROR:", error);

    return res.status(500).json({
        message: error.message
    });
}

}

async function DeleteUser(req, res) {


try {

    const user = await UserModel.findById(req.user.id);

    if (!user) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    await UserModel.findByIdAndDelete(req.user.id);

    // Remove Token Cookie
    res.clearCookie("token");

    return res.status(200).json({
        message: "User Account Deleted Successfully"
    });

} catch (error) {

    console.log("DELETE USER ERROR:", error);

    return res.status(500).json({
        message: error.message
    });
}


}

module.exports = {
RagisterUser,
LoginUser,
UserProfile,
UpdateUser,
DeleteUser
};
