"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Users,
  GraduationCap,
  Calendar,
  TrendingUp,
  Award,
  Briefcase,
  Heart,
  CheckCircle,
  Sparkles,
  ShieldCheck,
  Globe2,
  Target,
  Eye,
  Handshake,
  Rocket,
  ArrowRight,
  Clock,
  Mail,
  Phone,
  Lightbulb,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stats = [
  {
    icon: Building2,
    value: "150+",
    label: "Enterprise Partners",
    description: "Trusted by leading organizations",
    color: "from-purple-500 to-indigo-500",
    lightColor: "from-purple-100 to-indigo-100",
  },
  {
    icon: Users,
    value: "500+",
    label: "Skilled Professionals",
    description: "Expert workforce deployed",
    color: "from-blue-500 to-cyan-500",
    lightColor: "from-blue-100 to-cyan-100",
  },
  {
    icon: GraduationCap,
    value: "80+",
    label: "Institutions Served",
    description: "Educational & training partners",
    color: "from-emerald-500 to-teal-500",
    lightColor: "from-emerald-100 to-teal-100",
  },
  {
    icon: Calendar,
    value: "2020",
    label: "Year Established",
    description: "Innovation since inception",
    color: "from-orange-500 to-red-500",
    lightColor: "from-orange-100 to-red-100",
  },
];

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Professionalism",
    description: "Maintaining high standards in every service and operational activity.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Conducting business with honesty, ethics, and transparency.",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Lightbulb, // Using Lightbulb for Innovation
    title: "Innovation",
    description: "Adopting modern technologies and creative solutions.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Target,
    title: "Commitment",
    description: "Delivering services with dedication and responsibility.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Users,
    title: "Client Satisfaction",
    description: "Focusing on customer needs and expectations.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Award,
    title: "Quality Service",
    description: "Ensuring consistent service excellence.",
    color: "from-teal-500 to-green-500",
  },
];

const milestones = [
  { year: "2020", title: "Company Founded", description: "RAINBOWAPR SERVICES established as OPC Private Limited" },
  { year: "2021", title: "First Expansion", description: "Expanded services to educational sector" },
  { year: "2022", title: "Digital Growth", description: "Launched comprehensive digital marketing services" },
  { year: "2023", title: "Healthcare Initiative", description: "Started healthcare support services" },
  { year: "2024", title: "PAN India Vision", description: "Expansion across multiple states" },
];

const leadershipPrinciples = [
  "Integrity",
  "Commitment",
  "Innovation",
  "Teamwork",
  "Client Satisfaction",
  "Social Responsibility",
];

export default function AboutPage() {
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
              About RAINBOWAPR
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-5 text-4xl font-extrabold text-slate-900 md:text-5xl"
          >
            Building Professional Growth Through
            <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Integrated Business Services
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-4 max-w-2xl text-slate-600"
          >
            RAINBOWAPR SERVICES (OPC) PRIVATE LIMITED is a professionally managed Indian organization 
            committed to delivering innovative, reliable, and growth-oriented services across multiple sectors.
          </motion.p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-800">Company Introduction</h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-purple-600 to-blue-600" />
            <p className="mt-6 text-slate-600 leading-relaxed">
              RAINBOWAPR SERVICES (OPC) PRIVATE LIMITED is incorporated under the Companies Act, 2013 
              as a One Person Company (OPC). The organization is registered with the Registrar of Companies (ROC), 
              Mumbai, Maharashtra.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              The company operates as a multi-service professional organization focusing on workforce solutions, 
              digital promotion, institutional development, educational support, healthcare assistance, 
              and social project implementation.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              The organization was established with the vision of empowering institutions and businesses through 
              professional services, technology-driven systems, and strategic operational support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                ISO Certified
              </div>
              <div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                Fastest Growing
              </div>
              <div className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                PAN India Presence
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-purple-200 via-blue-200 to-cyan-200 blur-xl opacity-70" />
            <div className="relative rounded-3xl bg-white p-8 shadow-xl border border-slate-200">
              <div className="flex justify-center">
                <Image
                  src="/images/logo.png"
                  alt="RAINBOWAPR Logo"
                  width={200}
                  height={200}
                  className="object-contain"
                />
              </div>
              <div className="mt-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white">
                <p className="text-xs uppercase tracking-wider text-slate-400">Corporate Identity</p>
                <h3 className="mt-2 text-xl font-bold">RAINBOWAPR SERVICES</h3>
                <p className="mt-3 text-sm text-slate-300">
                  CIN: U74999MH2020OPC346775 | Registered in Maharashtra, India
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Nature of Business: Professional Services & Business Support Solutions
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-800">Company Highlights</h2>
            <p className="mt-2 text-slate-500">Our journey in numbers</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="rounded-xl bg-gradient-to-br from-slate-50 to-white p-6 text-center shadow-md border border-slate-200"
              >
                <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.lightColor}`}>
                  <stat.icon size={22} className="text-slate-700" />
                </div>
                <div className="text-3xl font-extrabold text-slate-800">{stat.value}</div>
                <div className="mt-1 font-semibold text-slate-700">{stat.label}</div>
                <div className="mt-1 text-xs text-slate-500">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white p-8 shadow-lg border border-slate-200"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-indigo-100">
                <Eye className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Our Vision</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To become a leading professional service organization in India by delivering innovative 
                business solutions, workforce management services, educational support, digital transformation, 
                and social development initiatives.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white p-8 shadow-lg border border-slate-200"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-red-100">
                <Target className="h-7 w-7 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Our Mission</h3>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-slate-600">Provide quality manpower and staffing services</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-slate-600">Support educational and institutional growth</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-slate-600">Empower organizations through digital marketing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-slate-600">Create employment and skill development opportunities</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-800">Our Core Values</h2>
            <p className="mt-2 text-slate-500">The principles that guide everything we do</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="rounded-xl bg-white p-6 text-center shadow-md border border-slate-200 hover:shadow-lg transition-shadow"
              >
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${value.color} bg-opacity-10`}>
                  <value.icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Milestones */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-800">Our Journey</h2>
            <p className="mt-2 text-slate-500">Key milestones along the way</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-purple-300 to-blue-300 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 md:p-6">
                    <div className="rounded-xl bg-white p-6 shadow-md border border-slate-200">
                      <div className="inline-flex rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 text-xs font-bold text-white">
                        {milestone.year}
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-slate-800">{milestone.title}</h3>
                      <p className="mt-2 text-slate-500">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block w-8"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Principles */}
      <section className="relative bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-800">Leadership Philosophy</h2>
              <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-purple-600 to-blue-600" />
              <p className="mt-6 text-slate-600 leading-relaxed">
                The company is guided by visionary leadership committed to organizational growth, 
                social contribution, and professional excellence. Our leadership focuses on business 
                development, institutional collaboration, workforce empowerment, technology adoption, 
                and client relationship management.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {leadershipPrinciples.map((principle, idx) => (
                  <span key={idx} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                    {principle}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-gradient-to-br from-purple-50 to-blue-50 p-8 border border-purple-100"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md">
                  <Handshake className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Commitment to Excellence</h3>
                  <p className="mt-2 text-slate-600">
                    We believe that sustainable business growth is possible only when organizations 
                    create value for clients, employees, and society.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md">
                  <Rocket className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Future Ready</h3>
                  <p className="mt-2 text-slate-600">
                    Continuously adapting to market changes, technology trends, and client requirements 
                    to remain competitive and future-ready.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-center text-white md:p-12">
            <h2 className="text-2xl font-bold md:text-3xl">Ready to Grow With RAINBOWAPR?</h2>
            <p className="mx-auto mt-2 max-w-lg text-white/80">
              Let&apos;s discuss how our professional services can help your organization achieve its goals.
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
          </div>
        </div>
      </section>
    </div>
    <Footer/>
  </>
  );
}