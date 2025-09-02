import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ClockIcon,
  StarIcon,
  UsersIcon,
  PlayIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

interface CourseCardProps {
  course: any;
  showProgress?: boolean;
  showAIBadge?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, showProgress, showAIBadge }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative bg-dark-400/60 backdrop-blur-sm border border-gray-600/50 rounded-2xl overflow-hidden hover:border-primary-500/50 transition-all duration-300 shadow-lg shadow-dark-400/50 hover:shadow-primary-500/20"
    >
      {/* AI Badge */}
      {showAIBadge && (
        <div className="absolute top-4 left-4 z-10 flex items-center space-x-1 bg-gradient-to-r from-neon-purple to-primary-500 px-3 py-1 rounded-full text-xs font-medium text-dark-400">
          <SparklesIcon className="h-3 w-3" />
          <span>AI Pick</span>
        </div>
      )}

      {/* Course Image */}
      <div className="relative aspect-video bg-gradient-to-br from-primary-500/20 to-neon-purple/20 flex items-center justify-center">
        <img
          src={course.thumbnail || `https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800`}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-primary-500/90 backdrop-blur-sm rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300">
            <PlayIcon className="h-8 w-8 text-dark-400" />
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-primary-500 transition-colors duration-200">
            {course.title || 'Complete JavaScript Course'}
          </h3>
          <div className="flex items-center text-yellow-400 ml-2">
            <StarIcon className="h-4 w-4 fill-current" />
            <span className="text-sm ml-1">{course.rating || '4.8'}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {course.description || 'Master JavaScript from basics to advanced concepts with hands-on projects and real-world applications.'}
        </p>

        {/* Course Stats */}
        <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
          <div className="flex items-center">
            <ClockIcon className="h-4 w-4 mr-1" />
            <span>{course.duration || '12 hours'}</span>
          </div>
          <div className="flex items-center">
            <UsersIcon className="h-4 w-4 mr-1" />
            <span>{course.students || '2.5k'} students</span>
          </div>
        </div>

        {/* Progress Bar (if showProgress) */}
        {showProgress && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-400 mb-1">
              <span>Progress</span>
              <span>{course.progress || 0}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-neon-green h-2 rounded-full transition-all duration-300"
                style={{ width: `${course.progress || 0}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary-500">
            {course.price ? `$${course.price}` : 'Free'}
          </span>
          <Link
            to={`/courses/${course.id}`}
            className="px-6 py-2 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-medium hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 group-hover:animate-glow"
          >
            View Course
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;