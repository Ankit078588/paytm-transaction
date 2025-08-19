const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middlewares/jwt');
const AccountController = require('../controllers/account.controller');


router.post('/transfer', isAuthenticated, AccountController.handleTransfer);



module.exports = router;