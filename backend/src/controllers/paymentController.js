const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../models/User');
const Course = require('../models/Course');

// Create payment intent for course purchase
const createPaymentIntent = async (req, res) => {
  try {
    const { courseId, paymentMethodId } = req.body;
    const userId = req.user.id;

    // Get course details
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if user already purchased this course
    const user = await User.findById(userId);
    const alreadyPurchased = user.enrolledCourses.some(
      enrollment => enrollment.courseId.toString() === courseId
    );

    if (alreadyPurchased) {
      return res.status(400).json({
        success: false,
        message: 'You have already purchased this course'
      });
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(course.price * 100), // Convert to cents
      currency: 'usd',
      payment_method: paymentMethodId,
      confirmation_method: 'manual',
      confirm: true,
      metadata: {
        courseId: courseId,
        userId: userId,
        courseName: course.title
      }
    });

    if (paymentIntent.status === 'succeeded') {
      // Enroll user in course
      user.enrolledCourses.push({
        courseId: courseId,
        enrollmentDate: new Date(),
        progress: 0
      });

      // Add to purchase history
      user.purchases.push({
        courseId: courseId,
        amount: course.price,
        paymentMethod: 'stripe',
        stripePaymentId: paymentIntent.id,
        status: 'completed'
      });

      await user.save();

      // Update course enrollment count
      await course.updateEnrollmentCount();

      res.status(200).json({
        success: true,
        message: 'Payment successful! Course unlocked.',
        data: {
          paymentIntent: paymentIntent,
          courseEnrolled: true
        }
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment failed',
        data: {
          paymentIntent: paymentIntent
        }
      });
    }

  } catch (error) {
    console.error('Payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Payment processing failed',
      error: error.message
    });
  }
};

// Get user's purchase history
const getPurchaseHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const user = await User.findById(userId)
      .populate('purchases.courseId', 'title thumbnail price')
      .select('purchases');

    res.status(200).json({
      success: true,
      data: user.purchases
    });

  } catch (error) {
    console.error('Get purchase history error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Webhook to handle Stripe events
const stripeWebhook = async (req, res) => {
  try {
    const sig = req.headers['stripe-signature'];
    const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        console.log('✅ Payment succeeded:', paymentIntent.id);
        break;
      
      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object;
        console.log('❌ Payment failed:', failedPayment.id);
        break;
      
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.status(200).json({ received: true });

  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({
      success: false,
      message: 'Webhook error'
    });
  }
};

module.exports = {
  createPaymentIntent,
  getPurchaseHistory,
  stripeWebhook
};