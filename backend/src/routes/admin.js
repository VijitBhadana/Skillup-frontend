const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Apply admin authentication to all routes
router.use(adminAuth);

// Get admin dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalCourses, totalRevenue] = await Promise.all([
      User.countDocuments(),
      Course.countDocuments({ isPublished: true }),
      User.aggregate([
        { $unwind: '$purchases' },
        { $match: { 'purchases.status': 'completed' } },
        { $group: { _id: null, total: { $sum: '$purchases.amount' } } }
      ])
    ]);

    const revenue = totalRevenue.length > 0 ? totalRevenue[0].total : 0;

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalCourses,
        totalRevenue: revenue,
        completionRate: 89 // This would be calculated from actual data
      }
    });

  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get all users with pagination
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    const filter = {};
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }

    const users = await User.find(filter)
      .select('-password -emailVerificationToken -passwordResetToken')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const totalUsers = await User.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: users,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(totalUsers / limit),
        totalUsers
      }
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;