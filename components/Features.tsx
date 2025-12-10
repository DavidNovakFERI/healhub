'use client';

import { motion } from 'framer-motion';
import { Brain, Heart, LineChart, Zap, Users, Lock } from 'lucide-react';

export default function Features() {
    const features = [
        {
            icon: Brain,
            title: 'AI Sentiment Analysis',
            description: 'Advanced AI analyzes your content and feedback to identify patterns and emotional trends.',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: Heart,
            title: 'Positivity Repository',
            description: 'Store and revisit positive feedback whenever you need a boost of motivation.',
            gradient: 'from-pink-500 to-rose-500',
        },
        {
            icon: LineChart,
            title: 'Progress Tracking',
            description: 'Visualize your mental wellness journey with intuitive charts and insights.',
            gradient: 'from-purple-500 to-indigo-500',
        },
        {
            icon: Zap,
            title: 'Instant Insights',
            description: 'Get real-time analysis and actionable recommendations to improve your well-being.',
            gradient: 'from-yellow-500 to-orange-500',
        },
        {
            icon: Users,
            title: 'Community Support',
            description: 'Connect with fellow creators facing similar challenges in a safe space.',
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            icon: Lock,
            title: 'Privacy First',
            description: 'Your data is encrypted and secure. We never share your personal information.',
            gradient: 'from-gray-700 to-gray-900',
        },
    ];

    return (
        <section id="features" className="w-full py-24 bg-white dark:bg-gray-900">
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
                            Powerful Features
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed text-center px-4">
                        Everything you need to maintain mental wellness and thrive as a creator
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="w-full flex flex-col"
                        >
                            <div className="w-full glass p-8 rounded-2xl h-full hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center">
                                {/* Icon */}
                                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="w-8 h-8 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white text-center">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed flex-grow text-center">
                                    {feature.description}
                                </p>

                                {/* Hover Effect Border */}
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity -z-10`} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="w-full flex items-center justify-center text-center mt-16"
                >
                    <button className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                        Explore All Features
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
