import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  UserCircleIcon,
  BookOpenIcon,
  ClockIcon,
  FireIcon,
  TrophyIcon,
  AcademicCapIcon,
  CalendarIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [userStats, setUserStats] = useState({
    coursesCompleted: 0,
    studyHours: 0,
    currentStreak: 0,
    certificates: 0,
    totalCourses: 0,
    averageRating: 0
  });
  const [purchasedCourses, setPurchasedCourses] = useState([]);

  useEffect(() => {
    // Mock user activity data - in real app, this would come from API
    setUserStats({
      coursesCompleted: 12,
      studyHours: 156,
      currentStreak: 7,
      certificates: 8,
      totalCourses: 15,
      averageRating: 4.8
    });

    setPurchasedCourses([
      {
        id: 1,
        title: 'Complete JavaScript Mastery',
        progress: 85,
        lastAccessed: '2 hours ago',
        thumbnail: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: 2,
        title: 'React Development Bootcamp',
        progress: 60,
        lastAccessed: '1 day ago',
        thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: 3,
        title: 'UI/UX Design Fundamentals',
        progress: 100,
        lastAccessed: '3 days ago',
        thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300'
      }
    ]);
  }, []);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: ChartBarIcon },
    { id: 'courses', name: 'My Courses', icon: BookOpenIcon },
    { id: 'certificates', name: 'Certificates', icon: TrophyIcon },
    { id: 'settings', name: 'Settings', icon: UserCircleIcon }
  ];

  const StatCard = ({ title, value, icon: Icon, color, bgColor }: any) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`bg-dark-400/50 backdrop-blur-sm border border-${bgColor}/30 rounded-2xl p-6 group hover:border-${bgColor}/50 transition-all duration-300`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 bg-${bgColor}/20 rounded-xl group-hover:animate-glow transition-all duration-300`}>
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-dark-300/80 to-dark-400/80 backdrop-blur-xl rounded-3xl border border-primary-500/30 p-8 shadow-2xl shadow-primary-500/10"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-neon-purple rounded-full flex items-center justify-center">
              <UserCircleIcon className="h-16 w-16 text-dark-400" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-neon-purple/30 rounded-full blur-xl animate-glow"></div>
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-2">{user?.name || 'Demo User'}</h1>
            <p className="text-gray-400 mb-4">{user?.email || 'demo@skillup.com'}</p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center text-gray-300">
                <CalendarIcon className="h-4 w-4 mr-2" />
                <span>Joined December 2024</span>
              </div>
              <div className="flex items-center text-neon-green">
                <CheckCircleIcon className="h-4 w-4 mr-2" />
                <span>Verified Account</span>
              </div>
            </div>
          </div>

          <button className="px-6 py-3 bg-gradient-to-r from-primary-500/20 to-neon-purple/20 border border-primary-500/50 text-primary-500 rounded-xl hover:from-primary-500/30 hover:to-neon-purple/30 transition-all duration-300">
            Edit Profile
          </button>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="border-b border-gray-600">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-500'
                  : 'border-transparent text-gray-400 hover:text-primary-500'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Courses Completed"
                value={userStats.coursesCompleted}
                icon={BookOpenIcon}
                color="text-primary-500"
                bgColor="primary-500"
              />
              <StatCard
                title="Study Hours"
                value={userStats.studyHours}
                icon={ClockIcon}
                color="text-neon-purple"
                bgColor="neon-purple"
              />
              <StatCard
                title="Current Streak"
                value={`${userStats.currentStreak} days`}
                icon={FireIcon}
                color="text-neon-orange"
                bgColor="neon-orange"
              />
              <StatCard
                title="Certificates"
                value={userStats.certificates}
                icon={TrophyIcon}
                color="text-neon-green"
                bgColor="neon-green"
              />
            </div>

            {/* Learning Activity */}
            <div className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Learning Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">This Week</span>
                  <span className="text-white font-medium">12 hours</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary-500 to-neon-green h-2 rounded-full w-3/4"></div>
                </div>
                <p className="text-sm text-gray-400">You're ahead of your weekly goal! Keep up the great work.</p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'courses' && (
          <motion.div
            key="courses"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">My Purchased Courses</h3>
              <div className="space-y-4">
                {purchasedCourses.map((course: any) => (
                  <div key={course.id} className="flex items-center space-x-4 p-4 bg-dark-400/50 rounded-xl border border-gray-600/50 hover:border-primary-500/50 transition-all duration-300">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-white">{course.title}</h4>
                      <p className="text-sm text-gray-400">Last accessed: {course.lastAccessed}</p>
                      <div className="mt-2">
                        <div className="flex justify-between text-sm text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary-500 to-neon-green h-2 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <Link 
                      to={`/learn/${course.id}`}
                      className="px-4 py-2 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-lg font-medium hover:shadow-lg transition-all duration-300 inline-block"
                    >
                      Continue
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'certificates' && (
          <motion.div
            key="certificates"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">My Certificates</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.from({ length: userStats.certificates }).map((_, index) => (
                  <div key={index} className="bg-gradient-to-br from-neon-green/10 to-primary-500/10 border border-neon-green/30 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <TrophyIcon className="h-8 w-8 text-neon-green mr-3" />
                      <div>
                        <h4 className="font-semibold text-white">JavaScript Mastery</h4>
                        <p className="text-sm text-gray-400">Completed Dec 2024</p>
                      </div>
                    </div>
                    <button className="w-full py-2 bg-neon-green/20 border border-neon-green/50 text-neon-green rounded-lg hover:bg-neon-green/30 transition-all duration-300">
                      Download Certificate
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;