// routes/index.js - the splash/home page
const express = require('express');
const router = express.Router();
const controller = require('../controllers/assignmentController');

router.get('/', controller.home);

module.exports = router;