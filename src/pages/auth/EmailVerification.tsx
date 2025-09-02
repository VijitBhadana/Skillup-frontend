import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EnvelopeIcon, CheckCircleIcon, BookOpenIcon } from '@heroicons/react/24/outline';

const EmailVerification: React.FC = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleResendEmail = () => {
    setCountdown(60);
    setCanResend(false);
    // API call to resend verification email
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-400 via-dark-300 to-dark-400 flex items-center justify-center p-6">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-dark-400/60 backdrop-blur-xl border border-primary-500/30 rounded-3xl shadow-2xl shadow-primary-500/20 overflow-hidden">
          {/* Header */}
          <div className="px-8 py-10 text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                {isVerified ? (
                  <CheckCircleIcon className="h-16 w-16 text-neon-green animate-glow" />
                ) : (
                  <EnvelopeIcon className="h-16 w-16 text-primary-500 animate-glow" />
                )}
                <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-xl"></div>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-4">
              {isVerified ? 'Email Verified!' : 'Check Your Email'}
            </h1>
            
            <p className="text-gray-400 leading-relaxed">
              {isVerified 
                ? 'Your account has been successfully verified. You can now access all features.'
                : 'We\'ve sent a verification link to your email address. Please click the link to verify your account.'
              }
            </p>
          </div>

          {/* Content */}
          <div className="px-8 py-8">
            {!isVerified ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-500/20 rounded-full mb-4">
                    <BookOpenIcon className="h-6 w-6 text-primary-500" />
                  </div>
                  <p className="text-gray-300 text-sm">
                    Can't find the email? Check your spam folder or click below to resend.
                  </p>
                </div>

                <button
                  onClick={handleResendEmail}
                  disabled={!canResend}
                  className="w-full py-3 bg-gradient-to-r from-primary-500/20 to-neon-purple/20 border border-primary-500/50 text-primary-500 rounded-xl font-medium transition-all duration-300 hover:from-primary-500/30 hover:to-neon-purple/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {canResend ? 'Resend Verification Email' : `Resend in ${countdown}s`}
                </button>

                <div className="text-center">
                  <Link
                    to="/login"
                    className="text-sm text-gray-400 hover:text-primary-500 transition-colors duration-200"
                  >
                    ← Back to Login
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-neon-green/20 rounded-full">
                  <CheckCircleIcon className="h-8 w-8 text-neon-green" />
                </div>
                
                <Link
                  to="/login"
                  className="block w-full py-4 bg-gradient-to-r from-neon-green to-primary-500 text-dark-400 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-neon-green/30 animate-glow"
                >
                  Continue to Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EmailVerification;