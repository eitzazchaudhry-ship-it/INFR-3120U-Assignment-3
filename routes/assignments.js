// routes/assignments.js - every URL that starts with /assignments
const express = require('express');
const router = express.Router();
const controller = require('../controllers/assignmentController');
const { ensureAuth } = require('../middleware/auth');

router.get('/', controller.list);                           // Read: public, anyone can view
router.post('/', ensureAuth, controller.create);            // Create: logged in users only
router.post('/:id/edit', ensureAuth, controller.update);    // Update: logged in users only
router.post('/:id/delete', ensureAuth, controller.remove);  // Delete: logged in users only

module.exports = router;