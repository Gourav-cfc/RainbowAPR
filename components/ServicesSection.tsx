"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Manpower Solutions",
    description: "Professional staffing, recruitment and workforce support for institutions, hospitals, NGOs and businesses.",
    color: "from-blue-500 to-cyan-500",
    lightColor: "from-blue-100 to-cyan-100",
    image: "/images/manpower.webp",
    imageAlt: "Manpower Solutions",
  },
  {
    icon: GraduationCap,
    title: "Educational Support",
    description: "Admission promotion, student counseling, institutional branding and educational lead generation.",
    color: "from-yellow-500 to-orange-500",
    lightColor: "from-yellow-100 to-orange-100",
    image: "/images/education.webp",
    imageAlt: "Educational Support",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "SEO, social media marketing, Google Ads, content creation and online brand promotion.",
    color: "from-green-500 to-emerald-500",
    lightColor: "from-green-100 to-emerald-100",
    image: "/images/digital-marketing.jpg",
    imageAlt: "Digital Marketing",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Support",
    description: "Healthcare staffing, patient support, awareness campaigns and hospital operational assistance.",
    color: "from-red-500 to-pink-500",
    lightColor: "from-red-100 to-pink-100",
    image: "/images/healthcare.jpg",
    imageAlt: "Healthcare Support",
  },
  {
    icon: Lightbulb,
    title: "Skill Development",
    description: "Training programs for computer literacy, communication skills, office administration and employability.",
    color: "from-purple-500 to-indigo-500",
    lightColor: "from-purple-100 to-indigo-100",
    image: "/images/skill-development.jpg",
    imageAlt: "Skill Development",
  },
  {
    icon: MonitorCog,
    title: "Technology Solutions",
    description: "Website development, CRM support, lead management systems, automation and digital tools.",
    color: "from-sky-500 to-blue-600",
    lightColor: "from-sky-100 to-blue-100",
    image: "/images/technology.jpg",
    imageAlt: "Technology Solutions",
  },
  {
    icon: Building2,
    title: "Institutional Development",
    description: "Branding, promotional strategy, operational planning, student engagement and digital transformation.",
    color: "from-orange-500 to-red-500",
    lightColor: "from-orange-100 to-red-100",
    image: "/images/institutional.png",
    imageAlt: "Institutional Development",
  },
  {
    icon: Rocket,
    title: "Business Consulting",
    description: "Startup guidance, marketing strategy, business planning, service expansion and growth consulting.",
    color: "from-teal-500 to-green-500",
    lightColor: "from-teal-100 to-green-100",
    image: "/images/consulting.jpg",
    imageAlt: "Business Consulting",
  },
];
const floatingElements = [
  { duration: 4.2, delay: 0.5 },
  { duration: 5.8, delay: 1.2 },
  { duration: 6.4, delay: 0.8 },
  { duration: 4.9, delay: 2.1 },
  { duration: 7.1, delay: 1.5 },
];
export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 py-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-purple-200/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-100/20 blur-3xl" />
        
        {/* Floating Particles */}
       {floatingElements.map((item, i) => (
  <motion.div
    key={i}
    animate={{
      y: [-20, 20, -20],
    }}
    transition={{
      duration: item.duration,
      repeat: Infinity,
      ease: "easeInOut",
      delay: item.delay,
    }}
  />
))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-700">
              What We Offer
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Complete Business Support
            <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent mt-2">
              Under One Platform
            </span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            We provide integrated professional services for institutions,
            businesses, healthcare organizations, NGOs and development projects.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Hover Gradient Background */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition duration-500 bg-gradient-to-br ${service.color}`}
              />

              {/* Service Image */}
              <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                {/* Fallback colored background if image not available */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.lightColor} opacity-50`} />
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback: hide image and show icon instead
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement('div');
                      fallback.className = `absolute inset-0 flex items-center justify-center bg-gradient-to-br ${service.lightColor}`;
                      const icon = document.createElement('div');
                      icon.className = `p-4 rounded-2xl bg-white/80 shadow-lg`;
                      parent.appendChild(fallback);
                      fallback.appendChild(icon);
                    }
                  }}
                />
                {/* Icon Overlay */}
                <div className="absolute bottom-3 left-3 z-20">
                  <div className={`p-2 rounded-xl bg-white/90 backdrop-blur-sm shadow-md`}>
                    <service.icon size={20} className={`bg-gradient-to-br ${service.color} bg-clip-text text-transparent`} style={{ color: service.color.split(' ')[1] }} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-800">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-3">
                  {service.description}
                </p>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: service.color.split(' ')[1]?.replace('from-', '').replace(/-500/g, '-600') }}
                >
                  Learn More
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </motion.div>
              </div>

              {/* Bottom Gradient Border */}
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </motion.div>
          ))}
        </div>

        {/* View All Services CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <motion.a
            href="/services"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3.5 font-semibold text-white shadow-md shadow-purple-200 transition-all duration-300 hover:shadow-lg hover:shadow-purple-300"
          >
            View All Services
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}