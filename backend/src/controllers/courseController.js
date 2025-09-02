const Course = require('../models/Course');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// Get all courses with filters
const getCourses = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 12, 
      category, 
      level, 
      search, 
      sortBy = 'popular',
      minPrice,
      maxPrice
    } = req.query;

    // Build filter object
    const filter = { isPublished: true, isActive: true };
    
    if (category && category !== 'all') {
      filter.category = new RegExp(category, 'i');
    }
    
    if (level) {
      filter.level = level;
    }
    
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Build sort object
    let sort = {};
    switch (sortBy) {
      case 'newest':
        sort = { createdAt: -1 };
        break;
      case 'price-low':
        sort = { price: 1 };
        break;
      case 'price-high':
        sort = { price: -1 };
        break;
      case 'rating':
        sort = { 'rating.average': -1 };
        break;
      default: // popular
        sort = { enrollmentCount: -1, 'rating.average': -1 };
    }

    const courses = await Course.find(filter)
      .populate('instructor', 'name avatar')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const totalCourses = await Course.countDocuments(filter);
    const totalPages = Math.ceil(totalCourses / limit);

    res.status(200).json({
      success: true,
      data: courses,
      pagination: {
        currentPage: Number(page),
        totalPages,
        totalCourses,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get single course by ID
const getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    
    const course = await Course.findById(id)
      .populate('instructor', 'name email avatar bio')
      .populate('reviews.userId', 'name avatar');

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if user has purchased this course
    let isPurchased = false;
    if (req.user) {
      const user = await User.findById(req.user.id);
      isPurchased = user.enrolledCourses.some(
        enrollment => enrollment.courseId.toString() === id
      );
    }

    res.status(200).json({
      success: true,
      data: {
        ...course.toObject(),
        isPurchased
      }
    });

  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update course progress
const updateProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { lessonId, watchTime, isCompleted } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    const courseEnrollment = user.enrolledCourses.find(
      enrollment => enrollment.courseId.toString() === courseId
    );

    if (!courseEnrollment) {
      return res.status(404).json({
        success: false,
        message: 'Course enrollment not found'
      });
    }

    // Update lesson completion
    if (isCompleted && !courseEnrollment.completedLessons.includes(lessonId)) {
      courseEnrollment.completedLessons.push(lessonId);
    }

    // Update last accessed
    courseEnrollment.lastAccessed = new Date();

    // Calculate overall progress
    const course = await Course.findById(courseId);
    const totalLessons = course.sections.reduce((total, section) => total + section.lessons.length, 0);
    courseEnrollment.progress = Math.round((courseEnrollment.completedLessons.length / totalLessons) * 100);

    // Update study hours
    if (watchTime) {
      user.learningStats.studyHours += Math.round(watchTime / 3600); // Convert seconds to hours
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Progress updated successfully',
      data: {
        progress: courseEnrollment.progress,
        completedLessons: courseEnrollment.completedLessons.length,
        totalLessons
      }
    });

  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Submit DPP answers
const submitDPP = async (req, res) => {
  try {
    const { courseId, lessonId } = req.params;
    const { answers } = req.body;
    const userId = req.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Find the lesson and its DPP questions
    let lesson = null;
    for (const section of course.sections) {
      lesson = section.lessons.id(lessonId);
      if (lesson) break;
    }

    if (!lesson || !lesson.dppQuestions.length) {
      return res.status(404).json({
        success: false,
        message: 'Lesson or DPP questions not found'
      });
    }

    // Calculate score
    let correctAnswers = 0;
    const totalQuestions = lesson.dppQuestions.length;

    lesson.dppQuestions.forEach((question, index) => {
      if (answers[index] && answers[index].toLowerCase() === question.correctAnswer.toLowerCase()) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = score >= 70; // 70% passing threshold

    // Update user's quiz score
    const user = await User.findById(userId);
    const courseEnrollment = user.enrolledCourses.find(
      enrollment => enrollment.courseId.toString() === courseId
    );

    if (courseEnrollment) {
      const existingQuizIndex = courseEnrollment.quizScores.findIndex(
        quiz => quiz.lessonId === lessonId
      );

      if (existingQuizIndex >= 0) {
        courseEnrollment.quizScores[existingQuizIndex].score = Math.max(
          courseEnrollment.quizScores[existingQuizIndex].score,
          score
        );
        courseEnrollment.quizScores[existingQuizIndex].attempts += 1;
        courseEnrollment.quizScores[existingQuizIndex].lastAttempt = new Date();
      } else {
        courseEnrollment.quizScores.push({
          lessonId,
          score,
          attempts: 1,
          lastAttempt: new Date()
        });
      }

      await user.save();
    }

    res.status(200).json({
      success: true,
      data: {
        score,
        passed,
        correctAnswers,
        totalQuestions,
        feedback: passed 
          ? 'Great job! You can proceed to the next lesson.' 
          : 'Keep practicing! You need 70% to unlock the next lesson.'
      }
    });

  } catch (error) {
    console.error('Submit DPP error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getCourses,
  getCourse,
  updateProgress,
  submitDPP
};