const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });
};

// Send welcome email with verification
const sendWelcomeEmail = async (email, name, verificationToken) => {
  try {
    const transporter = createTransporter();
    
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;
    
    const mailOptions = {
      from: `"SkillUp Team" <${process.env.SMTP_USER}>`,
      to: email,
      subject: '🎉 Welcome to SkillUp - Verify Your Email',
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%); color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #00F5FF30;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #00F5FF20 0%, #9D4EDD20 100%); padding: 40px 30px; text-align: center; border-bottom: 1px solid #00F5FF30;">
            <h1 style="margin: 0; font-size: 32px; font-weight: bold; background: linear-gradient(135deg, #00F5FF 0%, #9D4EDD 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
              Welcome to SkillUp! 🚀
            </h1>
            <p style="margin: 10px 0 0; color: #CCCCCC; font-size: 16px;">Your AI-powered learning journey starts here</p>
          </div>
          
          <!-- Content -->
          <div style="padding: 40px 30px;">
            <h2 style="color: #ffffff; font-size: 24px; margin-bottom: 20px;">Hi ${name}! 👋</h2>
            
            <p style="color: #CCCCCC; line-height: 1.6; margin-bottom: 25px;">
              Thank you for joining SkillUp! We're excited to have you as part of our learning community. 
              Our AI-powered platform will help you achieve your learning goals faster and more effectively.
            </p>
            
            <div style="background: #00F5FF10; border: 1px solid #00F5FF30; border-radius: 15px; padding: 25px; margin: 25px 0;">
              <h3 style="color: #00F5FF; margin-top: 0; margin-bottom: 15px;">🎯 What's Next?</h3>
              <ul style="color: #CCCCCC; line-height: 1.8; margin: 0; padding-left: 20px;">
                <li>Verify your email address (required)</li>
                <li>Complete your profile setup</li>
                <li>Browse our AI-curated course library</li>
                <li>Get personalized recommendations</li>
                <li>Start your first course and unlock achievements</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" 
                 style="display: inline-block; background: linear-gradient(135deg, #00F5FF 0%, #9D4EDD 100%); color: #0A0A0A; padding: 15px 30px; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 16px; box-shadow: 0 10px 30px #00F5FF30;">
                Verify Email Address ✅
              </a>
            </div>
            
            <p style="color: #999999; font-size: 14px; text-align: center; margin-top: 30px;">
              This verification link will expire in 24 hours.<br>
              If you didn't create this account, please ignore this email.
            </p>
          </div>
          
          <!-- Footer -->
          <div style="background: #1A1A1A; padding: 20px 30px; text-align: center; border-top: 1px solid #00F5FF30;">
            <p style="margin: 0; color: #999999; font-size: 14px;">
              © 2024 SkillUp. All rights reserved.<br>
              <span style="color: #00F5FF;">Empowering learners with AI technology</span>
            </p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Welcome email sent to ${email}`);

  } catch (error) {
    console.error('❌ Failed to send welcome email:', error);
    throw error;
  }
};

// Send course completion congratulations
const sendCourseCompletionEmail = async (email, name, courseTitle, certificateUrl) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"SkillUp Team" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `🎉 Congratulations! You completed ${courseTitle}`,
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%); color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #39FF1430;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #39FF1420 0%, #00F5FF20 100%); padding: 40px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 32px; font-weight: bold; color: #39FF14;">
              🎉 Course Completed! 🎉
            </h1>
            <p style="margin: 10px 0 0; color: #CCCCCC; font-size: 16px;">Amazing work, ${name}!</p>
          </div>
          
          <!-- Content -->
          <div style="padding: 40px 30px; text-align: center;">
            <h2 style="color: #ffffff; font-size: 24px; margin-bottom: 20px;">${courseTitle}</h2>
            
            <p style="color: #CCCCCC; line-height: 1.6; margin-bottom: 30px;">
              Congratulations on completing your course! You've demonstrated dedication and commitment to your learning journey. 
              Your certificate is ready for download.
            </p>
            
            <a href="${certificateUrl}" 
               style="display: inline-block; background: linear-gradient(135deg, #39FF14 0%, #00F5FF 100%); color: #0A0A0A; padding: 15px 30px; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 16px; margin-bottom: 30px;">
              Download Certificate 🏆
            </a>
            
            <div style="background: #00F5FF10; border: 1px solid #00F5FF30; border-radius: 15px; padding: 25px; margin: 25px 0;">
              <h3 style="color: #00F5FF; margin-top: 0;">🚀 Keep Learning!</h3>
              <p style="color: #CCCCCC; margin-bottom: 0;">
                Ready for your next challenge? Check out our AI-recommended courses based on your interests and progress.
              </p>
            </div>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Course completion email sent to ${email}`);

  } catch (error) {
    console.error('❌ Failed to send course completion email:', error);
    throw error;
  }
};

module.exports = {
  sendWelcomeEmail,
  sendCourseCompletionEmail
};