const express = require('express');
const indexController = require('./Controllers/indexController');
const userController = require('./Controllers/userController');
const router = express.Router();

/* GET home page. */
router.get('/', index);
router.post('/register', register);
router.post('/login', login);

module.exports = router;