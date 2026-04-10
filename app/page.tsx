"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Box,
  ShoppingCart,
  BarChart3,
  Zap,
  Lock,
  Users,
  Smartphone,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";
import { useState } from "react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const itemScale = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};
export default function Home() {
  const features = [
    {
      icon: Box,
      title: "Inventory Management",
      description:
        "Real-time stock tracking, multi-location support, and intelligent reorder points to eliminate stockouts.",
      color: "from-blue-600 to-cyan-600",
    },
    {
      icon: ShoppingCart,
      title: "Sales & POS",
      description:
        "Modern point-of-sale system with mobile support and integrated payments.",
      color: "from-purple-600 to-pink-600",
    },
    {
      icon: TrendingUp,
      title: "Supplier Management",
      description:
        "Streamline procurement with supplier profiles, purchase orders, and delivery tracking.",
      color: "from-orange-600 to-red-600",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description:
        "Comprehensive dashboards and reports for data-driven decision making.",
      color: "from-green-600 to-emerald-600",
    },
  ];

  const benefits = [
    {
      title: "Reduce Stock Errors by 95%",
      description: "Real-time inventory keeps your data accurate and synchronized",
      icon: CheckCircle,
    },
    {
      title: "Multi-User Access",
      description: "Control team permissions and maintain audit trails",
      icon: Users,
    },
    {
      title: "Mobile Ready",
      description: "Manage your business from anywhere with our mobile app",
      icon: Smartphone,
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Setup & Onboarding",
      description: "Quick onboarding in 24 hours with personalized setup",
    },
    {
      number: "02",
      title: "Import Inventory",
      description: "Seamless data migration from your existing system",
    },
    {
      number: "03",
      title: "Train Your Team",
      description: "Comprehensive training and documentation provided",
    },
    {
      number: "04",
      title: "Go Live & Grow",
      description: "Start managing with real-time insights",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Inventory Manager",
      company: "Northbridge Retail Group",
      text: "Inventory accuracy has improved noticeably, and we’ve reduced manual stock reconciliation across our stores.",
      image: "👩‍💼",
    },
    {
      name: "Michael Chen",
      role: "Operations Lead",
      company: "Vertex Supply Chain Solutions",
      text: "We now have much clearer visibility across warehouses, which has helped reduce delays and improve planning.",
      image: "👨‍💼",
    },
    {
      name: "Lisa Martinez",
      role: "Procurement Manager",
      company: "BluePeak Distribution",
      text: "Procurement cycles are more predictable now. The system gives us reliable real-time stock data.",
      image: "👩‍🏫",
    },
    {
      name: "David Kim",
      role: "Warehouse Supervisor",
      company: "Apex Logistics Group",
      text: "Order picking errors dropped significantly after we centralized inventory tracking.",
      image: "👨‍🔧",
    },
    {
      name: "Emma Wilson",
      role: "Supply Chain Analyst",
      company: "Stratos Commerce Ltd",
      text: "The dashboards make it easy to track performance metrics and identify bottlenecks quickly.",
      image: "👩‍💻",
    },
  ];

  const [open, setOpen] = useState(false);

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-24 flex items-center overflow-hidden bg-white">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"
          />
        </div>

        <div className="container-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-20 items-center"
          >
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 bg-purple-100 rounded-full"
              >
                <span className="text-sm font-semibold bg-linear-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  ✨ Modern ERP Solution
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
              >
                Inventory, Sales & Operations{" "}
                <span className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">Without the Chaos</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600"
              >
                Stop losing money to inventory mismanagement. Horizon Global Solutions ERP gives you real-time visibility, data-driven insights, and the tools to scale your business confidently.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-6 pt-8"
              >
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-shadow flex items-center gap-2"
                >
                  Request Demo <ArrowRight size={20} />
                </motion.a>
                {/* Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setOpen(true)}
                  className="px-8 py-4 border-2 cursor-pointer border-gray-300 text-gray-900 rounded-lg font-semibold hover:border-purple-600 hover:text-purple-600 transition-colors"
                >
                  Watch Video
                </motion.button>

                {/* Modal */}
                {open && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

                    {/* Close on background click */}
                    <div
                      className="absolute inset-0"
                      onClick={() => setOpen(false)}
                    />

                    {/* Video Container */}
                    <div className="relative z-10 w-full max-w-3xl p-4">
                      <video
                        className="w-full rounded-lg shadow-lg"
                        controls
                        autoPlay
                      >
                        <source src="/intro-video.mp4" type="video/mp4" height={1024} width={768} />
                        Your browser does not support the video tag.
                      </video>

                      {/* Close button */}
                      <button
                        onClick={() => setOpen(false)}
                        className="mt-4 text-white underline"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-3 gap-8 pt-12 border-t border-gray-200"
              >
                {[
                  { label: "Companies", value: "5,000+" },
                  { label: "Countries", value: "45+" },
                  { label: "Uptime", value: "99.9%" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <p className="text-4xl font-bold linear-text">{stat.value}</p>
                    <p className="text-sm text-gray-600 mt-2">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-video bg-linear-to-br from-gray-100 to-gray-200 rounded-2xl shadow-2xl overflow-hidden">
                {/* Dashboard Mockup */}
                <div className="p-6 h-full bg-linear-to-br from-slate-900 to-slate-800 flex flex-col justify-between text-white">
                  <div className="space-y-3">
                    <div className="h-3 bg-linear-to-r from-purple-500 to-transparent w-2/3 rounded" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-16 bg-white/10 rounded-lg" />
                      <div className="h-16 bg-white/10 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-linear-to-r from-green-500 to-transparent w-full rounded" />
                    <div className="h-2 bg-linear-to-r from-blue-500 to-transparent w-3/4 rounded" />
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-2xl max-w-xs"
              >
                <p className="text-sm font-semibold text-gray-900">Real-time Inventory</p>
                <p className="text-2xl font-bold linear-text">12,540 units</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive modules built for modern businesses. From inventory to analytics, it's all here.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-10"
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={item}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="group relative bg-white rounded-2xl p-10 lg:p-12 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* linear background on hover */}
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}
                  />

                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                    className={`w-14 h-14 bg-linear-to-br ${feature.color} rounded-xl flex items-center justify-center text-white mb-6`}
                  >
                    <Icon size={28} />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Simple Implementation in 4 Steps
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From zero to operational in days, not months.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {steps.map((step, idx) => (
              <motion.div key={idx} variants={item} className="relative">
                {/* Connection line */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute left-full top-8 w-full h-1 bg-linear-to-r from-purple-300 to-transparent" />
                )}

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl p-10 border-2 border-purple-100 hover:border-purple-600 transition-colors relative z-10"
                >
                  <div className="text-5xl font-bold linear-text mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Real Results for Real Businesses
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Measurable benefits that impact your bottom line.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-10"
          >
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  variants={item}
                  className="bg-white rounded-2xl p-10 lg:p-12 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="mb-6"
                  >
                    <Icon className="text-purple-600" size={36} />
                  </motion.div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Leading Businesses
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how companies like yours are transforming with Horizon Global Solutions ERP.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-10"
          >
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ y: -8 }}
                className="bg-gray-50 rounded-2xl p-10 lg:p-12 border border-gray-200 hover:border-purple-300 transition-all cursor-pointer"
              >
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  variants={container}
                  className="flex items-center gap-1 mb-6"
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      variants={item}
                      className="text-yellow-400 text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </motion.div>
                <p className="text-gray-700 mb-6 italic">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{testimonial.image}</span>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Flexible Pricing for Every Business
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-16">
              No hidden fees. No long-term contracts. Scale as you grow.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-14 shadow-lg max-w-2xl mx-auto"
            >
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Custom Pricing
              </h3>
              <p className="text-lg text-gray-600 mb-10">
                Every business is unique. Our pricing adapts to your size, modules needed, and user count.
              </p>
              <ul className="text-left space-y-5 mb-10 max-w-md mx-auto">
                {[
                  "✓ Core Inventory Management",
                  "✓ Sales & POS Module",
                  "✓ Supplier & Purchasing",
                  "✓ Analytics & Reports",
                  "✓ Multi-user Accounts",
                  "✓ 24/7 Premium Support",
                ].map((feature, i) => (
                  <li key={i} className="text-gray-700 font-medium">
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.a
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="inline-block px-10 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-2xl transition-shadow mt-4"
              >
                Get Custom Quote
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-20"
          >
            {/* Contact Info */}
            <div className="space-y-10">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Let's Talk
                </h2>
                <p className="text-lg text-gray-600">
                  Get in touch with our team to discuss your specific needs and see Horizon Global Solutions ERP in action.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-8 p-2 g-2 m-2 border border-gray-200 rounded-lg">
                {[
                  {
                    icon: MessageCircle,
                    label: "WhatsApp",
                    value: "+20 (115) 583 5423",
                    href: "https://wa.me/201155835423",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "Horizon Global Solutions Management",
                    href: "mailto:ziad0abdelhamid@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: "+20 (115) 583 5423",
                    href: "tel:+201155835423",
                  },
                ].map((contact, i) => {
                  const Icon = contact.icon;
                  return (
                    <motion.a
                      key={i}
                      href={contact.href}
                      whileHover={{ x: 12 }}
                      className="flex items-start gap-4 group cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all shrink-0"
                      >
                        <Icon size={24} />
                      </motion.div>
                      <div>
                        <p className="text-sm text-gray-600">{contact.label}</p>
                        <p className="font-semibold text-gray-900">
                          {contact.value}
                        </p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Response Time */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="p-4 bg-green-50 border border-green-200 rounded-lg"
              >
                <p className="text-sm text-green-800">
                  <span className="font-semibold">✓ Quick Response:</span> We typically respond within 24 hours during business hours.
                </p>
              </motion.div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
