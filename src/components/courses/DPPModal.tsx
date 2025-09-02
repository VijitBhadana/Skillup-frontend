import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog } from '@headlessui/react';
import {
  XMarkIcon,
  CheckCircleIcon,
  QuestionMarkCircleIcon,
  ClockIcon,
  ArrowRightIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';

interface DPPModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  lessonTitle: string;
}

const DPPModal: React.FC<DPPModalProps> = ({ isOpen, onClose, onComplete, lessonTitle }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Mock DPP questions
  const questions = [
    {
      id: 1,
      type: 'mcq',
      question: 'What is the correct way to declare a variable in JavaScript?',
      options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'declare x = 5;'],
      correctAnswer: 'var x = 5;'
    },
    {
      id: 2,
      type: 'mcq',
      question: 'Which data type is NOT primitive in JavaScript?',
      options: ['String', 'Number', 'Object', 'Boolean'],
      correctAnswer: 'Object'
    },
    {
      id: 3,
      type: 'short-answer',
      question: 'What does "DOM" stand for?',
      correctAnswer: 'Document Object Model'
    },
    {
      id: 4,
      type: 'mcq',
      question: 'What will console.log(typeof null) output?',
      options: ['null', 'undefined', 'object', 'string'],
      correctAnswer: 'object'
    },
    {
      id: 5,
      type: 'short-answer',
      question: 'Name the three main ways to select DOM elements.',
      correctAnswer: 'getElementById, getElementsByClassName, querySelector'
    }
  ];

  const handleSubmit = () => {
    // Calculate score
    let correctAnswers = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctAnswers++;
      }
    });
    
    const calculatedScore = Math.round((correctAnswers / questions.length) * 100);
    setScore(calculatedScore);
    setSubmitted(true);

    if (calculatedScore >= 70) {
      setTimeout(() => {
        onComplete();
        onClose();
      }, 3000);
    }
  };

  const isAnswered = (questionIndex: number) => {
    return answers[questionIndex] !== undefined && answers[questionIndex] !== '';
  };

  const allAnswered = questions.every((_, index) => isAnswered(index));

  useEffect(() => {
    if (!isOpen) {
      setCurrentQuestion(0);
      setAnswers({});
      setSubmitted(false);
      setScore(0);
      setTimeLeft(600);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog
          as={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          open={isOpen}
          onClose={onClose}
          className="relative z-50"
        >
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" />
          
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel
              as={motion.div}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-4xl bg-dark-400/90 backdrop-blur-xl border border-primary-500/30 rounded-3xl shadow-2xl shadow-primary-500/20 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-500/20 to-neon-purple/20 border-b border-primary-500/30 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary-500/20 rounded-xl">
                      <QuestionMarkCircleIcon className="h-6 w-6 text-primary-500" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Daily Practice Problems</h2>
                      <p className="text-gray-400">{lessonTitle}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-gray-300">
                      <ClockIcon className="h-5 w-5 mr-2" />
                      <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                    </div>
                    <button
                      onClick={onClose}
                      className="p-2 text-gray-400 hover:text-primary-500 transition-colors duration-200"
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>

              {!submitted ? (
                <div className="p-8">
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Question {currentQuestion + 1} of {questions.length}</span>
                      <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary-500 to-neon-green h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-white mb-6">
                      {questions[currentQuestion].question}
                    </h3>

                    <div className="space-y-3">
                      {questions[currentQuestion].type === 'mcq' ? (
                        questions[currentQuestion].options?.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => setAnswers({ ...answers, [currentQuestion]: option })}
                            className={`w-full p-4 text-left rounded-xl border transition-all duration-200 ${
                              answers[currentQuestion] === option
                                ? 'border-primary-500 bg-primary-500/20 text-primary-500'
                                : 'border-gray-600 text-gray-300 hover:border-primary-500/50 hover:bg-primary-500/10'
                            }`}
                          >
                            <div className="flex items-center">
                              <div className={`w-4 h-4 rounded-full border-2 mr-4 ${
                                answers[currentQuestion] === option
                                  ? 'border-primary-500 bg-primary-500'
                                  : 'border-gray-600'
                              }`}></div>
                              {option}
                            </div>
                          </button>
                        ))
                      ) : (
                        <textarea
                          value={answers[currentQuestion] || ''}
                          onChange={(e) => setAnswers({ ...answers, [currentQuestion]: e.target.value })}
                          placeholder="Type your answer here..."
                          rows={4}
                          className="w-full px-4 py-3 bg-dark-300/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-300"
                        />
                      )}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                      disabled={currentQuestion === 0}
                      className="flex items-center px-6 py-3 bg-dark-300/50 border border-gray-600 text-gray-300 rounded-xl hover:border-primary-500/50 hover:text-primary-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ArrowLeftIcon className="h-5 w-5 mr-2" />
                      Previous
                    </button>

                    {currentQuestion === questions.length - 1 ? (
                      <button
                        onClick={handleSubmit}
                        disabled={!allAnswered}
                        className="px-8 py-3 bg-gradient-to-r from-neon-green to-primary-500 text-dark-400 rounded-xl font-semibold hover:shadow-lg hover:shadow-neon-green/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit DPP
                      </button>
                    ) : (
                      <button
                        onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                        disabled={!isAnswered(currentQuestion)}
                        className="flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                        <ArrowRightIcon className="h-5 w-5 ml-2" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Results */
                <div className="p-8 text-center">
                  <div className="mb-8">
                    {score >= 70 ? (
                      <CheckCircleIcon className="h-20 w-20 text-neon-green mx-auto mb-4 animate-glow" />
                    ) : (
                      <QuestionMarkCircleIcon className="h-20 w-20 text-neon-orange mx-auto mb-4" />
                    )}
                    
                    <h3 className="text-3xl font-bold text-white mb-4">
                      {score >= 70 ? 'Congratulations!' : 'Keep Practicing!'}
                    </h3>
                    
                    <p className="text-xl text-gray-300 mb-6">
                      Your Score: <span className={`font-bold ${score >= 70 ? 'text-neon-green' : 'text-neon-orange'}`}>
                        {score}%
                      </span>
                    </p>

                    <div className="bg-dark-300/50 rounded-xl p-6 mb-6">
                      <p className="text-gray-300">
                        {score >= 70
                          ? 'Great job! You can now proceed to the next lesson.'
                          : 'You need at least 70% to unlock the next lesson. Review the material and try again.'
                        }
                      </p>
                    </div>

                    <div className="flex justify-center space-x-4">
                      {score < 70 && (
                        <button
                          onClick={() => {
                            setSubmitted(false);
                            setCurrentQuestion(0);
                            setAnswers({});
                          }}
                          className="px-6 py-3 bg-gradient-to-r from-neon-orange/20 to-neon-pink/20 border border-neon-orange/50 text-neon-orange rounded-xl hover:from-neon-orange/30 hover:to-neon-pink/30 transition-all duration-300"
                        >
                          Retake DPP
                        </button>
                      )}
                      <button
                        onClick={onClose}
                        className="px-6 py-3 bg-gradient-to-r from-primary-500 to-neon-purple text-dark-400 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </Dialog.Panel>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};

export default DPPModal;