"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  GraduationCap,
  HeartPulse,
  HandHelping,
  Factory,
  Globe2,
  Users,
  Landmark,
  ArrowRight,
  Briefcase,
  Sparkles,
} from "lucide-react";

export default function IndustriesServed() {
  const industries = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Colleges, schools, coaching institutes, technical institutes, training centers, and skill academies.",
      accent: "group-hover:text-blue-500 group-hover:border-blue-100 bg-blue-50/50 text-blue-600 border-blue-100/40",
    },
    {
      icon: HeartPulse,
      title: "Healthcare",
      description: "Hospitals, medical laboratories, healthcare research projects, and patient care operations.",
      accent: "group-hover:text-rose-500 group-hover:border-rose-100 bg-rose-50/50 text-rose-600 border-rose-100/40",
    },
    {
      icon: Building2,
      title: "Corporate Sector",
      description: "Small businesses, fast-growing startups, technology firms, and established companies.",
      accent: "group-hover:text-purple-500 group-hover:border-purple-100 bg-purple-50/50 text-purple-600 border-purple-100/40",
    },
    {
      icon: HandHelping,
      title: "Social Sector",
      description: "NGOs, trusts, foundations, corporate social responsibility projects, and welfare bodies.",
      accent: "group-hover:text-amber-500 group-hover:border-amber-100 bg-amber-50/50 text-amber-600 border-amber-100/40",
    },
    {
      icon: Globe2,
      title: "Digital Business",
      description: "E-commerce portals, online platforms, software-as-a-service (SaaS) units, and agencies.",
      accent: "group-hover:text-indigo-500 group-hover:border-indigo-100 bg-indigo-50/50 text-indigo-600 border-indigo-100/40",
    },
    {
      icon: Users,
      title: "Staffing & HR",
      description: "Recruitment firms, human resource teams, training academies, and placement agencies.",
      accent: "group-hover:text-emerald-500 group-hover:border-emerald-100 bg-emerald-50/50 text-emerald-600 border-emerald-100/40",
    },
    {
      icon: Factory,
      title: "Manufacturing",
      description: "Production plants, fabrication units, assembly setups, and raw material processing centers.",
      accent: "group-hover:text-slate-650 group-hover:border-slate-200 bg-slate-50/50 text-slate-600 border-slate-200/40",
    },
    {
      icon: Landmark,
      title: "Government & PSU",
      description: "Public departments, administrative operations, municipal offices, and developmental programs.",
      accent: "group-hover:text-pink-500 group-hover:border-pink-100 bg-pink-50/50 text-pink-600 border-pink-100/40",
    },
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      
      {/* Decorative details */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-bold text-indigo-700 tracking-wider uppercase">Market Segments</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
              Customized Support Across
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mt-2">
                Diverse Industry Sectors
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
              Every industry operates under distinct structures. RAINBOWAPR SERVICES structures its staffing, 
              marketing, and tech solutions to match the exact compliance parameters of each segment.
            </p>
          </div>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-indigo-500/40"
            >
              <div className="space-y-4">
                
                {/* Icon box */}
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300 ${industry.accent.split(' ').slice(2).join(' ')} ${industry.accent.split(' ').slice(0, 2).join(' ')}`}>
                  <industry.icon className="h-5 w-5" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {industry.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-light line-clamp-3">
                    {industry.description}
                  </p>
                </div>

                {/* Inline link */}
                <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn Solutions</span>
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-14 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center flex items-center justify-center gap-2"
        >
          <Briefcase className="h-4 w-4 text-indigo-600" />
          <span className="text-xs text-slate-600 font-medium">
            Active service delivery deployed for <span className="text-slate-900 font-bold">150+ organizations</span> across 8+ vertical categories.
          </span>
        </motion.div>

      </div>
    </section>
  );
}