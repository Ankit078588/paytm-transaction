const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET;


function generateToken(payload) {
    const token = jwt.sign(payload, secret);
    return token;
}

function isAuthenticated(req, res, next) {
    try {
        const token = req.cookies.accessToken;
        if(!token) return res.status(401).json({error: 'Please Login.'});

        const decoded = jwt.verify(token, secret);
        req.user = decoded;

        next();
    } catch(e) {
        res.status(401).json({ error: 'Session Expired. Please Login again.' });
    }
}





module.exports = {
    generateToken,
    isAuthenticated
};