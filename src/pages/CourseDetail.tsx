import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PlayIcon,
  ClockIcon,
  UsersIcon,
  StarIcon,
  BookOpenIcon,
  CheckCircleIcon,
  TrophyIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';

const CourseDetail: React.FC = () => {
  const { id } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Mock course data
  const mockCourse = {
    id: 1,
    title: 'Complete JavaScript Mastery',
    description: 'Master JavaScript from fundamentals to advanced concepts. This comprehensive course covers everything you need to know to become a JavaScript expert, including ES6+, async programming, DOM manipulation, and modern frameworks.',
    thumbnail: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1200',
    price: 99,
    rating: 4.8,
    students: 2500,
    duration: '12 hours',
    lessons: 45,
    level: 'Beginner to Advanced',
    instructor: {
      name: 'John Smith',
      title: 'Senior JavaScript Developer',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    curriculum: [
      {
        title: 'JavaScript Fundamentals',
        lessons: 8,
        duration: '2 hours',
        topics: ['Variables & Data Types', 'Functions & Scope', 'Control Structures', 'Arrays & Objects']
      },
      {
        title: 'Advanced JavaScript',
        lessons: 12,
        duration: '3 hours',
        topics: ['Closures', 'Promises & Async/Await', 'Classes & Inheritance', 'Modules']
      },
      {
        title: 'DOM & Browser APIs',
        lessons: 10,
        duration: '2.5 hours',
        topics: ['DOM Manipulation', 'Event Handling', 'Local Storage', 'Fetch API']
      },
      {
        title: 'Modern JavaScript',
        lessons: 15,
        duration: '4.5 hours',
        topics: ['ES6+ Features', 'Destructuring', 'Spread Operator', 'Modern Patterns']
      }
    ],
    features: [
      'Lifetime access to course content',
      'Certificate of completion',
      'Access to exclusive community',
      'Real-world projects and assignments',
      'Mobile and desktop access',
      '30-day money-back guarantee'
    ]
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCourse(mockCourse);
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-dark-300/80 to-dark-400/80 backdrop-blur-xl rounded-3xl border border-primary-500/30 overflow-hidden shadow-2xl shadow-primary-500/10"
      >
        <div className="flex flex-col lg:flex-row">
          {/* Course Image */}
          <div className="lg:w-1/2 aspect-video lg:aspect-auto relative">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-dark-400/40 flex items-center justify-center group cursor-pointer hover:bg-dark-400/30 transition-all duration-300">
              <div className="bg-primary-500/90 backdrop-blur-sm rounded-full p-6 transform group-hover:scale-110 transition-transform duration-300 animate-glow">
                <PlayIcon className="h-12 w-12 text-dark-400" />
              </div>
            </div>
            <div className="absolute top-4 left-4 bg-neon-green/90 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-dark-400 text-sm font-medium">{course.level}</span>
            </div>
          </div>

          {/* Course Info */}
          <div className="lg:w-1/2 p-8">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-white mb-4">{course.title}</h1>
                <p className="text-gray-300 text-lg leading-relaxed">{course.description}</p>
              </div>

              {/* Course Stats */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center text-yellow-400">
                  <StarIcon className="h-5 w-5 fill-current mr-2" />
                  <span className="font-medium">{course.rating}</span>
                  <span className="text-gray-400 ml-1">({course.students} students)</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <ClockIcon className="h-5 w-5 mr-2" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <BookOpenIcon className="h-5 w-5 mr-2" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center space-x-4 p-4 bg-dark-400/50 rounded-xl border border-primary-500/20">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-white">{course.instructor.name}</h4>
                  <p className="text-sm text-gray-400">{course.instructor.title}</p>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary-500">${course.price}</span>
                  <span className="text-gray-400 line-through">${course.price + 50}</span>
                </div>
                
                <Link
                  to={`/payment/${course.id}`}
                  className="block w-full py-4 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-semibold text-lg text-center transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 animate-glow hover:scale-105"
                >
                  <ShoppingCartIcon className="h-5 w-5 inline mr-2" />
                  Enroll Now
                </Link>
                
                <p className="text-center text-xs text-gray-400">
                  30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Course Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Curriculum */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Course Curriculum</h2>
            <div className="space-y-4">
              {course.curriculum.map((section: any, index: number) => (
                <div key={index} className="border border-gray-600/50 rounded-xl overflow-hidden">
                  <div className="bg-dark-400/50 p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white">{section.title}</h3>
                      <p className="text-sm text-gray-400">
                        {section.lessons} lessons • {section.duration}
                      </p>
                    </div>
                    <CheckCircleIcon className="h-5 w-5 text-neon-green" />
                  </div>
                  <div className="p-4 space-y-2">
                    {section.topics.map((topic: string, topicIndex: number) => (
                      <div key={topicIndex} className="flex items-center text-gray-300">
                        <PlayIcon className="h-4 w-4 mr-3 text-primary-500" />
                        <span className="text-sm">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* What You'll Learn */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4">What You'll Learn</h3>
            <div className="space-y-3">
              {course.features.map((feature: string, index: number) => (
                <div key={index} className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-neon-green mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Course Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4">Course Details</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Duration</span>
                <span className="text-white font-medium">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Lessons</span>
                <span className="text-white font-medium">{course.lessons}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Students</span>
                <span className="text-white font-medium">{course.students.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Level</span>
                <span className="text-white font-medium">{course.level}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;