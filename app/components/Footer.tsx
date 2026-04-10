"use client";

import { Mail, Phone, MapPin, Github, Linkedin, Twitter, CheckCircle, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const socialLinks = [
        { icon: Github, href: "#", label: "GitHub" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Twitter, href: "#", label: "Twitter" },
    ];

    const footerLinks = [
        { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Security", href: "#" }] },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <footer className="relative overflow-hidden bg-linear-to-b from-gray-900 via-gray-950 to-black text-white">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ y: [0, -30, 0], opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-10"
                />
                <motion.div
                    animate={{ y: [0, 30, 0], opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-10"
                />
            </div>

            <div className="relative z-10">
                {/* Main Footer Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">

                    {/* Brand Section - Ultra Unique */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="mb-16 sm:mb-20 lg:mb-24"
                    >
                        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
                            {/* Large Logo Container */}
                            <motion.div
                                whileHover={{ scale: 1.08, rotate: 5 }}
                                transition={{ duration: 0.4 }}
                                className="mb-6 sm:mb-8"
                            >
                                <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48">
                                    {/* Animated Background Glow */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 bg-linear-to-r from-purple-600 via-blue-600 to-purple-600 rounded-2xl blur-2xl opacity-30"
                                    />

                                    {/* Logo Background */}
                                    <div className="absolute inset-0 bg-linear-to-br from-purple-600 via-blue-600 to-purple-700 rounded-2xl p-1 overflow-hidden">
                                        <div className="bg-gray-950 rounded-2xl w-full h-full flex items-center justify-center">
                                            <Image
                                                src="/logo.png"
                                                alt="Horizon Global Solutions"
                                                width={200}
                                                height={200}
                                                className="object-contain w-4/5 h-4/5 drop-shadow-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Brand Text */}
                            <motion.div variants={itemVariants} className="space-y-3">

                                <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-lg mx-auto leading-relaxed">
                                    Enterprise-grade inventory management and operations platform trusted by leading businesses worldwide.
                                </p>
                            </motion.div>
                        </div>

                        {/* Trust Badges */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto mt-8 sm:mt-12"
                        >
                            {[
                                { icon: CheckCircle, text: "Enterprise Ready" },
                                { icon: Zap, text: "Lightning Fast" },
                                { icon: CheckCircle, text: "24/7 Support" },
                            ].map((badge, idx) => {
                                const Icon = badge.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all"
                                    >
                                        <Icon size={20} className="text-purple-400" />
                                        <span className="text-xs sm:text-sm font-medium text-gray-300 text-center">{badge.text}</span>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </motion.div>


                    {/* Bottom Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-3"
                    >
                        {/* Copyright */}
                        <motion.p
                            whileHover={{ x: 5 }}
                            className="text-xs sm:text-sm text-gray-400 text-center sm:text-left order-2 sm:order-1"
                        >
                            © {currentYear} <span className="text-purple-400 font-semibold">Horizon Global Solutions</span>. All rights reserved.
                        </motion.p>

                        {/* Social Links */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex items-center gap-3 sm:gap-4 order-1 sm:order-2"
                        >
                            {socialLinks.map((social, idx) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={idx}
                                        variants={itemVariants}
                                        href={social.href}
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-linear-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-500/60 group transition-all"
                                        title={social.label}
                                    >
                                        <Icon size={18} className="group-hover:text-purple-400 transition-colors" />
                                    </motion.a>
                                );
                            })}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Accent Line */}
            <div className="h-1 bg-linear-to-r from-purple-600 via-blue-600 to-purple-600 opacity-30" />
        </footer>
    );
}