"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { contactAPI } from "@/lib/supabase";
import { textarea } from "framer-motion/m";

interface FormData {
    name: string;
    businessName: string;
    email: string;
    phone: string;
    message: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        businessName: "",
        email: "",
        phone: "",
        message: "",
    });

    const [status, setStatus] = useState<SubmitStatus>("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const formRef = useRef<HTMLFormElement>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        try {
            // Insert directly into Supabase
            await contactAPI.createContact({
                name: formData.name,
                businessName: formData.businessName,
                email: formData.email,
                phone: formData.phone,
                message: formData.message,
            });

            setStatus("success");
            setFormData({
                name: "",
                businessName: "",
                email: "",
                phone: "",
                message: "",
            });

            // Reset form after 3 seconds
            setTimeout(() => {
                setStatus("idle");
            }, 3000);
        } catch (error) {
            setStatus("error");
            setErrorMessage(
                error instanceof Error ? error.message : "An error occurred"
            );
        }
    };

    const inputClass =
        "w-full px-5 py-4 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all text-base";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-10 lg:p-12 shadow-lg"
        >
            <div className="mb-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                    Request a Demo
                </h3>
                <p className="text-gray-600 text-lg">
                    Let's discuss how Horizon Global Solutions ERP can transform your business operations.
                </p>
            </div>

            {status === "success" && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-8 p-5 bg-green-50 border border-green-200 rounded-lg flex items-start gap-4"
                >
                    <CheckCircle className="text-green-600 mt-1 shrink-0" size={24} />
                    <div>
                        <p className="font-semibold text-green-900 text-lg">Message sent!</p>
                        <p className="text-sm text-green-700 mt-1">
                            We'll get back to you within 24 hours.
                        </p>
                    </div>
                </motion.div>
            )}

            {status === "error" && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-8 p-5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-4"
                >
                    <AlertCircle className="text-red-600 shrink-0 mt-1" size={24} />
                    <div>
                        <p className="font-semibold text-red-900 text-lg">Error</p>
                        <p className="text-sm text-red-700 mt-1">
                            {errorMessage || "Failed to send message. Please try again."}
                        </p>
                    </div>
                </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                    <input
                        type="text"
                        name="businessName"
                        placeholder="Business Name"
                        value={formData.businessName}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="business@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="+1 (555) 0000"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                    <textarea
                        name="message"
                        placeholder="Tell us about your business and needs..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className={inputClass}
                    />
                </div>



                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={status === "loading"}
                    type="submit"
                    className="w-full py-4 cursor-pointer bg-linear-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 text-lg mt-8"
                >
                    {status === "loading" ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send size={20} />
                            Send Message
                        </>
                    )}
                </motion.button>

                <p className="text-xs text-gray-500 text-center">
                    We respect your privacy. Your information is secure and will never be shared.
                </p>
            </form>
        </motion.div>
    );
}
