const express = require('express');
const paymentController = require('../controllers/paymentController');

const router = express.Router();

router.post('/purchase', paymentController.createPaymentIntent);
router.get('/history', paymentController.getPurchaseHistory);
router.post('/webhook', express.raw({ type: 'application/json' }), paymentController.stripeWebhook);

module.exports = router;