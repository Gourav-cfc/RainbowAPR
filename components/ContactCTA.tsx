"use client";

import { motion } from "framer-motion";
import Link from "next/link";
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
  CalendarDays,
} from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-24 bg-slate-50 text-slate-900">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern-light opacity-60 pointer-events-none" />

      {/* Decorative colored glow spheres */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-indigo-200/50 blur-[100px]" />
        <div className="absolute bottom-0 left-10 h-82 w-82 rounded-full bg-purple-200/40 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        
        {/* Large Integrated Card Frame */}
        <div className="relative rounded-3xl border border-slate-200/80 bg-white/80 backdrop-blur-md p-8 md:p-12 shadow-xl shadow-slate-200/60 overflow-hidden">
          
          {/* Subtle top indicator */}
          <div className="absolute top-0 right-0 p-1.5 bg-indigo-50 text-indigo-700 text-[9px] font-mono font-semibold border-b border-l border-slate-200/80 rounded-bl-lg flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
            CONNECT CENTER
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading, description, trust metrics */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 backdrop-blur-sm shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                  Ready to Grow?
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none text-slate-900">
                Scale Your Operations
                <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mt-1.5">
                  With RAINBOWAPR
                </span>
              </h2>

              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal max-w-lg">
                Book a brief consultation with our team. We will analyze your recruitment volume, 
                branding objectives, or technology tools, and propose an optimized delivery plan.
              </p>

              {/* Trust markers */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-slate-600 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-indigo-600" />
                  <span>150+ Enterprises</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-purple-600" />
                  <span>98% Client SLA Success</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-pink-600" />
                  <span>ISO 9001 Audited</span>
                </div>
              </div>

            </div>

            {/* Right Column: Direct-action paths styled as cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              
              {/* Path 1: Request Quotation Form */}
              <Link href="/contact" className="group">
                <motion.div
                  whileHover={{ x: 6, borderColor: "#818cf8" }}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-all duration-300 flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-colors duration-300">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">Request Quote</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">Submit staffing or project specifications</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </motion.div>
              </Link>

              {/* Path 2: Phone consultation desk */}
              <a href="tel:+919923303437" className="group">
                <motion.div
                  whileHover={{ x: 6, borderColor: "#c084fc" }}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-all duration-300 flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:border-purple-600 group-hover:text-white transition-colors duration-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-purple-700 transition-colors">Consultation Desk</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">Call +91 9923303437 for immediate assistance</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-purple-600 transition-colors" />
                </motion.div>
              </a>

              {/* Path 3: Email Desk */}
              <a href="mailto:rainbowapr12@gmail.com" className="group">
                <motion.div
                  whileHover={{ x: 6, borderColor: "#f472b6" }}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-all duration-300 flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-pink-50 border border-pink-100 text-pink-600 group-hover:bg-pink-600 group-hover:border-pink-600 group-hover:text-white transition-colors duration-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-pink-700 transition-colors">Write Email</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">Send RFPs to rainbowapr12@gmail.com</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-pink-600 transition-colors" />
                </motion.div>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}