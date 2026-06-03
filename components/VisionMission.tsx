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
} from "lucide-react";

const missionPoints = [
  { icon: Users, text: "Provide quality manpower services" },
  { icon: GraduationCap, text: "Support educational growth" },
  { icon: TrendingUp, text: "Empower organizations through digital marketing" },
  { icon: Briefcase, text: "Create employment opportunities" },
];

export default function VisionMission() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-8 bg-blue-300" />
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Our Guiding Principles
            </span>
            <div className="h-px w-8 bg-blue-300" />
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Vision & Mission
          </h2>
          
          <p className="mt-2 text-slate-500 max-w-2xl mx-auto text-sm">
            Driving our organization forward with clear purpose and direction
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-md transition-all duration-300 hover:shadow-xl"
          >
            {/* Decorative Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500" />
            
            {/* Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-indigo-100">
              <Eye className="h-7 w-7 text-purple-600" />
            </div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold text-slate-800">
              Our <span className="text-purple-600">Vision</span>
            </h3>
            
            {/* Description */}
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              To become a leading professional service organization in India, delivering 
              innovative business solutions, workforce management services, educational 
              support, digital transformation, and social development initiatives.
            </p>
            
            {/* Decorative Element */}
            <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Eye className="h-20 w-20" />
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-md transition-all duration-300 hover:shadow-xl"
          >
            {/* Decorative Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500" />
            
            {/* Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-red-100">
              <Target className="h-7 w-7 text-orange-600" />
            </div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold text-slate-800">
              Our <span className="text-orange-600">Mission</span>
            </h3>
            
            {/* Mission Points List */}
            <div className="mt-4 space-y-3">
              {missionPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100">
                    <ChevronRight className="h-3 w-3 text-orange-600" />
                  </div>
                  <span className="text-sm text-slate-600">{point.text}</span>
                </motion.div>
              ))}
            </div>
            
            {/* Decorative Element */}
            <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Target className="h-20 w-20" />
            </div>
          </motion.div>
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm border border-slate-200">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            <span className="text-xs text-slate-600">
              Committed to excellence since 2020
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}