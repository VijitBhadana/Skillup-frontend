const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    enum: ['student', 'instructor', 'admin'],
    default: 'student'
  },
  avatar: {
    type: String,
    default: ''
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  passwordResetToken: String,
  passwordResetExpires: Date,
  
  // Learning Analytics
  learningStats: {
    coursesCompleted: { type: Number, default: 0 },
    studyHours: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    lastStudyDate: Date,
    certificates: { type: Number, default: 0 }
  },
  
  // User Preferences
  preferences: {
    learningStyle: {
      type: String,
      enum: ['visual', 'auditory', 'kinesthetic', 'reading'],
      default: 'visual'
    },
    interests: [String],
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      recommendations: { type: Boolean, default: true }
    }
  },
  
  // Course Progress
  enrolledCourses: [{
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    enrollmentDate: { type: Date, default: Date.now },
    progress: { type: Number, default: 0 },
    lastAccessed: Date,
    completedLessons: [String],
    quizScores: [{
      lessonId: String,
      score: Number,
      attempts: Number,
      lastAttempt: Date
    }]
  }],
  
  // Payment History
  purchases: [{
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    amount: Number,
    currency: { type: String, default: 'USD' },
    paymentMethod: String,
    stripePaymentId: String,
    purchaseDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Update learning streak
userSchema.methods.updateStreak = function() {
  const today = new Date();
  const lastStudy = this.learningStats.lastStudyDate;
  
  if (!lastStudy) {
    this.learningStats.currentStreak = 1;
  } else {
    const daysDiff = Math.floor((today - lastStudy) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 1) {
      this.learningStats.currentStreak += 1;
    } else if (daysDiff > 1) {
      this.learningStats.currentStreak = 1;
    }
  }
  
  this.learningStats.lastStudyDate = today;
};

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return this.name;
});

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.emailVerificationToken;
  delete userObject.passwordResetToken;
  delete userObject.passwordResetExpires;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);