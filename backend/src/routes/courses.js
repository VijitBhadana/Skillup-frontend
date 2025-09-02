const express = require('express');
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', courseController.getCourses);
router.get('/:id', courseController.getCourse);

// Protected routes
router.patch('/:courseId/progress', authMiddleware, courseController.updateProgress);
router.post('/:courseId/lessons/:lessonId/dpp', authMiddleware, courseController.submitDPP);

module.exports = router;