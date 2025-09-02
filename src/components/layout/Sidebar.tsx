import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  HomeIcon,
  BookOpenIcon,
  UserIcon,
  CogIcon,
  ChartBarIcon,
  AcademicCapIcon,
  CreditCardIcon,
  UsersIcon
} from '@heroicons/react/24/outline';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'Courses', href: '/courses', icon: BookOpenIcon },
    { name: 'My Learning', href: '/my-courses', icon: AcademicCapIcon },
    { name: 'Progress', href: '/progress', icon: ChartBarIcon },
    { name: 'Profile', href: '/profile', icon: UserIcon },
  ];

  const adminNavigation = [
    { name: 'Admin Panel', href: '/admin', icon: CogIcon },
    { name: 'Manage Users', href: '/admin/users', icon: UsersIcon },
    { name: 'Payments', href: '/admin/payments', icon: CreditCardIcon },
  ];

  return (
    <aside className="fixed left-0 top-16 h-full w-64 bg-dark-400/50 backdrop-blur-xl border-r border-primary-500/20 z-40">
      <nav className="p-6">
        <div className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500/20 to-neon-purple/20 text-primary-500 border border-primary-500/30 shadow-lg shadow-primary-500/20'
                    : 'text-gray-400 hover:text-primary-500 hover:bg-primary-500/10'
                }`}
              >
                <item.icon 
                  className={`mr-3 h-5 w-5 transition-all duration-200 ${
                    isActive ? 'animate-glow' : 'group-hover:scale-110'
                  }`} 
                />
                {item.name}
                {isActive && (
                  <div className="absolute right-2 w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                )}
              </Link>
            );
          })}
        </div>

        {user?.role === 'admin' && (
          <div className="mt-8">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Administration
            </div>
            <div className="mt-2 space-y-2">
              {adminNavigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-neon-orange/20 to-neon-pink/20 text-neon-orange border border-neon-orange/30'
                        : 'text-gray-400 hover:text-neon-orange hover:bg-neon-orange/10'
                    }`}
                  >
                    <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Show admin panel for demo */}
        <div className="mt-8">
          <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Administration (Demo)
          </div>
          <div className="mt-2 space-y-2">
            {adminNavigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-neon-orange/20 to-neon-pink/20 text-neon-orange border border-neon-orange/30'
                      : 'text-gray-400 hover:text-neon-orange hover:bg-neon-orange/10'
                  }`}
                >
                  <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;