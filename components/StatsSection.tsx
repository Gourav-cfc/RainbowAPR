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
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const mainMetrics = [
    {
      icon: Building2,
      value: "150+",
      label: "Enterprise Partners",
      description: "Providing workforce, technology, and branding services.",
      color: "from-indigo-500 to-blue-500",
      lightBg: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      icon: Users,
      value: "500+",
      label: "Skilled Professionals",
      description: "Successfully recruited and deployed across India.",
      color: "from-purple-500 to-indigo-500",
      lightBg: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      icon: GraduationCap,
      value: "80+",
      label: "Institutions Served",
      description: "Assisted with admissions, marketing, and student counseling.",
      color: "from-pink-500 to-purple-500",
      lightBg: "bg-pink-50 text-pink-600 border-pink-100",
    },
    {
      icon: Calendar,
      value: "2020",
      label: "Established Year",
      description: "Driving operational innovation and social impact.",
      color: "from-blue-500 to-cyan-500",
      lightBg: "bg-blue-50 text-blue-600 border-blue-100",
    },
  ];

  const highlights = [
    { icon: TrendingUp, value: "98%", label: "Client Retention Rate", desc: "Long-term client partnerships", iconColor: "text-emerald-500" },
    { icon: Award, value: "ISO Certified", label: "9001:2024 Standards", desc: "Audited quality operations", iconColor: "text-amber-500" },
    { icon: Briefcase, value: "200+", label: "Projects Handled", desc: "Corporate & social portfolios", iconColor: "text-indigo-500" },
    { icon: Heart, value: "10K+", label: "Lives Impacted", desc: "Underprivileged youth & healthcare", iconColor: "text-rose-500" },
  ];

  return (
    <section ref={ref} className="relative py-24 bg-slate-50 bg-grid-pattern border-y border-slate-200/60 overflow-hidden">
      
      {/* Decorative top gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
              <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-bold text-indigo-700 tracking-wider uppercase">Enterprise Trust</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Verifiable Metrics of Our
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mt-1">
                Corporate Performance
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
              RAINBOWAPR SERVICES is committed to excellence, security, and compliant operational management. 
              Our growth reflects the concrete results we deliver for organizations across India.
            </p>
          </div>
        </div>

        {/* Main Metrics Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-14">
          {mainMetrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm transition-all duration-300"
            >
              {/* Colored accent top line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${metric.color}`} />
              
              <div className="space-y-4">
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${metric.lightBg}`}>
                  <metric.icon className="h-5 w-5" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    {metric.value}
                  </h3>
                  <p className="text-sm font-bold text-slate-800 tracking-wide">
                    {metric.label}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    {metric.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Highlights Console */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6 relative"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 bottom-0 left-1/4 w-px bg-slate-100 hidden md:block" />
          <div className="absolute top-0 bottom-0 left-2/4 w-px bg-slate-100 hidden md:block" />
          <div className="absolute top-0 bottom-0 left-3/4 w-px bg-slate-100 hidden md:block" />

          {highlights.map((highlight, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left space-y-2 relative">
              <div className="flex items-center gap-2">
                <highlight.icon className={`h-5 w-5 shrink-0 ${highlight.iconColor}`} />
                <span className="text-xl font-extrabold text-slate-950 tracking-tight">{highlight.value}</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">{highlight.label}</h4>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{highlight.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Audit Compliance Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 text-slate-600 text-xs"
        >
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-indigo-600" />
            <span>Fully compliant with Indian corporate regulations</span>
          </div>
          <div className="h-1.5 w-1.5 rounded-full bg-slate-300 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <CheckCircle className="h-4.5 w-4.5 text-indigo-600" />
            <span>Regularly audited recruitment & operational pipelines</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}