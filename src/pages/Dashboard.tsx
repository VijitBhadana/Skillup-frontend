import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import {
  BookOpenIcon,
  ClockIcon,
  FireIcon,
  TrophyIcon,
  ChartBarIcon,
  PlayIcon,
  StarIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';
import CourseCard from '../components/courses/CourseCard';
import { coursesAPI } from '../services/api/courses';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    coursesCompleted: 0,
    studyHours: 0,
    currentStreak: 0,
    certificates: 0
  });
  const [recentCourses, setRecentCourses] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // Mock data for demo
    setStats({
      coursesCompleted: 12,
      studyHours: 156,
      currentStreak: 7,
      certificates: 8
    });

    // Mock recent courses
    const mockRecentCourses = [
      {
        id: 1,
        title: 'Complete JavaScript Mastery',
        thumbnail: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=400',
        progress: 85,
        isPurchased: true,
        price: 99,
        rating: 4.8
      },
      {
        id: 2,
        title: 'React Development Bootcamp',
        thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400',
        progress: 60,
        isPurchased: true,
        price: 129,
        rating: 4.9
      },
      {
        id: 3,
        title: 'UI/UX Design Fundamentals',
        thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
        progress: 100,
        isPurchased: true,
        price: 79,
        rating: 4.7
      }
    ];

    // Mock recommendations
    const mockRecommendations = [
      {
        id: 4,
        title: 'Machine Learning with Python',
        thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 149,
        rating: 4.9,
        students: 1500
      },
      {
        id: 5,
        title: 'Digital Marketing Strategy',
        thumbnail: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 89,
        rating: 4.6,
        students: 2100
      },
      {
        id: 6,
        title: 'Data Science Essentials',
        thumbnail: 'https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 119,
        rating: 4.8,
        students: 1900
      }
    ];

    setRecentCourses(mockRecentCourses);
    setRecommendations(mockRecommendations);
  }, []);

  const statCards = [
    {
      title: 'Courses Completed',
      value: stats.coursesCompleted,
      icon: BookOpenIcon,
      color: 'from-primary-500 to-neon-blue',
      bgColor: 'primary-500/20'
    },
    {
      title: 'Study Hours',
      value: stats.studyHours,
      icon: ClockIcon,
      color: 'from-neon-purple to-neon-pink',
      bgColor: 'neon-purple/20'
    },
    {
      title: 'Current Streak',
      value: `${stats.currentStreak} days`,
      icon: FireIcon,
      color: 'from-neon-orange to-neon-green',
      bgColor: 'neon-orange/20'
    },
    {
      title: 'Certificates',
      value: stats.certificates,
      icon: TrophyIcon,
      color: 'from-neon-green to-primary-500',
      bgColor: 'neon-green/20'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-dark-300/80 to-dark-400/80 backdrop-blur-xl rounded-3xl border border-primary-500/30 p-8 shadow-2xl shadow-primary-500/10"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, <span className="text-primary-500">{user?.name || 'Demo User'}</span>! 👋
            </h1>
            <p className="text-gray-400 text-lg">
              Ready to continue your learning journey? You're doing great!
            </p>
          </div>
          <div className="hidden md:block">
            <div className="relative">
              <ChartBarIcon className="h-20 w-20 text-primary-500 animate-float" />
              <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-xl animate-glow"></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`bg-dark-300/50 backdrop-blur-sm border border-${stat.bgColor.split('/')[0]}/30 rounded-2xl p-6 hover:border-${stat.bgColor.split('/')[0]}/50 transition-all duration-300 group hover:transform hover:scale-105`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 bg-${stat.bgColor} rounded-xl group-hover:animate-glow transition-all duration-300`}>
                <stat.icon className={`h-6 w-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
              </div>
              <ArrowTrendingUpIcon className="h-5 w-5 text-neon-green" />
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.title}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Continue Learning */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Continue Learning</h2>
          <Link
            to="/courses"
            className="text-primary-500 hover:text-primary-400 font-medium transition-colors duration-200"
          >
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentCourses.slice(0, 3).map((course: any, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <CourseCard course={course} showProgress={true} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="bg-gradient-to-br from-neon-purple/10 to-primary-500/10 backdrop-blur-sm border border-neon-purple/30 rounded-2xl p-8"
      >
        <div className="flex items-center mb-6">
          <div className="p-3 bg-neon-purple/20 rounded-xl mr-4">
            <StarIcon className="h-6 w-6 text-neon-purple animate-glow" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">AI Recommendations</h2>
            <p className="text-gray-400">Courses picked just for you</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.slice(0, 3).map((course: any, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <CourseCard course={course} showAIBadge={true} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;