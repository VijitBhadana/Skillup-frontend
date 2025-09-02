const axios = require('axios');

// Send message to AI chatbot
const sendMessage = async (req, res) => {
  try {
    const { message, context } = req.body;
    const userId = req.user.id;

    // Prepare context for AI
    const aiContext = {
      userId,
      userMessage: message,
      courseContext: context?.courseId ? await getCourseContext(context.courseId) : null,
      userProgress: context?.userProgress || null
    };

    // In a real implementation, this would call OpenAI API
    // For demo purposes, we'll return a mock response
    const aiResponse = generateMockAIResponse(message, aiContext);

    res.status(200).json({
      success: true,
      data: {
        message: aiResponse,
        timestamp: new Date(),
        context: aiContext
      }
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process chat message'
    });
  }
};

// Get chat history
const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // In a real app, you'd store chat history in the database
    // For demo purposes, return empty array
    res.status(200).json({
      success: true,
      data: []
    });

  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve chat history'
    });
  }
};

// Summarize lesson content
const summarizeLesson = async (req, res) => {
  try {
    const { lessonId } = req.body;
    
    // Mock lesson summary
    const summary = {
      keyPoints: [
        'JavaScript is a dynamic programming language',
        'Variables can be declared with var, let, or const',
        'Data types include string, number, boolean, object, and undefined'
      ],
      timeToReview: '5 minutes',
      nextSteps: 'Practice with the coding exercises in the next lesson'
    };

    res.status(200).json({
      success: true,
      data: summary
    });

  } catch (error) {
    console.error('Summarize lesson error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to summarize lesson'
    });
  }
};

// Get course context for AI
const getCourseContext = async (courseId) => {
  try {
    const Course = require('../models/Course');
    const course = await Course.findById(courseId).select('title description level category');
    return course;
  } catch (error) {
    console.error('Get course context error:', error);
    return null;
  }
};

// Generate mock AI response
const generateMockAIResponse = (message, context) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('recommend') || lowerMessage.includes('suggestion')) {
    return "Based on your learning history and interests, I recommend starting with our JavaScript Fundamentals course. It's perfect for building a strong foundation in programming. Would you like me to show you the course details?";
  }
  
  if (lowerMessage.includes('javascript') || lowerMessage.includes('js')) {
    return "JavaScript is a versatile programming language! It's used for web development, mobile apps, and even server-side programming. What specific aspect of JavaScript would you like to learn about? I can explain concepts, provide examples, or recommend learning paths.";
  }
  
  if (lowerMessage.includes('progress') || lowerMessage.includes('streak')) {
    return "Great question about your progress! I can see you're making good advancement in your learning journey. To maintain your streak, try to spend at least 30 minutes learning each day. Would you like some tips on effective study habits?";
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('doubt')) {
    return "I'm here to help! I can assist you with course recommendations, explain programming concepts, help with assignments, track your progress, and answer any questions about the learning materials. What specific topic would you like help with?";
  }
  
  return "That's an interesting question! I'm your AI learning assistant, and I can help you with course recommendations, explain concepts, track your progress, and answer any learning-related questions. Could you be more specific about what you'd like to know?";
};

module.exports = {
  sendMessage,
  getChatHistory,
  summarizeLesson
};