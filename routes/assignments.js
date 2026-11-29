// routes/assignments.js - every URL that starts with /assignments
const express = require('express');
const router = express.Router();
const controller = require('../controllers/assignmentController');

router.get('/', controller.list);               // Read: list page
router.post('/', controller.create);            // Create
router.post('/:id/edit', controller.update);    // Update
router.post('/:id/delete', controller.remove);  // Delete

module.exports = router;