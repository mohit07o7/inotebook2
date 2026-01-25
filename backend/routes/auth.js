const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = 'Mohitisagoodboy';  // Keep this secret!
//Route 1: Create a user using: POST "/api/auth/". No login required
router.post('/', [
    body('name', 'Enter a valid name').isLength({ min: 3 }),
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password must be at least 5 characters').isLength({ min: 5 })
], async (req, res) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        // Check if user already exists
        let user = await User.findOne({ email: req.body.email });
        if (user) {
            return res.status(400).json({ error: "Sorry, a user with this email already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const secPass = await bcrypt.hash(req.body.password, salt);

        // Create new user
        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: secPass  // Use hashed password!
        });

        // Create JWT token payload with user id
        const data = {
            user: {
                id: user.id
            }
        };

        // Sign the token
        const authToken = jwt.sign(data, JWT_SECRET);

        res.json({ success: true, authToken });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server error occurred" });
    }
});

// Route 2: Authenticate a user using: POST "/api/auth/login". No login required
router.post('/login', [
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password cannot be blank').exists()
],async (req, res) => {
        const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const {email, password} = req.body;
    try {
        // Check if user exists
        let user = await User.findOne({email});
        console.log("User found:", user ? "Yes" : "No");
        if (!user) {
            return res.status(400).json({error: "Please try to login with correct credentials"});
        }
        
        const passwordCompare = await bcrypt.compare(password, user.password);
        console.log("Password match:", passwordCompare);
        if (!passwordCompare) {
            return res.status(400).json({error: "Please try to login with correct credentials"});
        }
        const data = {
            user: {
                id: user.id
            }
        };
        const authToken = jwt.sign(data, JWT_SECRET);
        res.json({success: true, authToken});
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server error occurred" });
    }
});

//Route 3: Get logged in user details using: POST "/api/auth/getuser". Login required
router.post('/getuser', fetchuser, async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select("-password");
        res.send(user);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server error occurred" });
    }
});

module.exports = router;
