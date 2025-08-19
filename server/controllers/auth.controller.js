const { generateToken } = require("../middlewares/jwt");
const User = require("../models/user");



// 1. User signup
async function handleSignup(req, res) {
    try {
        const {name, email, password} = req.body;
        if(!name || !email || !password) {
            return res.status(400).json({message: 'All fields are required'});
        }

        // check if user already exists
        const user = await User.findOne({email});
        if(user) {
            return res.status(400).json({message: 'Email already registered.'});
        }

        // create user
        const balance = Math.floor(1 + Math.random() * 10000);    
        const newUser = await User.create({
            name,
            email,
            password,
            balance
        })

        return res.status(200).json({message: 'Registration successful.'});
    } catch(e) {
        res.status(500).json({ message: e.message || 'Internal Server Error' });
    }
}


// 2. User Login
async function handleSignin(req, res) {
    try {
        const {email, password} = req.body;
        if(!email || !password) {
            return res.status(400).json({message: 'All fields are required'});
        }

        // check user exists or not
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message: 'Incorrect email or password.'});
        }

        // check password
        const isMatch = user.comparePassword(password);  
        if(!isMatch) { return res.status(400).json({message: 'Incorrect email or password.'}) }
        

        // send response + token
        const token = generateToken({_id: user._id});
        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: true,                   // since, it works for both development phase + prod. phase
            sameSite: 'none',
            maxAge: 30 * 24 * 60 * 60 * 1000
        });
            
        return res.status(200).json({message: 'Login successful', token});   
    } catch(e) {
        res.status(500).json({ message: e.message || 'Internal Server Error' });
    }
}


// 3. User Logout
async function handleLogout(req, res) {
    try {

    } catch(e) {
        
    }
}



module.exports = {
    handleSignup,
    handleSignin,
    handleLogout
}