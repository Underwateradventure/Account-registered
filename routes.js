const express = require('express');
const indexController = require('./Controllers/indexController');
const userController = require('./Controllers/userController');
const dashboardController = require('./Controllers/dashboardController');
const router = express.Router();

/* GET home page. */
router.get('/', index);
router.post('/register', register);
router.post('/login', login);
router.get('/login', logout);
router.get('/dashboard', dashboard)

module.exports = router;