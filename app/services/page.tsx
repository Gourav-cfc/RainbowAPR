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
    color: "from-blue-500 to-cyan-500",
    lightColor: "from-blue-100 to-cyan-100",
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
    color: "from-yellow-500 to-orange-500",
    lightColor: "from-yellow-100 to-orange-100",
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
    color: "from-green-500 to-emerald-500",
    lightColor: "from-green-100 to-emerald-100",
    iconColor: "text-green-600",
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
    color: "from-red-500 to-pink-500",
    lightColor: "from-red-100 to-pink-100",
    iconColor: "text-red-600",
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
    color: "from-purple-500 to-indigo-500",
    lightColor: "from-purple-100 to-indigo-100",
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
    color: "from-sky-500 to-blue-600",
    lightColor: "from-sky-100 to-blue-100",
    iconColor: "text-sky-600",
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
    color: "from-orange-500 to-red-500",
    lightColor: "from-orange-100 to-red-100",
    iconColor: "text-orange-600",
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
    color: "from-teal-500 to-green-500",
    lightColor: "from-teal-100 to-green-100",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-purple-200/30 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-600" />
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-700">
              What We Offer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-5 text-4xl font-extrabold text-slate-900 md:text-5xl"
          >
            Complete Business Support
            <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Under One Platform
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-4 max-w-2xl text-slate-600"
          >
            We provide integrated professional services for institutions, businesses,
            healthcare organizations, NGOs, and development projects across India.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200"
            >
              <div className="grid md:grid-cols-3">
                {/* Left - Icon & Title */}
                <div className={`bg-gradient-to-br ${service.lightColor} p-8 md:p-10`}>
                  <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} shadow-lg`}>
                    <service.icon size={32} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">{service.title}</h2>
                  <p className="mt-2 text-slate-600">{service.shortDesc}</p>
                  <div className="mt-6 hidden md:block">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Get This Service
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                {/* Right - Description & Features */}
                <div className="col-span-2 p-8 md:p-10">
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-500" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 md:hidden">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Get This Service
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Why Choose Us
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              Why Choose RAINBOWAPR?
            </h2>
            <p className="mt-2 text-slate-500">
              We combine expertise, technology, and ethical practices to deliver exceptional value
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                  <item.icon size={18} className="text-green-600" />
                </div>
                <span className="font-medium text-slate-700">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-center text-white md:p-12">
            <h2 className="text-2xl font-bold md:text-3xl">
              Ready to Transform Your Organization?
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-white/80">
              Let&apos;s discuss how our services can help your business grow.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-semibold text-purple-600 transition-all hover:shadow-lg"
              >
                Contact Us
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-6 py-2.5 font-semibold text-white transition-all hover:bg-white/20"
              >
                Get a Quote
              </Link>
            </div>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-white/70">
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>Quick Response</span>
              </div>
              <div className="flex items-center gap-1">
                <ShieldCheck size={14} />
                <span>Quality Assured</span>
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