"use client";

import { motion } from "framer-motion";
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
} from "lucide-react";

const industries = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "Colleges, coaching institutes, technical institutes, training centers, and skill development academies.",
    color: "from-blue-500 to-cyan-500",
    lightColor: "from-blue-100 to-cyan-100",
    iconColor: "text-blue-600",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "Hospitals, clinics, healthcare projects, medical support organizations, and wellness centers.",
    color: "from-red-500 to-pink-500",
    lightColor: "from-red-100 to-pink-100",
    iconColor: "text-red-600",
  },
  {
    icon: Building2,
    title: "Corporate",
    description: "Small businesses, startups, service organizations, and established enterprises.",
    color: "from-purple-500 to-indigo-500",
    lightColor: "from-purple-100 to-indigo-100",
    iconColor: "text-purple-600",
  },
  {
    icon: HandHelping,
    title: "Social Sector",
    description: "NGOs, non-profits, rural development projects, and welfare organizations.",
    color: "from-orange-500 to-amber-500",
    lightColor: "from-orange-100 to-amber-100",
    iconColor: "text-orange-600",
  },
  {
    icon: Globe2,
    title: "Digital Business",
    description: "Online businesses, e-commerce platforms, educational portals, and lead generation agencies.",
    color: "from-emerald-500 to-teal-500",
    lightColor: "from-emerald-100 to-teal-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: Users,
    title: "Staffing & HR",
    description: "Recruitment agencies, staffing firms, and human resource consulting organizations.",
    color: "from-sky-500 to-blue-600",
    lightColor: "from-sky-100 to-blue-100",
    iconColor: "text-sky-600",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Industrial units, production facilities, and manufacturing enterprises.",
    color: "from-slate-500 to-gray-500",
    lightColor: "from-slate-100 to-gray-100",
    iconColor: "text-slate-600",
  },
  {
    icon: Landmark,
    title: "Government",
    description: "Government departments, public sector undertakings, and development projects.",
    color: "from-indigo-500 to-purple-500",
    lightColor: "from-indigo-100 to-purple-100",
    iconColor: "text-indigo-600",
  },
];

export default function IndustriesServed() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header - Simplified */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-6 w-1 rounded-full bg-blue-600" />
            <span className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Industries We Serve
            </span>
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Comprehensive Solutions For
            <span className="block text-blue-600 mt-1">
              Diverse Industry Sectors
            </span>
          </h2>
          
          <p className="mt-3 text-slate-600 max-w-2xl">
            We understand the unique challenges of different industries. Our tailored solutions
            help organizations across sectors achieve their goals efficiently.
          </p>
        </div>

        {/* Industries Grid - Clean Card Layout */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              {/* Icon */}
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${industry.lightColor}`}>
                <industry.icon size={18} className={industry.iconColor} />
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-slate-800">
                {industry.title}
              </h3>

              {/* Description */}
              <p className="mt-1 text-xs leading-relaxed text-slate-500 line-clamp-2">
                {industry.description}
              </p>

              {/* Learn More Link */}
              <div className="mt-3 flex items-center gap-1 text-xs font-medium text-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Learn More
                <ArrowRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note - Simple */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            <Briefcase className="inline h-3.5 w-3.5 mr-1" />
            Serving 150+ organizations across 8+ industry verticals
          </p>
        </div>
      </div>
    </section>
  );
}