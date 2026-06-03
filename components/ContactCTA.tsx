"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600" />
      
      {/* Animated Overlay Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        
        {/* Floating Particles */}
       {/* Floating Particles */}
{[...Array(20)].map((_, i) => (
  <motion.div
    key={i}
    className="absolute h-1 w-1 rounded-full bg-white/20"
    initial={{ opacity: 0 }}
    animate={{
      y: [0, -50, 0],
      x: [0, ((i * 37) % 100) - 50, 0],
      opacity: [0, 0.5, 0],
    }}
    transition={{
      duration: 5 + (i % 5),
      repeat: Infinity,
      delay: i * 0.25,
      ease: "easeInOut",
    }}
    style={{
      left: `${(i * 17) % 100}%`,
      top: `${(i * 23) % 100}%`,
    }}
  />
))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Small Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-white" />
          <span className="text-xs font-medium uppercase tracking-wider text-white">
            Let&apos;s Connect
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-white md:text-5xl lg:text-6xl"
        >
          Ready To Grow With
          <span className="block mt-2">RAINBOWAPR?</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="mx-auto mt-4 max-w-2xl text-base text-white/80 md:text-lg"
        >
          Let&apos;s discuss how our professional services can help your organization 
          achieve its goals. Get a free consultation today.
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6"
        >
          <div className="flex items-center gap-2 text-white/70">
            <Users className="h-4 w-4" />
            <span className="text-sm">150+ Clients</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm">98% Satisfaction</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <Award className="h-4 w-4" />
            <span className="text-sm">ISO Certified</span>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {/* Contact Us Button */}
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-purple-600 shadow-lg transition-all duration-300 hover:shadow-xl"
          >
            <Mail className="h-4 w-4" />
            Contact Us
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.a>

          {/* Get Quote Button */}
          <motion.a
            href="/get-quote"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/50"
          >
            <MessageSquare className="h-4 w-4" />
            Get Quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Contact Info Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70"
        >
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5" />
            <span>+91 9923303437</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5" />
            <span>rainbowapr12@gmail.com</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}