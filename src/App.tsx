import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { PublicRoute } from './components/auth/PublicRoute';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import EmailVerification from './pages/auth/EmailVerification';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import CoursePlayer from './pages/CoursePlayer';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import AdminPanel from './pages/admin/AdminPanel';
import Chatbot from './components/chatbot/Chatbot';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-dark-400 via-dark-300 to-dark-400">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
            <Route path="/verify-email" element={<EmailVerification />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={
                <Layout><Dashboard /></Layout>
            } />
            <Route path="/courses" element={
                <Layout><Courses /></Layout>
            } />
            <Route path="/courses/:id" element={
                <Layout><CourseDetail /></Layout>
            } />
            <Route path="/learn/:courseId" element={
                <CoursePlayer />
            } />
            <Route path="/payment/:courseId" element={
                <Layout><Payment /></Layout>
            } />
            <Route path="/profile" element={
                <Layout><Profile /></Layout>
            } />
            <Route path="/admin" element={
                <Layout><AdminPanel /></Layout>
            } />
            
            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          
          {/* Global Components */}
          <Chatbot />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#0A0A0A',
                color: '#00F5FF',
                border: '1px solid #00F5FF',
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;