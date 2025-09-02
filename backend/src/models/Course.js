const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  videoUrl: String,
  duration: String,
  order: Number,
  resources: [{
    title: String,
    url: String,
    type: { type: String, enum: ['pdf', 'link', 'file'] }
  }],
  dppQuestions: [{
    question: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['mcq', 'short-answer', 'true-false'],
      required: true
    },
    options: [String], // For MCQ questions
    correctAnswer: {
      type: String,
      required: true
    },
    explanation: String,
    points: {
      type: Number,
      default: 1
    }
  }]
});

const sectionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  order: Number,
  lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [300, 'Short description cannot exceed 300 characters']
  },
  
  // Media
  thumbnail: {
    type: String,
    required: true
  },
  previewVideo: String,
  
  // Pricing
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  originalPrice: Number,
  currency: {
    type: String,
    default: 'USD'
  },
  
  // Course Details
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  subcategory: String,
  tags: [String],
  language: {
    type: String,
    default: 'English'
  },
  
  // Instructor
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Course Structure
  sections: [sectionSchema],
  
  // Requirements and Outcomes
  requirements: [String],
  whatYouWillLearn: [String],
  targetAudience: [String],
  
  // Analytics
  enrollmentCount: {
    type: Number,
    default: 0
  },
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  reviews: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    comment: String,
    createdAt: { type: Date, default: Date.now }
  }],
  
  // Status
  isPublished: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // SEO
  slug: {
    type: String,
    unique: true,
    sparse: true
  },
  metaDescription: String,
  metaKeywords: [String]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create slug from title
courseSchema.pre('save', function(next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

// Calculate total duration
courseSchema.virtual('totalDuration').get(function() {
  let totalMinutes = 0;
  this.sections.forEach(section => {
    section.lessons.forEach(lesson => {
      if (lesson.duration) {
        const [minutes, seconds] = lesson.duration.split(':').map(Number);
        totalMinutes += minutes + (seconds / 60);
      }
    });
  });
  
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.round(totalMinutes % 60);
  return `${hours}h ${minutes}m`;
});

// Calculate total lessons count
courseSchema.virtual('totalLessons').get(function() {
  return this.sections.reduce((total, section) => total + section.lessons.length, 0);
});

// Update enrollment count
courseSchema.methods.updateEnrollmentCount = async function() {
  const User = mongoose.model('User');
  const count = await User.countDocuments({
    'enrolledCourses.courseId': this._id
  });
  this.enrollmentCount = count;
  return this.save();
};

// Calculate average rating
courseSchema.methods.updateRating = function() {
  if (this.reviews.length === 0) {
    this.rating.average = 0;
    this.rating.count = 0;
    return;
  }
  
  const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
  this.rating.average = Number((sum / this.reviews.length).toFixed(1));
  this.rating.count = this.reviews.length;
};

// Pre-save middleware to update rating
courseSchema.pre('save', function(next) {
  if (this.isModified('reviews')) {
    this.updateRating();
  }
  next();
});

module.exports = mongoose.model('Course', courseSchema);