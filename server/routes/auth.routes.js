const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');


router.post('/signup', AuthController.handleSignup);
router.post('/signin', AuthController.handleSignin);
router.get('/logout', AuthController.handleLogout);



module.exports = router;