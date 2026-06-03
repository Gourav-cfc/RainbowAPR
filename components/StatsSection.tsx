"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Users,
  GraduationCap,
  Calendar,
  TrendingUp,
  Award,
  Briefcase,
  Heart,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "150+",
    label: "Enterprise Partners",
    description: "Trusted by leading organizations",
    color: "from-purple-500 to-indigo-500",
    lightColor: "from-purple-100 to-indigo-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Users,
    value: "500+",
    label: "Skilled Professionals",
    description: "Expert workforce deployed",
    color: "from-blue-500 to-cyan-500",
    lightColor: "from-blue-100 to-cyan-100",
    iconColor: "text-blue-600",
  },
  {
    icon: GraduationCap,
    value: "80+",
    label: "Institutions Served",
    description: "Educational & training partners",
    color: "from-emerald-500 to-teal-500",
    lightColor: "from-emerald-100 to-teal-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: Calendar,
    value: "2020",
    label: "Year Established",
    description: "Innovation since inception",
    color: "from-orange-500 to-red-500",
    lightColor: "from-orange-100 to-red-100",
    iconColor: "text-orange-600",
  },
];

const additionalHighlights = [
  { icon: TrendingUp, value: "98%", label: "Client Satisfaction", color: "from-green-500 to-emerald-500", lightColor: "from-green-100 to-emerald-100", iconColor: "text-green-600" },
  { icon: Award, value: "ISO", label: "Quality Certified", color: "from-yellow-500 to-amber-500", lightColor: "from-yellow-100 to-amber-100", iconColor: "text-amber-600" },
  { icon: Briefcase, value: "200+", label: "Projects Delivered", color: "from-pink-500 to-rose-500", lightColor: "from-pink-100 to-rose-100", iconColor: "text-pink-600" },
  { icon: Heart, value: "10K+", label: "Lives Impacted", color: "from-red-500 to-orange-500", lightColor: "from-red-100 to-orange-100", iconColor: "text-red-600" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const particles = [
    { left: "5%", top: "20%", delay: 0 },
    { left: "15%", top: "60%", delay: 1 },
    { left: "28%", top: "35%", delay: 2 },
    { left: "42%", top: "75%", delay: 1.5 },
    { left: "55%", top: "25%", delay: 0.5 },
    { left: "68%", top: "65%", delay: 2.5 },
    { left: "82%", top: "40%", delay: 1.2 },
    { left: "94%", top: "70%", delay: 0.8 },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Animated Background Elements - Light Theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-3xl" />
        
        {/* Floating Particles */}
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
            initial={{ opacity: 0.2 }}
            animate={{
              y: [-15, 25, -15],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
            style={{
              left: particle.left,
              top: particle.top,
            }}
          />
        ))}
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Badge - Subtle indicator that this is a separate section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
            <BarChart3 className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs font-medium text-slate-500 tracking-wide">OUR IMPACT</span>
          </div>
        </motion.div>

        {/* Heading Section - More subtle as a second section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-slate-800"
          >
            Building Trust Through
            <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Professional Excellence
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-3 text-slate-500 max-w-2xl mx-auto text-sm"
          >
            Empowering businesses and institutions with reliable, innovative, 
            and result-driven professional services across India.
          </motion.p>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 mb-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-xl bg-white border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative z-10">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${stat.lightColor} ${stat.iconColor}`}>
                  <stat.icon size={22} />
                </div>

                <motion.h3
                  initial={{ scale: 0.5 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.4, type: "spring" }}
                  className="mt-4 text-3xl font-extrabold text-slate-800"
                >
                  {stat.value}
                </motion.h3>

                <p className="mt-1 text-base font-semibold text-slate-700">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {additionalHighlights.map((highlight) => (
            <motion.div
              key={highlight.label}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 p-3 rounded-lg bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className={`p-1.5 rounded-md bg-gradient-to-br ${highlight.lightColor}`}>
                <highlight.icon className={`w-4 h-4 ${highlight.iconColor}`} />
              </div>
              <div>
                <div className="text-lg font-bold text-slate-800">{highlight.value}</div>
                <div className="text-xs text-slate-500">{highlight.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badge - Smaller, more subtle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex justify-center mt-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-xs text-slate-500">Trusted by 150+ organizations across India</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}