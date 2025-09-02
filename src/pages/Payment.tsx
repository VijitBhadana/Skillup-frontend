import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CreditCardIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  BookOpenIcon,
  TrophyIcon   // 👈 missing import added
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Payment: React.FC = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });

  // Mock course data
  const course = {
    id: 1,
    title: 'Complete JavaScript Mastery',
    price: 99,
    originalPrice: 149,
    thumbnail: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=400'
  };

  const handlePayment = async () => {
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      toast.success('Payment successful! Course unlocked.');
      navigate(`/learn/${courseId}`);
      setLoading(false);
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Payment Form */}
        <div className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-primary-500/20 rounded-xl mr-4">
              <CreditCardIcon className="h-6 w-6 text-primary-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Payment Details</h2>
              <p className="text-gray-400">Secure checkout with 256-bit encryption</p>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handlePayment(); }} className="space-y-6">
            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 border rounded-xl transition-all duration-200 ${
                    paymentMethod === 'card'
                      ? 'border-primary-500 bg-primary-500/10 text-primary-500'
                      : 'border-gray-600 text-gray-400 hover:border-primary-500/50'
                  }`}
                >
                  <CreditCardIcon className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Credit Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-4 border rounded-xl transition-all duration-200 ${
                    paymentMethod === 'paypal'
                      ? 'border-primary-500 bg-primary-500/10 text-primary-500'
                      : 'border-gray-600 text-gray-400 hover:border-primary-500/50'
                  }`}
                >
                  <div className="w-6 h-6 mx-auto mb-2 bg-blue-600 rounded"></div>
                  <span className="text-sm font-medium">PayPal</span>
                </button>
              </div>
            </div>

            {/* Card Details */}
            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Card Number</label>
                  <input
                    type="text"
                    value={cardData.cardNumber}
                    onChange={(e) => setCardData({...cardData, cardNumber: formatCardNumber(e.target.value)})}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-3 bg-dark-400/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      value={cardData.expiryDate}
                      onChange={(e) => setCardData({...cardData, expiryDate: formatExpiryDate(e.target.value)})}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 bg-dark-400/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">CVV</label>
                    <input
                      type="text"
                      value={cardData.cvv}
                      onChange={(e) => setCardData({...cardData, cvv: e.target.value.replace(/\D/g, '')})}
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 bg-dark-400/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardData.cardHolder}
                    onChange={(e) => setCardData({...cardData, cardHolder: e.target.value})}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-dark-400/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>
            )}

            {/* Security Notice */}
            <div className="flex items-center space-x-3 p-4 bg-neon-green/10 border border-neon-green/30 rounded-xl">
              <ShieldCheckIcon className="h-5 w-5 text-neon-green" />
              <span className="text-sm text-gray-300">Your payment information is encrypted and secure</span>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-neon-green to-primary-500 text-dark-400 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-neon-green/30 disabled:opacity-50 disabled:cursor-not-allowed animate-glow"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-dark-400/30 border-t-dark-400 rounded-full animate-spin mr-2"></div>
                  Processing Payment...
                </div>
              ) : (
                <>
                  <LockClosedIcon className="h-5 w-5 inline mr-2" />
                  Complete Purchase - ${course.price}
                </>
              )}
            </motion.button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8 h-fit">
          <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-dark-400/50 rounded-xl">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium text-white">{course.title}</h4>
                <p className="text-sm text-gray-400">Lifetime access</p>
              </div>
            </div>

            <div className="border-t border-gray-600 pt-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Course Price</span>
                <span className="text-white">${course.originalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neon-green">Discount</span>
                <span className="text-neon-green">-${course.originalPrice - course.price}</span>
              </div>
              <div className="border-t border-gray-600 pt-3 flex justify-between">
                <span className="text-lg font-semibold text-white">Total</span>
                <span className="text-2xl font-bold text-primary-500">${course.price}</span>
              </div>
            </div>

            {/* Guarantees */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center text-sm text-gray-300">
                <CheckCircleIcon className="h-4 w-4 text-neon-green mr-2" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <TrophyIcon className="h-4 w-4 text-neon-green mr-2" />
                <span>Certificate of completion</span>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <BookOpenIcon className="h-4 w-4 text-neon-green mr-2" />
                <span>Lifetime access to content</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Payment;
