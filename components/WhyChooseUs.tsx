"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  CheckCircle2,
  Globe2,
  Briefcase,
  Cpu,
  HeartHandshake,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Briefcase,
      title: "Multi-Sector Expertise",
      description: "Recruitment, admission branding, healthcare logistics, and technology systems.",
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      icon: ShieldCheck,
      title: "Professional Management",
      description: "Documented standards, legal compliance, and transparent SLA agreements.",
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      icon: Cpu,
      title: "Technology Driven",
      description: "Deployment of custom CRM software, automated workflows, and database indexes.",
      color: "text-pink-600 bg-pink-50 border-pink-100",
    },
    {
      icon: HeartHandshake,
      title: "Client-Centric Systems",
      description: "Tailoring service streams to match client requirements and timeline priorities.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
  ];

  const highlights = [
    "ISO 9001:2024 Audited",
    "Transparent Billing Rules",
    "Verified MCA Incorporation",
    "Flexible Delivery Models",
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 bg-grid-pattern border-t border-slate-200/60">
      
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          
          {/* Left Column: Copy, Reasons Grid */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Strategic Values
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Operational Integrity and
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mt-1.5">
                Verifiable Business Value
              </span>
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
              Leading organizations choose RAINBOWAPR SERVICES because we merge compliance, 
              accountability, and speed. Our processes are standardized, auditable, and built 
              around maximizing client operational efficiency.
            </p>

            {/* Reasons Mini Grid */}
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex gap-3.5 p-3 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className={`p-2.5 rounded-xl border shrink-0 ${reason.color.split(' ').slice(1).join(' ')} ${reason.color.split(' ')[0]}`}>
                    <reason.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">{reason.title}</h3>
                    <p className="text-xs text-slate-500 leading-snug mt-0.5 font-light">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkmark highlights */}
            <div className="flex flex-wrap gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="pt-2">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(99, 102, 241, 0.2)" }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-bold text-xs text-white uppercase tracking-wider cursor-pointer"
                >
                  Initiate Partnership
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Corporate Dashboard Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            {/* Background glow shadow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 blur-xl opacity-60 pointer-events-none" />

            <div className="relative rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-md p-8 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-850">Performance Overview</h4>
                  <p className="text-[10px] text-slate-400">Consolidated Audit Report</p>
                </div>
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">2026 ACTIVE</span>
              </div>

              {/* Progress bars indicators */}
              <div className="space-y-4">
                
                {/* Metric 1 */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>Client Satisfaction Index</span>
                    <span className="text-indigo-600">98.2%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "98.2%" }}
                      transition={{ duration: 1.2, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>SLA Recruitment Compliance</span>
                    <span className="text-purple-600">99.4%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "99.4%" }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>Technology Tool Adoption</span>
                    <span className="text-pink-600">92%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "92%" }}
                      transition={{ duration: 1.2, delay: 0.4 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"
                    />
                  </div>
                </div>

              </div>

              {/* Verified Trust Statement */}
              <div className="p-4 rounded-2xl bg-slate-950 text-white border border-slate-800/80 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
                  <ShieldCheck className="h-4.5 w-4.5 text-indigo-400" />
                  <span>Sovereign Security</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed font-light">
                  RAINBOWAPR holds verified corporate registration with the Ministry of Corporate Affairs, 
                  complying with standard payroll audits and ISO framework directives.
                </p>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[8px] text-slate-500 font-mono">
                  <span>AUDIT SYSTEM: ISO 9001</span>
                  <span>STATUS: PASSED</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}