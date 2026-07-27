"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Building2,
  ShieldCheck,
  Target,
  Handshake,
  Sparkles,
  TrendingUp,
  Award,
  Fingerprint,
} from "lucide-react";

export default function AboutSection() {
  const points = [
    "Professional manpower & structural staffing solutions.",
    "Integrated digital marketing and educational branding pipelines.",
    "Compliant and transparent standard operating systems.",
    "Nationwide execution capacity with custom client delivery models.",
  ];

  const milestones = [
    { year: "2020", title: "Incorporation", desc: "Formed to unify corporate service pipelines." },
    { year: "2022", title: "Sector Scale", desc: "Extended staffing to healthcare & institutions." },
    { year: "2024", title: "ISO Certification & Expansion", desc: "Achieved global quality credentials and PAN India presence." },
  ];

  const infoCards = [
    {
      icon: ShieldCheck,
      title: "Regulatory Compliant",
      text: "Fully incorporated under the Ministry of Corporate Affairs with clean compliance records.",
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      icon: Target,
      title: "Result-Driven Systems",
      text: "Deploying data-backed operational systems to maximize client branding and recruitment outcomes.",
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Visual background details */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] pointer-events-none" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          
          {/* Left Column: Logo & Corporate Registry Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient glows */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-indigo-200 via-purple-100 to-pink-100 blur-xl opacity-60 pointer-events-none" />
            
            <div className="relative rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-md p-8 shadow-xl">
              {/* Logo Frame */}
              <div className="flex justify-center mb-8">
                <div className="relative group">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 blur-md opacity-25 group-hover:opacity-40 transition duration-300" />
                  <div className="relative bg-slate-50 border border-slate-200/60 rounded-full p-3 shadow-inner">
                    <Image
                      src="/images/logo.png"
                      alt="RAINBOWAPR Logo"
                      width={180}
                      height={180}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Verified Registry Document Mockup */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 text-white shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="h-4.5 w-4.5 text-indigo-400" />
                    <span className="text-[10px] font-mono text-slate-400 tracking-wider">REGISTRY VERIFIED</span>
                  </div>
                  <Award className="h-4 w-4 text-amber-500" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-sm font-extrabold text-slate-100 uppercase tracking-wider">
                    RAINBOWAPR SERVICES (OPC) PRIVATE LIMITED
                  </h3>
                  <div className="grid grid-cols-2 gap-2 pt-1.5 text-[10px] text-slate-400 font-mono">
                    <div>
                      <span className="block text-[8px] text-slate-500 font-sans font-semibold uppercase">Category</span>
                      One Person Company
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-500 font-sans font-semibold uppercase">State</span>
                      Maharashtra, India
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-800">
                    <span className="block text-[8px] text-slate-500 font-semibold uppercase">Corporate Identity Number (CIN)</span>
                    <span className="text-xs font-mono text-indigo-300 font-bold">U74999MH2020OPC346775</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Title, Description, Milestones */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Corporate Profile
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Delivering Integrated Corporate Support
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mt-1.5">
                Across Industry Sectors
              </span>
            </h2>

            {/* Description */}
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
              RAINBOWAPR SERVICES (OPC) PRIVATE LIMITED is a professionally incorporated Indian entity. 
              We offer structured solutions that connect businesses and educational institutions with top-tier talent, 
              modern web systems, performance digital branding, and healthcare operations.
            </p>

            {/* Two-Column Grid: Point Lists & Mini-Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
              {/* Bullet Lists */}
              <div className="md:col-span-7 space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Primary Assets</h4>
                {points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <p className="text-slate-600 text-xs md:text-sm font-light leading-snug">{point}</p>
                  </div>
                ))}
              </div>

              {/* Info Cards */}
              <div className="md:col-span-5 space-y-3">
                {infoCards.map((card, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-1">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg border ${card.color.split(' ').slice(1).join(' ')}`}>
                        <card.icon className="h-4 w-4" />
                      </div>
                      <h4 className="text-xs font-bold text-slate-800">{card.title}</h4>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-snug font-light">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestone Timeline */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">Organizational Evolution</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="space-y-1 relative pl-4 md:pl-0 border-l border-indigo-100 md:border-l-0 md:border-t md:pt-3">
                    {/* Circle indicators for desktop */}
                    <div className="absolute top-0 left-0 -translate-x-1.5 md:-translate-y-1.5 h-3 w-3 rounded-full bg-indigo-600 border-2 border-white hidden md:block" />
                    <span className="text-xs font-extrabold text-indigo-600 font-mono tracking-wider">{milestone.year}</span>
                    <h5 className="text-xs font-bold text-slate-800 leading-none">{milestone.title}</h5>
                    <p className="text-[10px] text-slate-500 leading-snug font-light">{milestone.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Link */}
            <div className="pt-4">
              <Link href="/about" className="group inline-flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-wider">
                Read Corporate Biography
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}