"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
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
  Globe,
  Activity,
  CheckCircle
} from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = [
    { left: "10%", top: "15%", duration: 7, delay: 0 },
    { left: "25%", top: "45%", duration: 9, delay: 1 },
    { left: "40%", top: "75%", duration: 8, delay: 2 },
    { left: "60%", top: "25%", duration: 10, delay: 1.5 },
    { left: "75%", top: "65%", duration: 7, delay: 0.5 },
    { left: "90%", top: "35%", duration: 9, delay: 2.5 },
  ];

  const floatingStats = [
    { icon: Building2, label: "Enterprise Clients", value: "150+", color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
    { icon: Users, label: "Professionals Deployed", value: "500+", color: "text-purple-600 bg-purple-50 border-purple-200" },
    { icon: GraduationCap, label: "Institutions Partnered", value: "80+", color: "text-pink-600 bg-pink-50 border-pink-200" },
    { icon: Briefcase, label: "Projects Completed", value: "200+", color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  ];

  const keyFocusAreas = [
    { icon: Users, title: "Manpower", desc: "Staffing & Recruitment" },
    { icon: GraduationCap, title: "Education", desc: "Admission Branding" },
    { icon: Megaphone, title: "Digital Growth", desc: "SEO & Lead Gen" },
    { icon: Heart, title: "Healthcare", desc: "Hospital Support" }
  ];

  return (
    <div 
      ref={containerRef} 
      className="relative min-h-[92vh] w-full overflow-hidden bg-slate-50 text-slate-900 flex items-center justify-center"
    >
      {/* Visual background additions */}
      <div className="absolute inset-0 bg-grid-pattern-light opacity-60 z-0" />
      
      {/* Decorative colored glow spheres */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-12 -left-20 h-96 w-96 rounded-full bg-indigo-200/50 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 35, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 -right-20 h-96 w-96 rounded-full bg-purple-200/50 blur-[120px]"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[150px]" />
      </div>

      {/* Floating particles */}
      {mounted && particles.map((p, idx) => (
        <motion.div
          key={idx}
          className="absolute h-1.5 w-1.5 rounded-full bg-indigo-400/50 z-0 pointer-events-none"
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          style={{ left: p.left, top: p.top }}
        />
      ))}

      {/* Hero content container */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 mx-auto max-w-7xl px-6 py-20 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Badge, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 backdrop-blur-md px-4 py-1.5 shadow-sm shadow-indigo-100"
            >
              <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
              <span className="text-xs font-bold bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 bg-clip-text text-transparent tracking-wide">
                ISO 9001:2024 Certified Service Organization
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none"
            >
              <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 bg-clip-text text-transparent">
                Accelerating Progress
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                With Expert Support
              </span>
            </motion.h1>

            {/* Underline bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xl text-slate-600 text-base md:text-lg leading-relaxed font-normal"
            >
              RAINBOWAPR SERVICES delivers strategic, technology-driven business support. 
              We empower institutions through workforce management, admission branding, 
              digital growth marketing, and healthcare operations nationwide.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto group relative overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-8 py-3.5 font-bold text-sm text-white shadow-lg shadow-indigo-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  Schedule Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
              
              <Link href="/services" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto rounded-full border border-slate-300 bg-white hover:bg-slate-100/80 backdrop-blur-sm px-8 py-3.5 font-bold text-sm text-slate-700 hover:text-slate-900 shadow-sm transition-all duration-300 cursor-pointer flex items-center justify-center"
                >
                  Explore Services
                </motion.button>
              </Link>
            </motion.div>

            {/* Core Capabilities highlights row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 w-full"
            >
              {keyFocusAreas.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-1">
                  <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
                    <p className="text-[10px] text-slate-500 leading-tight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: High-end Enterprise Interactive Console Mockup */}
          <div className="lg:col-span-5 relative flex items-center justify-center w-full min-h-[380px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
              className="relative w-full max-w-[420px] rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-2xl shadow-slate-200/60 overflow-hidden p-6"
            >
              {/* Card headers decoration */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-500" />
                  <div className="h-3 w-3 rounded-full bg-amber-500" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-slate-400 ml-2 font-mono">rainbow_console_v2.0</span>
                </div>
                <Activity className="h-4 w-4 text-indigo-600 animate-pulse" />
              </div>

              {/* Console Body contents */}
              <div className="space-y-4">
                
                {/* Deployed Systems Bar */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/60 p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-1 bg-emerald-100/80 text-emerald-700 text-[9px] font-mono border-b border-l border-slate-200/60 rounded-bl-lg flex items-center gap-1 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    LIVE OPS
                  </div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Operational Overview</h4>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight">98.4%</span>
                    <span className="text-xs text-emerald-600 flex items-center gap-0.5 font-semibold">
                      <TrendingUp className="h-3.5 w-3.5" /> +2.1%
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Client retention & deployment SLA compliance rating</p>
                </div>

                {/* Sub-panels Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Panel 1 */}
                  <div className="p-3.5 rounded-xl bg-slate-50/60 border border-slate-200/60">
                    <h5 className="text-[10px] font-bold text-indigo-600 uppercase tracking-wide">Nationwide Reach</h5>
                    <p className="text-lg font-bold text-slate-900 mt-1">Pan India</p>
                    <div className="mt-1 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      />
                    </div>
                    <span className="text-[9px] text-slate-500 mt-1 block">Active across 12 states</span>
                  </div>
                  
                  {/* Panel 2 */}
                  <div className="p-3.5 rounded-xl bg-slate-50/60 border border-slate-200/60">
                    <h5 className="text-[10px] font-bold text-purple-600 uppercase tracking-wide">Security & Audit</h5>
                    <p className="text-lg font-bold text-slate-900 mt-1">ISO Certified</p>
                    <div className="flex items-center gap-1 text-[9px] text-emerald-600 font-medium mt-1.5">
                      <CheckCircle className="h-3 w-3 shrink-0" />
                      <span>Compliant Registry</span>
                    </div>
                  </div>
                </div>

                {/* Status Feeds */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Service Streams Status</h4>
                  
                  {/* Deployed Stream 1 */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200/60 text-xs">
                    <div className="flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 text-indigo-600" />
                      <span className="font-medium text-slate-700">Manpower Services</span>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Active</span>
                  </div>

                  {/* Deployed Stream 2 */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200/60 text-xs">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-3.5 w-3.5 text-purple-600" />
                      <span className="font-medium text-slate-700">Education Support</span>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Active</span>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Overlapping floating badge cards */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-4 hidden md:flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl p-3.5 shadow-xl shadow-slate-200/80"
            >
              <div className="p-2 rounded-lg bg-purple-50 border border-purple-100 text-purple-600">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">Trust & Compliance</div>
                <div className="text-[10px] text-slate-500">Verified CIN Registry</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-8 -left-4 hidden md:flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl p-3.5 shadow-xl shadow-slate-200/80"
            >
              <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600">
                <Globe className="h-5 w-5 animate-spin-slow" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">100% Secure</div>
                <div className="text-[10px] text-slate-500">Transparent Contracts</div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Section divider containing statistics grid */}
        <div className="mt-24 w-full">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {floatingStats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                whileHover={{ y: -4, borderColor: "rgba(99, 102, 241, 0.4)" }}
                className="flex items-center gap-4 bg-white/70 border border-slate-200/80 rounded-2xl p-5 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className={`p-3 rounded-xl border shrink-0 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </motion.div>

      {/* Decorative gradient transition bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent z-10" />
    </div>
  );
}