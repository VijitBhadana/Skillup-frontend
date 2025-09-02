# SkillUp Backend API

## Overview
This is the backend API for the SkillUp AI-powered learning platform. Built with Node.js, Express, and MongoDB.

## Features
- 🔐 JWT-based authentication with refresh tokens
- 📧 Email verification and welcome emails
- 💳 Stripe payment integration
- 📊 Learning progress tracking
- 🤖 AI chatbot integration
- 👨‍💼 Admin panel APIs
- 🎯 DPP (Daily Practice Problems) system

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Stripe account for payments
- Gmail account for email service

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your actual values
   ```

3. Start MongoDB (if running locally):
   ```bash
   mongod
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/verify-email` - Verify email address
- `POST /api/auth/refresh` - Refresh JWT token

### Courses
- `GET /api/courses` - Get all courses (with filters)
- `GET /api/courses/:id` - Get single course
- `PATCH /api/courses/:courseId/progress` - Update learning progress
- `POST /api/courses/:courseId/lessons/:lessonId/dpp` - Submit DPP answers

### Payments
- `POST /api/payments/purchase` - Purchase course
- `GET /api/payments/history` - Get purchase history
- `POST /api/payments/webhook` - Stripe webhook

### Chat
- `POST /api/chat/message` - Send message to AI
- `GET /api/chat/history` - Get chat history
- `POST /api/chat/summarize` - Summarize lesson

### Users
- `GET /api/users/stats` - Get user learning statistics
- `GET /api/users/recent-courses` - Get recently accessed courses

### Admin
- `GET /api/admin/stats` - Get platform statistics
- `GET /api/admin/users` - Get all users (admin only)

## Database Models

### User Model
- Personal information (name, email, password)
- Learning statistics (courses completed, study hours, streak)
- Course enrollments and progress
- Purchase history
- Preferences and settings

### Course Model
- Course details (title, description, price)
- Instructor information
- Course structure (sections and lessons)
- DPP questions for each lesson
- Analytics (enrollment count, ratings)

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Rate limiting
- Input validation
- CORS protection
- Helmet security headers

## Email Templates
- Welcome email with verification link
- Course completion congratulations
- Password reset emails
- Learning streak notifications

## Payment Integration
- Stripe payment processing
- Secure webhook handling
- Purchase history tracking
- Automatic course enrollment

## Development
- Use `npm run dev` for development with nodemon
- Use `npm test` to run tests
- Use `npm start` for production

## Environment Variables
See `.env.example` for all required environment variables.

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License
MIT License - see LICENSE file for details