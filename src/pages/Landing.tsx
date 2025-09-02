import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  PlayIcon, 
  StarIcon, 
  UserGroupIcon, 
  ChartBarIcon,
  BookOpenIcon,
  LightBulbIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';

const Landing: React.FC = () => {
  const features = [
    {
      icon: LightBulbIcon,
      title: 'AI-Powered Learning',
      description: 'Personalized recommendations based on your learning style and progress'
    },
    {
      icon: ChartBarIcon,
      title: 'Progress Tracking',
      description: 'Detailed analytics and insights to track your learning journey'
    },
    {
      icon: UserGroupIcon,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals and certified educators'
    },
    {
      icon: RocketLaunchIcon,
      title: 'Career Growth',
      description: 'Skills that matter for your career advancement and success'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-400 via-dark-300 to-dark-400">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <BookOpenIcon className="h-8 w-8 text-primary-500 animate-glow" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-neon-purple bg-clip-text text-transparent">
              SkillUp
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link
              to="/login"
              className="px-6 py-2 text-primary-500 hover:text-white border border-primary-500 rounded-xl hover:bg-primary-500/20 transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-semibold hover:from-primary-400 hover:to-neon-purple/80 transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:animate-glow"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-white via-primary-500 to-neon-purple bg-clip-text text-transparent">
                Learn Smarter
              </span>
              <br />
              <span className="text-white">with AI</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience the future of education with our AI-powered learning platform. 
              Get personalized course recommendations, track your progress, and achieve your goals faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link
                to="/signup"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40"
              >
                <span className="relative z-10">Start Learning Today</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-neon-purple opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300 animate-glow"></div>
              </Link>
              
              <button className="flex items-center space-x-3 px-8 py-4 border border-primary-500/50 text-primary-500 rounded-xl hover:bg-primary-500/10 transition-all duration-300 group">
                <PlayIcon className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary-500 mb-2">10k+</div>
                <div className="text-gray-400">Active Learners</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary-500 mb-2">500+</div>
                <div className="text-gray-400">Expert Courses</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary-500 mb-2">95%</div>
                <div className="text-gray-400">Success Rate</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <section className="relative py-20 bg-dark-300/30">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Why Choose <span className="text-primary-500">SkillUp</span>?
              </h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                Our platform combines cutting-edge AI technology with expert-curated content 
                to deliver a learning experience that adapts to you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group relative p-6 bg-dark-400/50 backdrop-blur-sm rounded-2xl border border-primary-500/20 hover:border-primary-500/40 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-neon-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    <feature.icon className="h-12 w-12 text-primary-500 mb-4 group-hover:animate-glow transition-all duration-300" />
                    <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative p-12 bg-gradient-to-br from-dark-300/80 to-dark-400/80 backdrop-blur-xl rounded-3xl border border-primary-500/30 shadow-2xl shadow-primary-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-neon-purple/10 rounded-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-4xl font-bold text-white mb-6">
                  Ready to Transform Your Future?
                </h2>
                <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                  Join thousands of learners who are already advancing their careers with SkillUp's AI-powered platform.
                </p>
                
                <Link
                  to="/signup"
                  className="inline-block px-10 py-4 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl shadow-primary-500/30 hover:shadow-primary-500/50 animate-glow"
                >
                  Start Your Journey
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Landing;