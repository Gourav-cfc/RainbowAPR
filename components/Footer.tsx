"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Clock,
  Award,
} from "lucide-react";
import { FaFacebookF, FaYoutube, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact Us", href: "/contact" },
  ];

  const services = [
    "Manpower Solutions",
    "Educational Support",
    "Digital Marketing",
    "Healthcare Support",
    "Skill Development",
    "Technology Services",
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: "#", color: "hover:bg-blue-600", label: "Facebook" },
    { icon: FaInstagram, href: "#", color: "hover:bg-pink-600", label: "Instagram" },
    { icon: FaLinkedinIn, href: "#", color: "hover:bg-blue-500", label: "LinkedIn" },
    { icon: FaYoutube, href: "#", color: "hover:bg-red-600", label: "YouTube" },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Top Section with Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

        <div className="grid md:grid-cols-4 gap-10 lg:gap-12">
          {/* Company Info */}
          <motion.div {...fadeInUp} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 blur-md opacity-60" />
                <div className="relative bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-full p-2">
                  <Image
                    src="/images/logo.png"
                    alt="RainbowAPR Logo"
                    width={55}
                    height={55}
                    className="object-contain rounded-full"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  RAINBOWAPR
                </h3>
                <p className="text-xs text-gray-400">SERVICES</p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Delivering professional manpower solutions, educational support, 
              digital marketing, healthcare assistance, technology services, 
              and social development initiatives.
            </p>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Award className="w-4 h-4 text-purple-400" />
              <span>ISO 9001:2024 Certified</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-400 hover:text-white transition-colors duration-300 cursor-default flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Contact Info
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-purple-600/20 transition-colors">
                  <Phone size={16} className="text-purple-400" />
                </div>
                <span className="text-sm">+91 9923303437</span>
              </div>

              <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-purple-600/20 transition-colors">
                  <Mail size={16} className="text-purple-400" />
                </div>
                <span className="text-sm">rainbowapr12@gmail.com</span>
              </div>

              <div className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group">
                <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-purple-600/20 transition-colors">
                  <MapPin size={16} className="text-purple-400" />
                </div>
                <span className="text-sm">Maharashtra, India</span>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <div className="p-2 rounded-lg bg-slate-800">
                  <Clock size={16} className="text-purple-400" />
                </div>
                <span className="text-sm">Mon - Sat: 9:00 AM - 6:00 PM</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2.5 bg-slate-800 rounded-xl ${social.color} transition-all duration-300 hover:shadow-lg`}
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm"
        >
          <p>
            © {currentYear} RAINBOWAPR SERVICES (OPC) PRIVATE LIMITED. 
            All Rights Reserved.
          </p>

          <p className="flex items-center gap-1">
            Designed & Developed by{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-medium">
              RAINBOWAPR SERVICES
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}