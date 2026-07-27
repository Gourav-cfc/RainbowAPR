"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Target,
  ChevronRight,
  Sparkles,
  Users,
  GraduationCap,
  TrendingUp,
  Briefcase,
  CheckCircle,
} from "lucide-react";

export default function VisionMission() {
  const missionPoints = [
    { icon: Users, text: "Provide compliant, high-quality recruitment & staffing support." },
    { icon: GraduationCap, text: "Build brand value and promote quality enrollment for education institutions." },
    { icon: TrendingUp, text: "Equip organizations with web systems & lead-acquisition marketing." },
    { icon: Briefcase, text: "Create career pathways and skills training for regional youth." },
  ];

  return (
    <section className="relative py-24 bg-slate-50 bg-grid-pattern border-y border-slate-200/60">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Guiding Directives
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Corporate Vision & Mission
          </h2>
          
          <p className="text-slate-550 max-w-2xl mx-auto text-sm md:text-base font-light">
            Aligning our operations with long-term strategy and clear values
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-8 md:grid-cols-2 items-stretch">
          
          {/* Vision Card: Dark Slate/Indigo Theme */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-900 p-8 shadow-xl flex flex-col justify-between"
          >
            {/* Top accent glow line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            <div className="space-y-6">
              {/* Icon Box */}
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Eye className="h-7 w-7" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-extrabold text-white">
                  Our <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Vision</span>
                </h3>
                
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                  To establish RAINBOWAPR SERVICES as India&apos;s leading professional service firm, recognized 
                  for compliant manpower deployment, educational marketing systems, technology integration, 
                  and sustainable corporate support services nationwide.
                </p>
              </div>
            </div>
            
            {/* Large Decorative Icon Background */}
            <div className="absolute -bottom-6 -right-6 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
              <Eye className="h-32 w-32 text-white" />
            </div>
          </motion.div>

          {/* Mission Card: White/Purple Theme */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-8 shadow-xl flex flex-col justify-between"
          >
            {/* Top accent glow line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500" />
            
            <div className="space-y-6">
              {/* Icon Box */}
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 border border-purple-100 text-purple-600">
                <Target className="h-7 w-7" />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Our <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Mission</span>
                </h3>
                
                {/* Mission Points List */}
                <div className="space-y-3">
                  {missionPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <CheckCircle className="h-3 w-3" />
                      </div>
                      <span className="text-xs md:text-sm text-slate-650 font-light leading-snug">{point.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Large Decorative Icon Background */}
            <div className="absolute -bottom-6 -right-6 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
              <Target className="h-32 w-32 text-slate-900" />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}