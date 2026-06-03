"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Globe2,
  Briefcase,
  Cpu,
  HeartHandshake,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const reasons = [
  {
    icon: Briefcase,
    title: "Multi-Sector Expertise",
    description: "Experience across education, healthcare, digital marketing, and workforce management sectors.",
    color: "from-purple-500 to-indigo-500",
    lightColor: "from-purple-100 to-indigo-100",
    iconColor: "text-purple-600",
  },
  {
    icon: ShieldCheck,
    title: "Professional Management",
    description: "Systematic, organized operational processes with high professional standards.",
    color: "from-blue-500 to-cyan-500",
    lightColor: "from-blue-100 to-cyan-100",
    iconColor: "text-blue-600",
  },
  {
    icon: Cpu,
    title: "Technology Driven",
    description: "Modern digital systems, CRM tools, automation and operational efficiency.",
    color: "from-emerald-500 to-teal-500",
    lightColor: "from-emerald-100 to-teal-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: HeartHandshake,
    title: "Client Focused",
    description: "Customized solutions tailored to meet specific client requirements and goals.",
    color: "from-red-500 to-orange-500",
    lightColor: "from-red-100 to-orange-100",
    iconColor: "text-red-600",
  },
  {
    icon: Globe2,
    title: "Nationwide Expansion Vision",
    description: "Strategic growth plans to serve clients across multiple regions of India.",
    color: "from-indigo-500 to-purple-500",
    lightColor: "from-indigo-100 to-purple-100",
    iconColor: "text-indigo-600",
  },
  {
    icon: TrendingUp,
    title: "Ethical Business Practices",
    description: "Transparency, integrity, and responsible service delivery in all operations.",
    color: "from-green-500 to-emerald-500",
    lightColor: "from-green-100 to-emerald-100",
    iconColor: "text-green-600",
  },
];

const additionalFeatures = [
  "ISO Certified Quality Standards",
  "PAN India Service Reach",
  "99% Client Retention Rate",
  "24/7 Customer Support",
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 py-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-purple-200/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-100/20 blur-3xl" />
        
        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
            initial={{ opacity: 0.2 }}
            animate={{
              y: [-20, 30, -20],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            style={{
              left: `${(i * 17) * 100}%`,
              top: `${(i * 23) * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
          >
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                Why Choose Us
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Why Choose
              <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                RAINBOWAPR?
              </span>
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We combine professional expertise, innovative technology, and ethical practices
              to deliver exceptional value to our clients. Here&apos;s why leading organizations
              trust RAINBOWAPR for their business support needs.
            </p>

            {/* Reasons Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 4 }}
                  className="group flex items-start gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-white/60"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${reason.lightColor}`}>
                    <reason.icon size={18} className={reason.iconColor} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {reason.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Features */}
            <div className="mt-8 flex flex-wrap gap-3">
              {additionalFeatures.map((feature, idx) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 shadow-sm"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                  <span className="text-xs font-medium text-slate-600">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href="/contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-purple-200 transition-all duration-300 hover:shadow-lg hover:shadow-purple-300"
            >
              Partner With Us
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          {/* Right Side - Illustration / Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Animated Border Effect */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-purple-200 via-blue-200 to-cyan-200 blur-xl opacity-70 animate-pulse" />
            
            <div className="relative rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-200 p-8 shadow-xl">
              {/* Quote or Testimonial */}
              <div className="mb-6 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 to-blue-100">
                  <ShieldCheck className="h-8 w-8 text-purple-600" />
                </div>
              </div>

              <blockquote className="text-center">
                <p className="text-lg font-medium italic text-slate-700">
                  &quot;Your trusted partner for sustainable business growth and professional excellence.&quot;
                </p>
                <footer className="mt-4">
                  <div className="font-semibold text-slate-900">RAINBOWAPR SERVICES</div>
                  <div className="text-sm text-slate-500">OPC Private Limited</div>
                </footer>
              </blockquote>

              {/* Stats Row */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">5+</div>
                  <div className="text-xs text-slate-500">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">150+</div>
                  <div className="text-xs text-slate-500">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">8+</div>
                  <div className="text-xs text-slate-500">Service Verticals</div>
                </div>
              </div>

              {/* Trust Badge Row */}
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-600">ISO</span>
                  </div>
                  <span className="text-xs text-slate-500">Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <Globe2 className="h-4 w-4 text-slate-600" />
                  </div>
                  <span className="text-xs text-slate-500">PAN India</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-slate-600" />
                  </div>
                  <span className="text-xs text-slate-500">Fastest Growing</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}