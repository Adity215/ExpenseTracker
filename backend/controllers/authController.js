const User = require('../models/User')
const jwt = require("jsonwebtoken");

//generate jwt token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
}

//register user
/*exports.registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body;

    //Validation
    if (!fullName || !email || !password) {
        return res.status(400).json({message: "All fields are required"});
    }

    try {
        //check if email already exist
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(400).json({message: "Email already in use"});
        }

        // create the user
        const user = await User.create({
            fullName,
            email,
            password,
            profileImageUrl,
        });

        res.status(201).json({
            id: user._id,
            user,
            token: generateToken(user._id),
        });
    } catch (err) {
        res
            .status(500)
            .json({ message: "Error registering user", error: err.message});
    }
}; */

exports.registerUser = async (req, res) => {
    console.log("📥 Incoming request body:", req.body); // 👈 Debug log

    const { fullName, email, password, profileImageUrl } = req.body;

    // Validation
    if (!fullName || !email || !password) {
        console.log("❌ Missing required fields");
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        // Check for existing user
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log("⚠️ Email already exists:", email);
            return res.status(400).json({ message: "Email already in use" });
        }

        // Create user
        const user = await User.create({
            fullName,
            email,
            password,
            profileImageUrl,
        });

        console.log("✅ User registered:", user);

        res.status(201).json({
            id: user._id,
            user,
            token: generateToken(user._id),
        });
    } catch (err) {
        console.error("🔥 Error registering user:", err.message); // 🔍 Print actual error
        res.status(500).json({
            message: "Error registering user",
            error: err.message,
        });
    }
};


//Login user
exports.loginUser = async (req, res) => {};

//register user
exports.getUserInfo = async (req, res) => {};