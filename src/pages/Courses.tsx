import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MagnifyingGlassIcon, FunnelIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import CourseCard from '../components/courses/CourseCard';
import { coursesAPI } from '../services/api/courses';

const Courses: React.FC = () => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'programming', name: 'Programming' },
    { id: 'design', name: 'Design' },
    { id: 'business', name: 'Business' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'data-science', name: 'Data Science' },
    { id: 'ai-ml', name: 'AI & ML' }
  ];

  const sortOptions = [
    { id: 'popular', name: 'Most Popular' },
    { id: 'newest', name: 'Newest' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Highest Rated' }
  ];

  useEffect(() => {
    // Mock data for demo
    setLoading(true);
    setTimeout(() => {
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
  }, [searchTerm, selectedCategory, sortBy]);

  // Mock data for demonstration
  const mockCourses = [
    {
      id: 1,
      title: 'Complete JavaScript Mastery',
      description: 'Learn JavaScript from basics to advanced concepts with real-world projects.',
      thumbnail: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 99,
      rating: 4.8,
      students: 2500,
      duration: '12 hours',
      category: 'programming'
    },
    {
      id: 2,
      title: 'React Development Bootcamp',
      description: 'Build modern web applications with React, hooks, and best practices.',
      thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 129,
      rating: 4.9,
      students: 1800,
      duration: '15 hours',
      category: 'programming'
    },
    {
      id: 3,
      title: 'UI/UX Design Fundamentals',
      description: 'Master the principles of user interface and user experience design.',
      thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 79,
      rating: 4.7,
      students: 3200,
      duration: '10 hours',
      category: 'design'
    },
    {
      id: 4,
      title: 'Machine Learning with Python',
      description: 'Dive into AI and machine learning algorithms with practical Python projects.',
      thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 149,
      rating: 4.9,
      students: 1500,
      duration: '20 hours',
      category: 'ai-ml'
    },
    {
      id: 5,
      title: 'Digital Marketing Strategy',
      description: 'Learn effective digital marketing techniques and grow your business online.',
      thumbnail: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 89,
      rating: 4.6,
      students: 2100,
      duration: '8 hours',
      category: 'marketing'
    },
    {
      id: 6,
      title: 'Data Science Essentials',
      description: 'Analyze data and extract insights using modern data science tools.',
      thumbnail: 'https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 119,
      rating: 4.8,
      students: 1900,
      duration: '16 hours',
      category: 'data-science'
    }
  ];

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Explore Courses</h1>
          <p className="text-gray-400">Discover your next skill with our AI-curated course library</p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-dark-300/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-300"
          />
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="flex flex-col lg:flex-row gap-6"
      >
        {/* Categories */}
        <div className="flex-1">
          <div className="flex items-center mb-3">
            <FunnelIcon className="h-5 w-5 text-primary-500 mr-2" />
            <span className="text-sm font-medium text-gray-300">Categories</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-500 text-dark-400'
                    : 'bg-dark-300/50 text-gray-400 hover:text-primary-500 hover:bg-primary-500/20'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="lg:w-64">
          <div className="flex items-center mb-3">
            <AdjustmentsHorizontalIcon className="h-5 w-5 text-primary-500 mr-2" />
            <span className="text-sm font-medium text-gray-300">Sort By</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-2 bg-dark-300/50 border border-gray-600 rounded-xl text-white focus:border-primary-500 focus:outline-none transition-all duration-300"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id} className="bg-dark-400">
                {option.name}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Courses Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {loading ? (
          // Loading Skeleton
          Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="bg-dark-400/50 border border-gray-600/50 rounded-2xl overflow-hidden animate-pulse">
              <div className="aspect-video bg-gray-700"></div>
              <div className="p-6 space-y-3">
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-700 rounded w-full"></div>
                <div className="h-3 bg-gray-700 rounded w-2/3"></div>
              </div>
            </div>
          ))
        ) : (
          filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <CourseCard course={course} showProgress={false} />
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Empty State */}
      {!loading && filteredCourses.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center py-16"
        >
          <div className="text-gray-400 mb-4">
            <MagnifyingGlassIcon className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No courses found</h3>
          <p className="text-gray-400">Try adjusting your search or filter criteria</p>
        </motion.div>
      )}
    </div>
  );
};

export default Courses;