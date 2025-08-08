import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, Rocket, CreditCard } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const SubscriptionPage = () => {
  const { user, subscription, isConnected } = useApp();
  const { createSession } = usePaymentContext();
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      description: 'Perfect for getting started',
      features: [
        '10 NFT lookups per month',
        'Basic verification status',
        'Email alerts',
        'Community support',
      ],
      limitations: [
        'Limited API access',
        'No real-time alerts',
        'Basic analytics only',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$9.99',
      period: 'month',
      icon: Crown,
      description: 'For serious collectors',
      features: [
        '1,000 NFT lookups per month',
        'Real-time verification',
        'Telegram & email alerts',
        'Advanced filters',
        'Price movement tracking',
        'Priority support',
      ],
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$49.99',
      period: 'month',
      icon: Rocket,
      description: 'For professionals & teams',
      features: [
        'Unlimited NFT lookups',
        'Instant verification',
        'Custom alert channels',
        'API access',
        'Bulk operations',
        'White-label options',
        'Dedicated support',
      ],
    },
  ];

  const handleSubscribe = async (planId) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    const plan = plans.find(p => p.id === planId);
    if (!plan || plan.id === 'free') return;

    setIsProcessing(true);
    try {
      await createSession(plan.price);
      setPaymentSuccess(true);
      setTimeout(() => setPaymentSuccess(false), 3000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getCurrentPlan = () => {
    return subscription?.tier || 'free';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">
          Choose Your <span className="text-gradient">Scout Plan</span>
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Unlock powerful NFT discovery and verification tools. Start with a 14-day free trial.
        </p>
      </div>

      {/* Current Subscription Status */}
      {isConnected && subscription && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-primary/10 border-primary/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg">Current Plan</h3>
              <p className="text-text-secondary">
                You're currently on the <span className="text-primary font-medium">{subscription.tier}</span> plan
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-text-secondary">Next billing</p>
              <p className="font-medium">
                {new Date(subscription.nextBillingDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Payment Success */}
      {paymentSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card bg-green-500/10 border-green-500/20 text-center"
        >
          <div className="space-y-4">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-green-400">Payment Successful!</h3>
            <p className="text-text-secondary">
              Your subscription has been activated. Welcome to BaseNFT Scout Pro!
            </p>
          </div>
        </motion.div>
      )}

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          const isCurrentPlan = getCurrentPlan() === plan.id;
          const isPopular = plan.popular;
          
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative card ${
                isPopular 
                  ? 'border-primary bg-primary/5' 
                  : isCurrentPlan 
                    ? 'border-accent bg-accent/5'
                    : ''
              } ${isPopular ? 'scale-105' : ''}`}
            >
              {isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              
              {isCurrentPlan && (
                <div className="absolute -top-4 right-4">
                  <div className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                    Current
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div className="text-center space-y-4">
                  <div className={`w-16 h-16 mx-auto rounded-lg flex items-center justify-center ${
                    isPopular ? 'bg-primary' : 'bg-surface'
                  }`}>
                    <Icon className={`w-8 h-8 ${isPopular ? 'text-white' : 'text-primary'}`} />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold">{plan.name}</h3>
                    <p className="text-text-secondary">{plan.description}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-4xl font-bold">
                      {plan.price}
                      {plan.period !== 'forever' && (
                        <span className="text-lg text-text-secondary">/{plan.period}</span>
                      )}
                    </div>
                    {plan.id !== 'free' && (
                      <p className="text-sm text-text-secondary">14-day free trial</p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations?.map((limitation, i) => (
                    <div key={i} className="flex items-center space-x-3 opacity-60">
                      <div className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm">{limitation}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isProcessing || isCurrentPlan || plan.id === 'free'}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    isCurrentPlan
                      ? 'bg-accent/20 text-accent cursor-not-allowed'
                      : plan.id === 'free'
                        ? 'bg-surface text-text-secondary cursor-not-allowed'
                        : isPopular
                          ? 'bg-primary hover:bg-primary/90 text-white hover:shadow-glow'
                          : 'bg-surface hover:bg-surface/80 text-text border border-border'
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : isCurrentPlan ? (
                    'Current Plan'
                  ) : plan.id === 'free' ? (
                    'Free Forever'
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <CreditCard className="w-4 h-4" />
                      <span>Start Free Trial</span>
                    </div>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-center">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              question: 'How does the free trial work?',
              answer: 'Get full access to Pro or Enterprise features for 14 days. No credit card required until trial ends.',
            },
            {
              question: 'Can I change plans anytime?',
              answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
            },
            {
              question: 'What happens if I exceed my limits?',
              answer: 'We\'ll notify you when approaching limits. You can upgrade anytime or wait for next billing cycle.',
            },
            {
              question: 'Do you offer refunds?',
              answer: 'Yes, we offer full refunds within 30 days of purchase, no questions asked.',
            },
          ].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="card"
            >
              <h4 className="font-semibold mb-2">{faq.question}</h4>
              <p className="text-text-secondary text-sm">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};