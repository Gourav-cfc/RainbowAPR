"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  TrendingUp,
  HeartPulse,
  Lightbulb,
  MonitorCog,
  Building2,
  Rocket,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Users,
      title: "Manpower Solutions",
      description: "Recruitment, permanent & temporary staffing, and operational workforce support for corporates, hospitals, and NGOs.",
      accent: "from-blue-500 to-indigo-500",
      glowColor: "rgba(59, 130, 246, 0.15)",
      imageColor: "from-blue-50 to-indigo-100",
    },
    {
      icon: GraduationCap,
      title: "Educational Support",
      description: "Admission marketing, student counseling, institutional digital branding, and promotional lead generation pipelines.",
      accent: "from-purple-500 to-pink-500",
      glowColor: "rgba(168, 85, 247, 0.15)",
      imageColor: "from-purple-950 to-pink-950",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Enterprise-grade SEO, content marketing, search ads, social media management, and online lead acquisition.",
      accent: "from-pink-500 to-rose-500",
      glowColor: "rgba(236, 72, 153, 0.15)",
      imageColor: "from-pink-950 to-rose-950",
    },
    {
      icon: HeartPulse,
      title: "Healthcare Support",
      description: "Specialized clinical staffing, nurse recruitment, healthcare operational support, and awareness initiatives.",
      accent: "from-rose-500 to-red-500",
      glowColor: "rgba(244, 63, 94, 0.15)",
      imageColor: "from-rose-950 to-red-950",
    },
    {
      icon: Lightbulb,
      title: "Skill Development",
      description: "Employability workshops covering communication skills, IT literacy, office software administration, and professional conduct.",
      accent: "from-amber-500 to-orange-500",
      glowColor: "rgba(245, 158, 11, 0.15)",
      imageColor: "from-amber-950 to-orange-950",
    },
    {
      icon: MonitorCog,
      title: "Technology Solutions",
      description: "Custom web development, dashboard builds, API integrations, CRM setups, and workflows automation.",
      accent: "from-cyan-500 to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.15)",
      imageColor: "from-cyan-950 to-blue-950",
    },
    {
      icon: Building2,
      title: "Institutional Development",
      description: "Accreditation consulting, promotional strategy blueprints, digital tool implementation, and structural audits.",
      accent: "from-emerald-500 to-teal-500",
      glowColor: "rgba(16, 185, 129, 0.15)",
      imageColor: "from-emerald-950 to-teal-950",
    },
    {
      icon: Rocket,
      title: "Business Consulting",
      description: "Market entry analysis, corporate expansion advice, pricing strategies, branding audits, and launch plans.",
      accent: "from-teal-500 to-indigo-500",
      glowColor: "rgba(20, 184, 166, 0.15)",
      imageColor: "from-teal-950 to-indigo-950",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

      {/* Glow overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-[#0A66C2]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
              Corporate Offerings
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
            Integrated Business Services
            <span className="block bg-gradient-to-r from-[#0A66C2] via-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent mt-1.5">
              Under One Platform
            </span>
          </h2>

          <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
            RAINBOWAPR SERVICES delivers strategic, technology-driven, and fully-compliant operational support 
            designed to align with corporate and institutional objectives.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -6,
                boxShadow: `0 12px 30px -10px ${service.glowColor}`,
              }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg hover:shadow-2xl transition-all p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#0A66C2]"
            >
              {/* Neon border decoration */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accent} opacity-80`} />
              
              <div className="space-y-4">
                {/* Visual placeholder - modern gradient layout */}
                <div className={`relative h-36 w-full rounded-xl overflow-hidden bg-gradient-to-br ${service.imageColor} border border-slate-200 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500`}>
                  <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                  
                  {/* Decorative ambient nodes */}
                  <div className="absolute h-12 w-12 rounded-full bg-white/5 blur-md" />
                  
                  <div className={`relative p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-white shadow-xl flex items-center justify-center`}>
                    <service.icon className="h-6 w-6 text-[#0A66C2] group-hover:scale-110 transition-transform" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-slate-900 text-slate-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action button */}
              <div className="pt-4 border-t border-slate-200 mt-4 flex items-center justify-between">
                <Link href="/services" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A66C2] group-hover:text-[#084C9E] transition-colors uppercase tracking-wider">
                  Details
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Sparkles className="h-3 w-3 text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

            </motion.div>
          ))}
        </div>

        {/* View All Services CTA */}
        <div className="mt-16 text-center">
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(99, 102, 241, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A66C2] hover:bg-[#084C9E] px-8 py-3.5 font-bold text-sm text-white shadow-xl shadow-blue-300 cursor-pointer"
            >
              View Detailed Service Directory
              <ArrowRight size={16} />
            </motion.button>
          </Link>
        </div>

      </div>
    </section>
  );
}