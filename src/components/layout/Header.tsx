import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  BellIcon, 
  UserCircleIcon, 
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';
import { Menu, Transition } from '@headlessui/react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(3);

  // Mock user if not logged in for demo
  const displayUser = user || {
    name: 'Demo User',
    email: 'demo@skillup.com',
    role: 'student'
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-400/80 backdrop-blur-xl border-b border-primary-500/20">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center space-x-3 group">
          <div className="relative">
            <BookOpenIcon className="h-8 w-8 text-primary-500 group-hover:animate-glow transition-all duration-300" />
            <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-neon-purple bg-clip-text text-transparent">
            SkillUp
          </span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-primary-500 transition-colors duration-200">
            <BellIcon className="h-6 w-6" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-neon-orange text-dark-400 text-xs rounded-full h-5 w-5 flex items-center justify-center animate-glow">
                {notifications}
              </span>
            )}
          </button>

          {/* User Menu */}
          <Menu as="div" className="relative">
            <Menu.Button className="flex items-center space-x-3 p-2 rounded-xl hover:bg-dark-300/50 transition-all duration-200 group">
              <div className="relative">
                <UserCircleIcon className="h-8 w-8 text-primary-500 group-hover:animate-glow" />
                <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-sm group-hover:blur-md transition-all duration-300"></div>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-white">{displayUser?.name}</p>
                <p className="text-xs text-gray-400 capitalize">{displayUser?.role}</p>
              </div>
            </Menu.Button>

            <Transition
              enter="transition duration-200 ease-out"
              enterFrom="transform scale-95 opacity-0"
              enterTo="transform scale-100 opacity-100"
              leave="transition duration-75 ease-in"
              leaveFrom="transform scale-100 opacity-100"
              leaveTo="transform scale-95 opacity-0"
            >
              <Menu.Items className="absolute right-0 mt-2 w-56 bg-dark-300/90 backdrop-blur-xl rounded-xl shadow-2xl border border-primary-500/20 focus:outline-none">
                <div className="p-2">
                  <Menu.Item>
                    {({ active }) => (
                      <Link
                        to="/profile"
                        className={`${active ? 'bg-primary-500/10 text-primary-500' : 'text-gray-300'
                          } group flex items-center px-4 py-3 text-sm rounded-lg transition-all duration-200`}
                      >
                        <UserCircleIcon className="mr-3 h-5 w-5" />
                        Profile
                      </Link>
                    )}
                  </Menu.Item>
                  
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        className={`${active ? 'bg-primary-500/10 text-primary-500' : 'text-gray-300'
                          } group flex items-center w-full px-4 py-3 text-sm rounded-lg transition-all duration-200`}
                      >
                        <Cog6ToothIcon className="mr-3 h-5 w-5" />
                        Settings
                      </button>
                    )}
                  </Menu.Item>

                  <div className="border-t border-gray-600 my-2"></div>
                  
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`${active ? 'bg-red-500/10 text-red-400' : 'text-gray-300'
                          } group flex items-center w-full px-4 py-3 text-sm rounded-lg transition-all duration-200`}
                      >
                        <ArrowRightOnRectangleIcon className="mr-3 h-5 w-5" />
                        Sign out
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  );
};

export default Header;