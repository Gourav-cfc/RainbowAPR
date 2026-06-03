"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles, 
  Building2, 
  Users, 
  GraduationCap,
  Briefcase,
  Megaphone,
  Heart,
  Shield,
  TrendingUp,
  Globe
} from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const particles = [
  { left: "8%", top: "15%", duration: 6, delay: 0 },
  { left: "18%", top: "40%", duration: 8, delay: 1 },
  { left: "28%", top: "70%", duration: 7, delay: 2 },
  { left: "38%", top: "25%", duration: 9, delay: 1.5 },
  { left: "48%", top: "60%", duration: 6, delay: 0.5 },
  { left: "58%", top: "35%", duration: 8, delay: 2.5 },
  { left: "68%", top: "80%", duration: 7, delay: 1 },
  { left: "78%", top: "20%", duration: 9, delay: 3 },
  { left: "88%", top: "55%", duration: 6, delay: 1.8 },
  { left: "95%", top: "75%", duration: 8, delay: 0.7 },
];
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Floating stats data
  const floatingStats = [
    { icon: Building2, label: "Enterprise Partners", value: "150+", color: "from-blue-500 to-cyan-500" },
    { icon: Users, label: "Skilled Professionals", value: "500+", color: "from-purple-500 to-pink-500" },
    { icon: GraduationCap, label: "Institutions Served", value: "80+", color: "from-orange-500 to-red-500" },
    { icon: Briefcase, label: "Projects Delivered", value: "200+", color: "from-green-500 to-emerald-500" },
  ];

  const serviceHighlights = [
    { icon: Users, name: "Manpower Solutions", description: "Workforce staffing & recruitment" },
    { icon: GraduationCap, name: "Educational Support", description: "Admission & institutional branding" },
    { icon: Megaphone, name: "Digital Marketing", description: "SEO, social media & lead generation" },
    { icon: Heart, name: "Healthcare Support", description: "Hospital staffing & awareness" },
  ];

  return (
    <div ref={containerRef} className="relative mt-3 min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      
      {/* Animated Background Elements - Light Theme */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 -left-40 h-96 w-96 rounded-full bg-gradient-to-r from-purple-200/40 to-blue-200/40 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 -right-40 h-96 w-96 rounded-full bg-gradient-to-r from-cyan-200/40 to-emerald-200/40 blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-r from-indigo-100/30 to-purple-100/30 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating Particles */}
        {particles.map((particle, i) => (
         <motion.div
  key={i}
  className="absolute h-1 w-1 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
  initial={{
    opacity: 0.4,
  }}
  animate={{
    y: [-20, 20, -20],
    x: [-10, 10, -10],
    opacity: [0.3, 0.7, 0.3],
  }}
  transition={{
    duration: particle.duration,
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

      {/* Main Content */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 mx-auto flex min-h-screen flex-col items-center justify-center px-4 py-20 md:px-8 lg:px-12"
      >
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent">
              India&apos;s Trusted Professional Services Organization
            </span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center"
        >
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl ">
            <span className="bg-gradient-to-r from-slate-800 via-purple-700 to-indigo-700 bg-clip-text text-transparent">
              RAINBOWAPR
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              SERVICES
            </span>
          </h1>
          
          {/* Decorative Underline */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "120px" }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mx-auto h-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-3xl text-center text-lg text-slate-600 md:text-xl"
        >
          Empowering institutions through innovative manpower solutions, 
          digital transformation, educational excellence, and sustainable 
          social development initiatives.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-3 font-semibold text-white shadow-lg shadow-purple-200 transition-all duration-300 hover:shadow-purple-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-700 to-blue-700"
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-purple-200 bg-white px-8 py-3 font-medium text-purple-700 shadow-sm transition-all duration-300 hover:bg-purple-50 hover:border-purple-300"
          >
            Explore Services
          </motion.button>
        </motion.div>

        {/* Service Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 w-full max-w-5xl"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceHighlights.map((service, idx) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:border-purple-200"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 text-purple-600 transition-colors group-hover:from-purple-600 group-hover:to-blue-600 group-hover:text-white">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">{service.name}</h3>
                    <p className="text-xs text-slate-500">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Floating Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          {floatingStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + idx * 0.1, duration: 0.4 }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${stat.color} bg-opacity-10`}>
                <stat.icon className="h-5 w-5 text-slate-700" />
              </div>
              <div>
                <div className="text-xl font-bold text-slate-800">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-center"
        >
          <div className="flex items-center gap-2 text-slate-500">
            <Shield className="h-4 w-4 text-green-500" />
            <span className="text-sm">ISO Certified</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <TrendingUp className="h-4 w-4 text-blue-500" />
            <span className="text-sm">Fastest Growing</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Globe className="h-4 w-4 text-purple-500" />
            <span className="text-sm">Pan India Presence</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator - Light Theme */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Scroll to Explore
          </span>
          <div className="flex h-7 w-4 items-center justify-center rounded-full border border-slate-300">
            <motion.div
              animate={{ y: [2, 12, 2] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-gradient-to-b from-purple-500 to-blue-500"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
    </div>
  );
}