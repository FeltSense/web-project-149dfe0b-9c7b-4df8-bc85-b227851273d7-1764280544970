'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, Users, Trophy } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Active Members' },
    { icon: Trophy, value: '500+', label: 'Transformations' },
    { icon: Zap, value: '50+', label: 'Expert Trainers' },
  ];

  return (
    <section className="relative bg-slate-950 min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Gym interior with modern equipment"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-slate-950/60" />
      </div>

      {/* Accent Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 md:py-40 w-full">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-full px-5 py-2 mb-8"
          >
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-slate-300 text-sm font-medium">
              Now Open 24/7 — No Excuses
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white mb-6"
          >
            Train Hard.{' '}
            <span className="text-orange-600">Transform</span>{' '}
            Your Body.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
          >
            Join FitPulse Gym and unlock your full potential. World-class equipment, 
            expert trainers, and a community that pushes you to be your best.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="#contact"
              className="group bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#pricing"
              className="border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 w-full sm:w-auto text-center"
            >
              View Pricing
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6 flex flex-col items-center"
              >
                <div className="w-12 h-12 bg-orange-600/20 rounded-xl flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-slate-400 text-sm mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  )
}
