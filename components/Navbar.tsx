'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: '#features', label: 'Features' },
        { href: '#pricing', label: 'Pricing' },
        { href: '#about', label: 'About' },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-50 glass w-full border-b border-white/20"
        >
            <div className="w-full px-6 sm:px-8 lg:px-12">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                            <div className="relative bg-white dark:bg-gray-900 rounded-full p-2">
                                <Heart className="w-7 h-7 text-pink-500 fill-pink-500 group-hover:scale-110 transition-transform duration-300" />
                                <Sparkles className="w-3.5 h-3.5 text-yellow-400 absolute -top-0.5 -right-0.5 animate-pulse" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent tracking-tight">
                                HEALHUB
                            </span>
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium tracking-wider uppercase">
                                Mental Wellness
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-12">
                        {navLinks.map((link, index) => (
                            <motion.div
                                key={link.href}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Link
                                    href={link.href}
                                    className="relative px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 font-semibold transition-all duration-300 group rounded-lg hover:bg-pink-50/50 dark:hover:bg-pink-900/10"
                                >
                                    <span className="relative z-10">{link.label}</span>
                                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-600 group-hover:w-3/4 transition-all duration-300 rounded-full" />
                                </Link>
                            </motion.div>
                        ))}

                        <div className="w-px h-8 bg-gradient-to-b from-transparent via-gray-300 to-transparent" />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <Link
                                href="#get-started"
                                className="relative px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300"
                            >
                                <span className="relative z-10 flex items-center space-x-2">
                                    <span>Get Started</span>
                                    <Sparkles className="w-4 h-4" />
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2.5 rounded-xl hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-all duration-300 group"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? (
                            <X className="w-6 h-6 text-pink-500 group-hover:rotate-90 transition-transform duration-300" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-pink-500 transition-colors duration-300" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="md:hidden glass border-t border-white/20"
                >
                    <div className="px-6 py-6 space-y-2">
                        {navLinks.map((link, index) => (
                            <motion.div
                                key={link.href}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                                <Link
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-5 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 dark:hover:from-pink-900/20 dark:hover:to-purple-900/20 hover:text-pink-500 font-semibold transition-all duration-300 border border-transparent hover:border-pink-200 dark:hover:border-pink-800"
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.3 }}
                        >
                            <Link
                                href="#get-started"
                                onClick={() => setIsOpen(false)}
                                className="block px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                <span className="flex items-center justify-center space-x-2">
                                    <span>Get Started</span>
                                    <Sparkles className="w-4 h-4" />
                                </span>
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
}
