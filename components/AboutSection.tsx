"use client";
import { motion } from "framer-motion";
import Image from "next/image";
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
} from "lucide-react";

const points = [
  "Professional Services & Business Support Solutions",
  "Manpower, Education, Digital Marketing & Healthcare Support",
  "Technology-driven systems and modern operational support",
  "Client-focused, ethical and transparent service delivery",
];

const cards = [
  {
    icon: Building2,
    title: "OPC Private Limited",
    text: "Registered as a One Person Company under the Companies Act, 2013.",
    color: "from-purple-100 to-indigo-100",
    iconColor: "text-purple-600",
  },
  {
    icon: ShieldCheck,
    title: "Legal Compliance",
    text: "Maintains documentation, transparency and professional standards.",
    color: "from-blue-100 to-cyan-100",
    iconColor: "text-blue-600",
  },
  {
    icon: Target,
    title: "Growth Focused",
    text: "Helping organizations improve visibility, operations and service delivery.",
    color: "from-emerald-100 to-teal-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: Handshake,
    title: "Long-Term Support",
    text: "Building strong partnerships with institutions, businesses and NGOs.",
    color: "from-orange-100 to-amber-100",
    iconColor: "text-orange-600",
  },
];

const trustBadges = [
  { icon: TrendingUp, label: "Fastest Growing", value: "2024" },
  { icon: Award, label: "ISO Certified", value: "9001:2024" },
  { icon: Building2, label: "PAN India", value: "Presence" },
];
const floatingElements = [
  { duration: 4.2, delay: 0.5 },
  { duration: 5.8, delay: 1.2 },
  { duration: 6.4, delay: 0.8 },
  { duration: 4.9, delay: 2.1 },
  { duration: 7.1, delay: 1.5 },
];
export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 py-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-purple-200/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-100/20 blur-3xl" />
        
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
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left Image Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Animated Gradient Border */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-purple-200 via-blue-200 to-cyan-200 blur-xl opacity-70 animate-pulse" />
            
            <div className="relative rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm p-8 shadow-xl">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 blur-md opacity-30" />
                  <Image
                    src="/images/logo.png"
                    alt="RAINBOWAPR Logo"
                    width={260}
                    height={260}
                    className="relative object-contain"
                  />
                </div>
              </div>

              {/* Corporate Identity Card */}
              <div className="mt-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white shadow-lg">
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Corporate Identity
                </p>
                <h3 className="mt-2 text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  RAINBOWAPR SERVICES
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  A multi-service professional organization focused on
                  workforce solutions, education support, digital growth,
                  healthcare assistance and social development.
                </p>
                
                {/* CIN Number */}
                <div className="mt-4 pt-3 border-t border-slate-700">
                  <p className="text-xs text-slate-400">
                    <span className="font-semibold">CIN:</span> U74999MH2020OPC346775
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
          >
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                About RAINBOWAPR
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Building Professional Growth Through
              <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent mt-2">
                Integrated Business Services
              </span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              RAINBOWAPR SERVICES (OPC) PRIVATE LIMITED is a professionally
              managed Indian organization committed to delivering innovative,
              reliable and growth-oriented services across manpower solutions,
              educational support, digital marketing, healthcare support,
              institutional development and social welfare initiatives.
            </p>

            {/* Key Points */}
            <div className="mt-8 space-y-3">
              {points.map((point, idx) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-slate-700">{point}</p>
                </motion.div>
              ))}
            </div>

            {/* Info Cards Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${card.color}`}>
                    <card.icon size={20} className={card.iconColor} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {card.text}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap gap-4">
              {trustBadges.map((badge, idx) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm"
                >
                  <badge.icon className="w-3.5 h-3.5 text-blue-500" />
                  <span className="text-xs font-medium text-slate-600">
                    {badge.label}: <span className="text-slate-800 font-semibold">{badge.value}</span>
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href="/about"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-purple-200 transition-all duration-300 hover:shadow-lg hover:shadow-purple-300"
            >
              Learn More About Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}