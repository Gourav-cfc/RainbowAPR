"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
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
  CheckCircle,
  Sparkles,
  Briefcase,
  Globe2,
  ShieldCheck,
  Clock,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Users,
    title: "Manpower & Staffing Solutions",
    shortDesc: "Professional staffing and workforce support",
    description: "We provide comprehensive workforce solutions including recruitment, staffing, and HR support for hospitals, educational institutions, NGOs, and corporate organizations. Our flexible staffing models ensure timely deployment of skilled professionals.",
    features: [
      "Recruitment Services",
      "Staffing Solutions",
      "Administrative Support Staff",
      "Technical Workforce",
      "Healthcare Support Workforce",
      "Project-Based Hiring",
    ],
    iconBg: "bg-blue-50 border-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: GraduationCap,
    title: "Educational Support Services",
    shortDesc: "Empowering educational institutions",
    description: "We assist educational institutions in increasing student admissions through digital and offline promotion strategies. Our services include admission promotion, student counseling, institutional branding, and lead generation systems.",
    features: [
      "Admission Promotion",
      "Student Counseling Support",
      "Institutional Branding",
      "Social Media Promotion",
      "Website Promotion",
      "Lead Generation",
    ],
    iconBg: "bg-orange-50 border-orange-100",
    iconColor: "text-orange-600",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing & Branding",
    shortDesc: "Transform your online presence",
    description: "Our digital marketing services help businesses improve online visibility, generate leads, and build strong brand identity. We specialize in social media marketing, SEO, Google Ads, content creation, and online reputation management.",
    features: [
      "Social Media Marketing",
      "Search Engine Optimization (SEO)",
      "Google Business Profile",
      "Paid Advertisement Services",
      "Content Creation",
      "Email Marketing",
    ],
    iconBg: "bg-emerald-50 border-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Support Services",
    shortDesc: "Supporting healthcare excellence",
    description: "We provide operational assistance and manpower support for healthcare projects and social welfare activities. Our services include beneficiary support, healthcare awareness campaigns, hospital staffing, and patient assistance programs.",
    features: [
      "Beneficiary Support Services",
      "Healthcare Awareness Campaigns",
      "Hospital Operational Support",
      "Ayushman Bharat Support",
      "Patient Assistance Programs",
      "Healthcare Staffing",
    ],
    iconBg: "bg-rose-50 border-rose-100",
    iconColor: "text-rose-600",
  },
  {
    icon: Lightbulb,
    title: "Skill Development Programs",
    shortDesc: "Building future-ready workforce",
    description: "We recognize the importance of skill development for employment generation and economic growth. Our training programs focus on computer literacy, digital marketing, office administration, healthcare support, and entrepreneurship awareness.",
    features: [
      "Computer Literacy",
      "Digital Marketing Training",
      "Office Administration",
      "Healthcare Support Training",
      "Communication Skills",
      "Entrepreneurship Awareness",
    ],
    iconBg: "bg-purple-50 border-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: MonitorCog,
    title: "IT & Technology Solutions",
    shortDesc: "Technology-driven business support",
    description: "We provide technology-enabled solutions including CRM support systems, website development, online inquiry systems, data management, and digital communication tools to improve operational efficiency and service quality.",
    features: [
      "CRM Support Systems",
      "Website Development",
      "Online Inquiry Systems",
      "Data Management Support",
      "Digital Communication Tools",
      "Institutional Automation",
    ],
    iconBg: "bg-indigo-50 border-indigo-100",
    iconColor: "text-indigo-600",
  },
  {
    icon: Building2,
    title: "Institutional Development",
    shortDesc: "Comprehensive institutional growth",
    description: "We support institutions in operational growth and development through branding, promotional strategies, operational planning, digital transformation, workforce support, and community outreach programs.",
    features: [
      "Branding Development",
      "Admission Support",
      "Promotional Strategy",
      "Operational Planning",
      "Digital Transformation",
      "Community Outreach",
    ],
    iconBg: "bg-pink-50 border-pink-100",
    iconColor: "text-pink-600",
  },
  {
    icon: Rocket,
    title: "Business Consulting",
    shortDesc: "Strategic business guidance",
    description: "Our consulting services help organizations and entrepreneurs with business strategy, startup guidance, marketing strategy, operational planning, digital business development, and service expansion planning.",
    features: [
      "Business Strategy",
      "Startup Guidance",
      "Marketing Strategy",
      "Operational Planning",
      "Digital Business Development",
      "Service Expansion Planning",
    ],
    iconBg: "bg-teal-50 border-teal-100",
    iconColor: "text-teal-600",
  },
];

const whyChooseUs = [
  { text: "Multi-Sector Expertise", icon: Briefcase },
  { text: "Professional Management", icon: ShieldCheck },
  { text: "Technology-Driven Solutions", icon: MonitorCog },
  { text: "Client-Focused Approach", icon: Users },
  { text: "Nationwide Expansion Vision", icon: Globe2 },
  { text: "Ethical Business Practices", icon: CheckCircle },
];

export default function ServicesPage() {
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-slate-50 pt-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-indigo-200/40 blur-[100px]" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-purple-200/40 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 backdrop-blur-md px-4 py-1.5 shadow-sm shadow-indigo-100"
          >
            <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              What We Offer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl tracking-tight"
          >
            Complete Business Support
            <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Under One Platform
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-6 max-w-2xl text-slate-600 text-lg"
          >
            We provide integrated professional services for institutions, businesses,
            healthcare organizations, NGOs, and development projects across India.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="space-y-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-200"
            >
              <div className="grid md:grid-cols-3">
                {/* Left - Icon & Title */}
                <div className="bg-slate-50/80 border-r border-slate-100 p-8 md:p-10">
                  <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border ${service.iconBg} shadow-sm`}>
                    <service.icon size={28} className={service.iconColor} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">{service.title}</h2>
                  <p className="mt-3 text-slate-500 text-sm font-medium">{service.shortDesc}</p>
                  <div className="mt-8 hidden md:block">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm group"
                    >
                      Get This Service
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Right - Description & Features */}
                <div className="col-span-2 p-8 md:p-10 bg-white">
                  <p className="text-slate-600 leading-relaxed text-base">
                    {service.description}
                  </p>
                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100">
                          <CheckCircle size={14} className="text-emerald-600" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 md:hidden">
                    <Link
                      href="/contact"
                      className="inline-flex w-full justify-center items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
                    >
                      Get This Service
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative bg-white py-20 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 shadow-sm">
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Why Choose Us
              </span>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Choose RAINBOWAPR?
            </h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              We combine expertise, technology, and ethical practices to deliver exceptional value and reliable business support.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/50 p-5 shadow-sm hover:shadow-md hover:bg-white transition-all"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-50 border border-indigo-100">
                  <item.icon size={20} className="text-indigo-600" />
                </div>
                <span className="font-semibold text-slate-800">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-10 text-center text-white shadow-xl md:p-16">
            
            {/* Background graphic elements */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Ready to Transform Your Organization?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-indigo-100 text-lg">
                Let&apos;s discuss how our tailored services can help your business streamline operations and grow.
              </p>
              
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-bold text-indigo-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  Contact Us
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/get-quote"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
                >
                  Get a Quote
                </Link>
              </div>
              
              <div className="mt-8 flex items-center justify-center gap-6 text-sm font-medium text-indigo-100">
                <div className="flex items-center gap-1.5">
                  <Clock size={16} />
                  <span>Quick Response</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={16} />
                  <span>Quality Assured</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
    <Footer/>
    </>
  );
}