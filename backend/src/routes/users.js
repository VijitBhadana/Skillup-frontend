const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');

const router = express.Router();

// Get user statistics
router.get('/stats', async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user.learningStats
    });

  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get user's recent courses
router.get('/recent-courses', async (req, res) => {
  try {
    const userId = req.user.id;
    
    const user = await User.findById(userId)
      .populate({
        path: 'enrolledCourses.courseId',
        select: 'title thumbnail price rating enrollmentCount'
      });

    const recentCourses = user.enrolledCourses
      .sort((a, b) => new Date(b.lastAccessed) - new Date(a.lastAccessed))
      .slice(0, 6)
      .map(enrollment => ({
        ...enrollment.courseId.toObject(),
        progress: enrollment.progress,
        lastAccessed: enrollment.lastAccessed,
        isPurchased: true
      }));

    res.status(200).json({
      success: true,
      data: recentCourses
    });

  } catch (error) {
    console.error('Get recent courses error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;