"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
    const footerLinks = {
        Product: [
            { name: "Features", href: "#features" },
            { name: "Pricing", href: "#pricing" },
            { name: "Security", href: "#" },
            { name: "Integrations", href: "#" },
        ],
        Company: [
            { name: "About Us", href: "#" },
            { name: "Blog", href: "#" },
            { name: "Careers", href: "#" },
            { name: "Contact", href: "#contact" },
        ],
        Resources: [
            { name: "Documentation", href: "#" },
            { name: "API Reference", href: "#" },
            { name: "Community", href: "#" },
            { name: "Support", href: "#" },
        ],
        Legal: [
            { name: "Privacy Policy", href: "#" },
            { name: "Terms of Service", href: "#" },
            { name: "Cookie Policy", href: "#" },
            { name: "GDPR Compliance", href: "#" },
        ],
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white pt-20 pb-10">
            <div className="container-max">
                {/* Main Footer */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 mb-6"
                        >
                            <div className="w-8 h-8 p-4 bg-linear-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xs">
                                ERP
                            </div>
                            <span className="text-xl font-bold">Horizon Global Solutions</span>
                        </motion.div>
                        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                            Modern ERP solution for inventory, sales, and business operations.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Facebook, href: "#" },
                                { icon: Twitter, href: "#" },
                                { icon: Linkedin, href: "#" },
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    whileHover={{ scale: 1.25, y: -4 }}
                                    className="w-11 h-11 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors"
                                >
                                    <social.icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Link Sections */}
                    {/* {Object.entries(footerLinks).map(([category, links], idx) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h4 className="font-semibold mb-6 text-white text-lg">{category}</h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <motion.li
                                        key={link.name}
                                        whileHover={{ x: 4 }}
                                    >
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 hover:text-purple-400 transition-colors text-sm font-medium"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))} */}
                </div>

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-800 pt-12 mb-12"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="flex items-start gap-4"
                        >
                            <Mail className="text-purple-500 mt-1 shrink-0" size={22} />
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Email</p>
                                <a
                                    href="mailto:ziad0abdelhamid@gmail.com"
                                    className="text-white hover:text-purple-400 transition-colors font-medium"
                                >
                                    Horizon Global Solutions Management
                                </a>
                            </div>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="flex items-start gap-4"
                        >
                            <Phone className="text-purple-500 mt-1 shrink-0" size={22} />
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Phone</p>
                                <a
                                    href="tel:+201155835423"
                                    className="text-white hover:text-purple-400 transition-colors font-medium"
                                >
                                    +20 (115) 583 5423
                                </a>
                            </div>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="flex items-start gap-4"
                        >
                            <MapPin className="text-purple-500 mt-1 shrink-0" size={22} />
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Location</p>
                                <p className="text-white font-medium">Alexandria, EG</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row items-center justify-between">
                    <p className="text-gray-400 text-sm mb-6 md:mb-0">
                        © {currentYear} Horizon Global Solutions ERP. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
