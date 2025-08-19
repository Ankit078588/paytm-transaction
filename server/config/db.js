const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('Connected to mongoDB.');
    } catch(e) {
        console.log('DB connection error :', e)
    }
}

module.exports = {
    connectDB
}