'use client';

import { motion } from 'framer-motion';
import { Target, TrendingUp, Users, Award } from 'lucide-react';

export default function About() {
    const stats = [
        {
            icon: Target,
            value: '90%',
            label: 'Creators Experience Burnout',
            description: 'Current market inefficiency',
        },
        {
            icon: TrendingUp,
            value: '$202.56B',
            label: 'Market Size by 2025',
            description: 'Digital wellness & creator tools',
        },
        {
            icon: Users,
            value: '10,000+',
            label: 'Creators Served',
            description: 'And growing every day',
        },
        {
            icon: Award,
            value: '20%',
            label: 'Increased Retention',
            description: 'Through positivity reinforcement',
        },
    ];

    return (
        <section id="about" className="w-full py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/10 dark:to-blue-900/10">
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
                            Our Mission
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed text-center px-4">
                        Addressing the mental health crisis in the creator economy through AI-powered positivity reinforcement
                    </p>
                </motion.div>

                {/* Main Content */}
                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Left Column - Story */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full flex flex-col space-y-6"
                    >
                        <div className="w-full glass p-8 rounded-2xl flex-1 flex flex-col">
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white text-center">
                                The Problem
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4 text-center">
                                The creator economy faces a critical market inefficiency: <strong>90% of users experience burnout</strong> and <strong>70% report difficulty accessing mental health support</strong>.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
                                Current solutions lack targeted, low-friction tools to reinforce positive feedback, leading to missed opportunities for emotional resilience and a <strong>15% decrease in creator engagement and productivity</strong>.
                            </p>
                        </div>

                        <div className="w-full glass p-8 rounded-2xl flex-1 flex flex-col">
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white text-center">
                                Our Solution
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4 text-center">
                                HEALHUB is a dedicated positivity reinforcement platform that combines <strong>advanced AI sentiment analysis</strong> with a minimalist, user-friendly interface.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
                                We help creators measurably improve mental well-being metrics, potentially <strong>increasing user retention by 20%</strong> and <strong>reducing burnout-related churn by 12%</strong> within the first year.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Column - Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="w-full glass p-6 rounded-2xl hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center text-center"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mb-4">
                                    <stat.icon className="w-7 h-7 text-white" />
                                </div>
                                <div className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
                                    {stat.value}
                                </div>
                                <div className="text-sm font-semibold text-gray-900 dark:text-white mb-2 leading-tight text-center">
                                    {stat.label}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400 text-center">
                                    {stat.description}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="w-full flex items-center justify-center text-center"
                >
                    <div className="w-full glass p-10 rounded-2xl">
                        <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white text-center">
                            Join the Movement
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-lg text-center">
                            Be part of the solution to the creator economy's mental health crisis. Together, we can transform burnout into positivity.
                        </p>
                        <button className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                            Start Your Journey
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
