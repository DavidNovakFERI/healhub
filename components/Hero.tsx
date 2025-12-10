'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, TrendingUp, Shield } from 'lucide-react';

export default function Hero() {
    const features = [
        { icon: Heart, text: 'Mental Wellness' },
        { icon: Sparkles, text: 'AI-Powered' },
        { icon: TrendingUp, text: 'Track Progress' },
        { icon: Shield, text: 'Privacy First' },
    ];

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-16">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20" />

            {/* Floating Orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" />
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '1s' }} />
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />

            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20">
                <div className="w-full flex flex-col items-center justify-center text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full glass mb-8"
                    >
                        <Sparkles className="w-5 h-5 text-yellow-500" />
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Trusted by 10,000+ Creators
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-center"
                    >
                        <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                            Transform Burnout
                        </span>
                        <br />
                        <span className="text-gray-900 dark:text-white">
                            Into Positivity
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="w-full text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed text-center px-4"
                    >
                        The first mental health platform designed specifically for creators.
                        Harness AI sentiment analysis to reinforce positivity and combat burnout.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <button className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[200px]">
                            Start Free Trial
                        </button>
                        <button className="px-10 py-4 rounded-full glass font-bold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[200px]">
                            Watch Demo
                        </button>
                    </motion.div>

                    {/* Feature Pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="w-full flex flex-wrap items-center justify-center gap-3"
                    >
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-center space-x-2 px-5 py-3 rounded-full glass hover:shadow-lg transition-shadow"
                            >
                                <feature.icon className="w-5 h-5 text-pink-500" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    {feature.text}
                                </span>
                            </div>
                        ))}
                    </motion.div>

                    {/* Stats Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="w-full mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                        {[
                            { value: '90%', label: 'Reduced Burnout' },
                            { value: '20%', label: 'Increased Retention' },
                            { value: '$1.8M', label: 'ARR Potential' },
                        ].map((stat, index) => (
                            <div key={index} className="w-full flex flex-col items-center justify-center text-center glass p-8 rounded-2xl hover:shadow-xl transition-shadow">
                                <div className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
                                    {stat.value}
                                </div>
                                <div className="text-gray-600 dark:text-gray-400 font-medium text-lg">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
