import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PlayIcon,
  PauseIcon,
  CheckCircleIcon,
  LockClosedIcon,
  BookOpenIcon,
  ClockIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';
import DPPModal from '../components/courses/DPPModal';

const CoursePlayer: React.FC = () => {
  const { courseId } = useParams();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDPP, setShowDPP] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  // Mock course data with curriculum
  const course = {
    title: 'Complete JavaScript Mastery',
    sections: [
      {
        title: 'JavaScript Fundamentals',
        lessons: [
          {
            id: '1',
            title: 'Introduction to JavaScript',
            duration: '15:30',
            videoUrl: 'https://example.com/video1.mp4',
            isCompleted: true
          },
          {
            id: '2',
            title: 'Variables and Data Types',
            duration: '20:45',
            videoUrl: 'https://example.com/video2.mp4',
            isCompleted: false
          }
        ]
      },
      {
        title: 'Advanced Concepts',
        lessons: [
          {
            id: '3',
            title: 'Async Programming',
            duration: '25:15',
            videoUrl: 'https://example.com/video3.mp4',
            isCompleted: false,
            isLocked: true
          }
        ]
      }
    ]
  };

  const currentLessonData = course.sections[currentSection]?.lessons[currentLesson];

  const handleLessonComplete = () => {
    if (currentLessonData) {
      setCompletedLessons(prev => new Set([...prev, currentLessonData.id]));
      setShowDPP(true);
    }
  };

  const handleDPPComplete = () => {
    setShowDPP(false);
    // Unlock next lesson logic
  };

  const isLessonLocked = (sectionIndex: number, lessonIndex: number) => {
    if (sectionIndex === 0 && lessonIndex === 0) return false;
    
    // Check if previous lesson DPP is completed
    const prevLesson = sectionIndex === 0 && lessonIndex > 0 
      ? course.sections[sectionIndex].lessons[lessonIndex - 1]
      : sectionIndex > 0 
        ? course.sections[sectionIndex - 1].lessons[course.sections[sectionIndex - 1].lessons.length - 1]
        : null;
    
    return prevLesson ? !completedLessons.has(prevLesson.id) : false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-400 via-dark-300 to-dark-400">
      <div className="flex">
        {/* Sidebar - Course Curriculum */}
        <div className="w-80 bg-dark-400/80 backdrop-blur-xl border-r border-primary-500/20 h-screen overflow-y-auto">
          <div className="p-6 border-b border-primary-500/20">
            <h2 className="text-xl font-bold text-white mb-2">{course.title}</h2>
            <div className="flex items-center text-sm text-gray-400">
              <ClockIcon className="h-4 w-4 mr-2" />
              <span>Progress: 25%</span>
            </div>
          </div>

          <div className="p-4">
            {course.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="mb-6">
                <h3 className="font-semibold text-white mb-3 px-2">{section.title}</h3>
                <div className="space-y-2">
                  {section.lessons.map((lesson, lessonIndex) => {
                    const isActive = currentSection === sectionIndex && currentLesson === lessonIndex;
                    const isCompleted = completedLessons.has(lesson.id);
                    const isLocked = isLessonLocked(sectionIndex, lessonIndex);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          if (!isLocked) {
                            setCurrentSection(sectionIndex);
                            setCurrentLesson(lessonIndex);
                          }
                        }}
                        disabled={isLocked}
                        className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 text-left ${
                          isActive
                            ? 'bg-primary-500/20 border border-primary-500/50 text-primary-500'
                            : isLocked
                              ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                              : 'bg-dark-300/50 text-gray-300 hover:bg-primary-500/10 hover:text-primary-500'
                        }`}
                      >
                        <div className="mr-3">
                          {isCompleted ? (
                            <CheckCircleIcon className="h-5 w-5 text-neon-green" />
                          ) : isLocked ? (
                            <LockClosedIcon className="h-5 w-5" />
                          ) : (
                            <PlayIcon className="h-5 w-5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{lesson.title}</p>
                          <p className="text-xs opacity-75">{lesson.duration}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content - Video Player */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="relative bg-black aspect-video">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-neon-purple/10 flex items-center justify-center">
              <div className="text-center">
                <BookOpenIcon className="h-24 w-24 text-primary-500 mx-auto mb-4 animate-glow" />
                <h3 className="text-2xl font-bold text-white mb-2">{currentLessonData?.title}</h3>
                <p className="text-gray-400 mb-6">Duration: {currentLessonData?.duration}</p>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-gradient-to-r from-primary-500 to-neon-purple p-6 rounded-full hover:shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 animate-glow"
                >
                  {isPlaying ? (
                    <PauseIcon className="h-12 w-12 text-dark-400" />
                  ) : (
                    <PlayIcon className="h-12 w-12 text-dark-400" />
                  )}
                </motion.button>
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="flex-1 p-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{currentLessonData?.title}</h1>
                  <p className="text-gray-400">
                    Section {currentSection + 1}, Lesson {currentLesson + 1}
                  </p>
                </div>
                
                <div className="flex space-x-4">
                  <button
                    onClick={handleLessonComplete}
                    className="px-6 py-3 bg-gradient-to-r from-neon-green to-primary-500 text-dark-400 rounded-xl font-semibold hover:shadow-lg hover:shadow-neon-green/30 transition-all duration-300"
                  >
                    <CheckCircleIcon className="h-5 w-5 inline mr-2" />
                    Mark as Complete
                  </button>
                  
                  <button
                    onClick={() => setShowDPP(true)}
                    className="px-6 py-3 bg-gradient-to-r from-primary-500/20 to-neon-purple/20 border border-primary-500/50 text-primary-500 rounded-xl font-semibold hover:from-primary-500/30 hover:to-neon-purple/30 transition-all duration-300"
                  >
                    <QuestionMarkCircleIcon className="h-5 w-5 inline mr-2" />
                    Take DPP
                  </button>
                </div>
              </div>

              {/* Lesson Description */}
              <div className="bg-dark-300/50 backdrop-blur-sm border border-primary-500/20 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-4">About This Lesson</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  In this lesson, you'll learn the fundamental concepts of JavaScript programming. 
                  We'll cover variables, data types, and basic syntax that forms the foundation 
                  of all JavaScript development.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-dark-400/50 rounded-xl">
                    <ClockIcon className="h-8 w-8 text-primary-500 mx-auto mb-2" />
                    <p className="text-white font-medium">Duration</p>
                    <p className="text-gray-400 text-sm">{currentLessonData?.duration}</p>
                  </div>
                  <div className="text-center p-4 bg-dark-400/50 rounded-xl">
                    <BookOpenIcon className="h-8 w-8 text-neon-purple mx-auto mb-2" />
                    <p className="text-white font-medium">Difficulty</p>
                    <p className="text-gray-400 text-sm">Beginner</p>
                  </div>
                  <div className="text-center p-4 bg-dark-400/50 rounded-xl">
                    <QuestionMarkCircleIcon className="h-8 w-8 text-neon-green mx-auto mb-2" />
                    <p className="text-white font-medium">DPP Questions</p>
                    <p className="text-gray-400 text-sm">10 Questions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DPP Modal */}
      <DPPModal
        isOpen={showDPP}
        onClose={() => setShowDPP(false)}
        onComplete={handleDPPComplete}
        lessonTitle={currentLessonData?.title || ''}
      />
    </div>
  );
};

export default CoursePlayer;