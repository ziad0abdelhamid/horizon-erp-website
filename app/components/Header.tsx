"use client";

import { useState, useEffect, MouseEvent } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);

            // Check if we're on hero section (at top of page)
            const heroElement = document.getElementById("hero");
            if (heroElement) {
                const heroRect = heroElement.getBoundingClientRect();
                // If hero section is in viewport, no active link
                if (heroRect.top < 150 && heroRect.bottom > 150) {
                    setActiveSection("");
                    return;
                }
            }

            // Check other sections
            const sections = ["features", "how-it-works", "pricing", "contact"];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150 && rect.bottom >= 150) {
                        setActiveSection(section);
                        return;
                    }
                }
            }
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const navLinks = [
        { name: "Features", href: "#features", id: "features" },
        { name: "How It Works", href: "#how-it-works", id: "how-it-works" },
        { name: "Pricing", href: "#pricing", id: "pricing" },
        { name: "Contact", href: "#contact", id: "contact" },
    ];

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setActiveSection(id);
        }
    };

    return (
        <motion.header
            className={`fixed top-0 w-full z-99999 transition-all duration-300 ${isScrolled
                ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
                : "bg-transparent"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between py-4 sm:py-5 px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <motion.button
                    onClick={() => {
                        const heroElement = document.getElementById("hero");
                        if (heroElement) {
                            heroElement.scrollIntoView({ behavior: "smooth" });
                            setActiveSection("");
                        }
                    }}
                    className="group shrink-0 cursor-pointer bg-none border-none p-0 hover:opacity-80 transition-opacity"
                    aria-label="Go to home"
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 sm:gap-3"
                    >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-transparent rounded-lg flex items-center justify-center shrink-0">
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                width={50}
                                height={50}
                                className="object-contain"
                            />
                        </div>
                        <span className="hidden sm:inline text-base sm:text-lg font-bold text-gray-900 group-hover:text-transparent group-hover:bg-linear-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all">
                            Horizon Global Solutions LLC
                        </span>
                    </motion.div>
                </motion.button>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1 lg:gap-2">
                    {navLinks.map((link) => (
                        <motion.div
                            key={link.id}
                            whileHover={{ scale: 1.05 }}
                            className="rounded-lg overflow-hidden"
                        >
                            <Link
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.id)}
                                className={`px-4 lg:px-6 py-2.5 lg:py-3 rounded-lg font-semibold transition-all duration-300 relative group block ${activeSection === link.id
                                    ? "text-white bg-linear-to-r from-purple-600 to-blue-600 shadow-lg"
                                    : "text-gray-700 hover:text-purple-600"
                                    }`}
                            >
                                <span className="text-sm lg:text-base">{link.name}</span>
                                {activeSection === link.id && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute inset-0 bg-linear-to-r from-purple-600 to-blue-600 rounded-lg -z-10"
                                        transition={{ type: "spring", stiffness: 380, damping: 40 }}
                                    />
                                )}
                                {activeSection !== link.id && (
                                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300" />
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </nav>

                {/* CTA Button */}
                <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="hidden md:block"
                >
                    <Link
                        href="#contact"
                        onClick={(e) => scrollToSection(e, "contact")}
                        className="px-4 lg:px-6 py-2.5 lg:py-3 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold text-sm lg:text-base hover:shadow-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 whitespace-nowrap"
                    >
                        Request Demo
                    </Link>
                </motion.div>

                {/* Mobile Menu Button */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden p-2.5 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="md:hidden bg-white border-t border-gray-200 fixed left-0 right-0 top-20 shadow-lg"
                >
                    <div className="max-w-7xl mx-auto py-4 px-4 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.id}
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.id)}
                                className={`block px-4 py-3 rounded-lg font-semibold text-base transition-all duration-300 ${activeSection === link.id
                                    ? "text-white bg-linear-to-r from-purple-600 to-blue-600"
                                    : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            onClick={(e) => scrollToSection(e, "contact")}
                            className="block w-full px-4 py-3 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold text-base text-center hover:shadow-lg transition-all duration-300 mt-2"
                        >
                            Request Demo
                        </Link>
                    </div>
                </motion.div>
            )}
        </motion.header>
    );
}
