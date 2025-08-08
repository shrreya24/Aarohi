import React, { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { paymentAPI } from '../services/api';
import toast from 'react-hot-toast';

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#1A1A40',
      fontFamily: 'system-ui, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#9A9AB2',
      },
    },
    invalid: {
      color: '#EF4444',
      iconColor: '#EF4444',
    },
  },
  hidePostalCode: true,
};

const PaymentForm = ({ amount, rideId, onSuccess, onCancel }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [error, setError] = useState(null);
  const [clientSecret, setClientSecret] = useState('');

  // Create payment intent when component mounts
  React.useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const response = await paymentAPI.createPaymentIntent(amount, rideId);
        setClientSecret(response.data.clientSecret);
      } catch (error) {
        setError('Failed to initialize payment');
        toast.error('Payment initialization failed');
      }
    };

    if (amount && rideId) {
      createPaymentIntent();
    }
  }, [amount, rideId]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    const card = elements.getElement(CardElement);

    if (!card) {
      setError('Card element not found');
      setProcessing(false);
      return;
    }

    // Confirm payment
    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: card,
        },
      }
    );

    if (stripeError) {
      setError(stripeError.message);
      toast.error(stripeError.message);
    } else if (paymentIntent.status === 'succeeded') {
      setSucceeded(true);
      toast.success('Payment successful!');
      
      // Confirm payment on backend
      try {
        await paymentAPI.confirmPayment(paymentIntent.id);
        onSuccess && onSuccess(paymentIntent);
      } catch (error) {
        console.error('Payment confirmation error:', error);
      }
    }

    setProcessing(false);
  };

  if (succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <CheckCircle className="h-16 w-16 text-emeraldGreen mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-emeraldGreen mb-2">Payment Successful!</h3>
        <p className="text-coolGray mb-6">Your ride has been booked and payment confirmed.</p>
        <Button
          onClick={() => onSuccess && onSuccess()}
          className="bg-emeraldGreen hover:bg-emeraldGreen/90 text-white"
        >
          Continue
        </Button>
      </motion.div>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-softWhite">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-indigoNight">
          <CreditCard className="h-5 w-5 text-electricPink" />
          <span>Payment Details</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Amount Display */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-coolGray">Total Amount:</span>
              <span className="text-2xl font-bold text-electricPink">
                ${(amount / 100).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Card Element */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-coolGray">
              Card Information
            </label>
            <div className="p-3 border border-gray-300 rounded-lg bg-white">
              <CardElement options={CARD_ELEMENT_OPTIONS} />
            </div>
          </div>

          {/* Security Notice */}
          <div className="flex items-center space-x-2 text-sm text-coolGray">
            <Lock className="h-4 w-4" />
            <span>Your payment information is secure and encrypted</span>
          </div>

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1"
              disabled={processing}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!stripe || processing || !clientSecret}
              className="flex-1 bg-electricPink hover:bg-vibrantTeal text-white"
            >
              {processing ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                `Pay $${(amount / 100).toFixed(2)}`
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default PaymentForm;
