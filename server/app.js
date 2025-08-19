require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectDB } = require('./config/db');
const PORT = process.env.PORT || 3000;



const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));



const authRoutes = require('./routes/auth.routes');
const accountRoutes = require('./routes/account.routes');
app.use('/api/auth', authRoutes)
app.use('/api/account', accountRoutes)




async function startServer() {
    try {
        await connectDB();
        app.listen( PORT, () => {
            console.log(`Server running on PORT: ${PORT}`) 
        });
    } catch(e) {
        console.error('Failed to connect to DB. Server not started.');
    }
}

startServer();