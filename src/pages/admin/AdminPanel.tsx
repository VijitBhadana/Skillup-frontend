import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UsersIcon,
  BookOpenIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  PlusIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { title: 'Total Users', value: '2,847', icon: UsersIcon, color: 'text-primary-500', change: '+12%' },
    { title: 'Active Courses', value: '156', icon: BookOpenIcon, color: 'text-neon-purple', change: '+8%' },
    { title: 'Revenue', value: '$47,230', icon: CurrencyDollarIcon, color: 'text-neon-green', change: '+23%' },
    { title: 'Completion Rate', value: '89%', icon: ChartBarIcon, color: 'text-neon-orange', change: '+5%' }
  ];

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', joinDate: '2024-12-01', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', joinDate: '2024-12-02', status: 'active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', joinDate: '2024-12-03', status: 'pending' }
  ];

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: ChartBarIcon },
    { id: 'users', name: 'Users', icon: UsersIcon },
    { id: 'courses', name: 'Courses', icon: BookOpenIcon },
    { id: 'analytics', name: 'Analytics', icon: ChartBarIcon }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-dark-300/80 to-dark-400/80 backdrop-blur-xl rounded-3xl border border-primary-500/30 p-8 shadow-2xl shadow-primary-500/10"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-gray-400 text-lg">Manage your SkillUp platform</p>
          </div>
          
          <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300">
            <PlusIcon className="h-5 w-5" />
            <span>Add Course</span>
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

      {/* Stats Grid */}
      {activeTab === 'dashboard' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-6 hover:border-primary-500/40 transition-all duration-300 group hover:transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary-500/20 rounded-xl group-hover:animate-glow transition-all duration-300">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className="text-neon-green text-sm font-medium">{stat.change}</span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Recent Users Table */}
      {activeTab === 'users' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-primary-500/20">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Recent Users</h3>
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="pl-10 pr-4 py-2 bg-dark-400/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none transition-all duration-300"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-400/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Join Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-600/50">
                {recentUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-primary-500/5 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-neon-purple rounded-full flex items-center justify-center">
                          <span className="text-dark-400 font-medium">{user.name.charAt(0)}</span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-white">{user.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{user.joinDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        user.status === 'active' 
                          ? 'bg-neon-green/20 text-neon-green border border-neon-green/30'
                          : 'bg-neon-orange/20 text-neon-orange border border-neon-orange/30'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-primary-500 hover:text-primary-400 transition-colors duration-200">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminPanel;