'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
    const plans = [
        {
            name: 'Starter',
            price: '$7.99',
            description: 'Perfect for individual creators just starting out',
            features: [
                'Basic sentiment analysis',
                'Up to 100 feedback items',
                'Weekly insights',
                'Email support',
                'Mobile app access',
            ],
            popular: false,
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            name: 'Professional',
            price: '$14.99',
            description: 'For serious creators who want advanced features',
            features: [
                'Advanced AI sentiment analysis',
                'Unlimited feedback items',
                'Daily insights & reports',
                'Priority support',
                'API access',
                'Custom integrations',
                'Team collaboration (up to 5)',
                'Advanced analytics',
            ],
            popular: true,
            gradient: 'from-pink-500 to-purple-600',
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            description: 'Tailored solutions for teams and organizations',
            features: [
                'Everything in Professional',
                'Unlimited team members',
                'Dedicated account manager',
                'Custom AI training',
                'White-label options',
                'SLA guarantee',
                'On-premise deployment',
            ],
            popular: false,
            gradient: 'from-purple-500 to-indigo-600',
        },
    ];

    return (
        <section id="pricing" className="w-full py-24 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="w-full flex flex-col items-center justify-center text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center">
                        <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                            Simple, Transparent Pricing
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed text-center px-4">
                        Choose the perfect plan for your mental wellness journey
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className={`w-full relative flex flex-col ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
                        >
                            {/* Popular Badge */}
                            {plan.popular && (
                                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                                    <div className={`flex items-center justify-center space-x-1 px-5 py-2 rounded-full bg-gradient-to-r ${plan.gradient} text-white text-sm font-bold shadow-lg`}>
                                        <Sparkles className="w-4 h-4" />
                                        <span>Most Popular</span>
                                    </div>
                                </div>
                            )}

                            <div className={`w-full glass p-8 rounded-2xl h-full hover:shadow-2xl transition-all duration-300 flex flex-col ${plan.popular ? 'border-2 border-pink-500' : ''}`}>
                                {/* Plan Name */}
                                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white text-center">
                                    {plan.name}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[3rem] text-center leading-relaxed">
                                    {plan.description}
                                </p>

                                {/* Price */}
                                <div className="w-full mb-8 flex flex-col items-center justify-center">
                                    <div className="flex items-baseline justify-center">
                                        <span className={`text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                                            {plan.price}
                                        </span>
                                        {plan.price !== 'Custom' && (
                                            <span className="text-gray-600 dark:text-gray-400 ml-2 text-lg">/month</span>
                                        )}
                                    </div>
                                </div>

                                {/* Features */}
                                <ul className="w-full space-y-4 mb-8 flex-grow">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start">
                                            <Check className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`} />
                                            <span className="text-gray-700 dark:text-gray-300 leading-relaxed text-left">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <button
                                    className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${plan.popular
                                        ? `bg-gradient-to-r ${plan.gradient} text-white hover:shadow-xl hover:scale-105`
                                        : 'glass hover:shadow-lg hover:scale-105'
                                        }`}
                                >
                                    {plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="w-full flex items-center justify-center text-center mt-12 text-gray-600 dark:text-gray-400 text-lg"
                >
                    All plans include a 14-day free trial. No credit card required.
                </motion.p>
            </div>
        </section>
    );
}
