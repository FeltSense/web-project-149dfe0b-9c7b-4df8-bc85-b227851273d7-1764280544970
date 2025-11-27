'use client'

import { motion } from 'framer-motion'
import { Dumbbell, Users, Heart, Zap } from 'lucide-react'

const features = [
  {
    icon: Dumbbell,
    title: 'Personal Training',
    description: 'One-on-one sessions with certified trainers who design custom workout plans tailored to your goals. Transform your body in 12 weeks.',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'High-energy HIIT, yoga, spin, and strength classes. 50+ weekly sessions to fit your schedule.',
  },
  {
    icon: Heart,
    title: 'Nutrition Coaching',
    description: 'Meal plans and macro tracking to fuel your gains.',
  },
  {
    icon: Zap,
    title: 'Recovery Zone',
    description: 'Saunas, cold plunge pools, and massage therapy. Because recovery is where the magic happens.',
  },
];

export default function Services() {
  return (
    <motion.section
      id="services"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Everything You Need to <span className="text-orange-600">Crush Your Goals</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            World-class equipment. Expert trainers. A community that pushes you forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* First Card - Spans 2 columns */}
          <div className="md:col-span-2 bg-orange-50 rounded-3xl p-8 min-h-[300px] flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-orange-600/10 flex items-center justify-center mb-6">
                <Dumbbell className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">{features[0].title}</h3>
              <p className="text-slate-500 text-lg">{features[0].description}</p>
            </div>
            <a href="#contact" className="inline-flex mt-6 text-orange-600 font-semibold hover:text-orange-700 transition-colors">
              Book a Session →
            </a>
          </div>

          {/* Second Card - Single column, tall */}
          <div className="bg-slate-50 rounded-3xl p-6 min-h-[300px] flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-orange-600/10 flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3">{features[1].title}</h3>
              <p className="text-slate-500">{features[1].description}</p>
            </div>
          </div>

          {/* Third Card - Smaller */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">{features[2].title}</h3>
            <p className="text-slate-500">{features[2].description}</p>
          </div>

          {/* Fourth Card - Spans 2 columns, dark */}
          <div className="md:col-span-2 bg-slate-900 text-white rounded-3xl p-8 min-h-[200px]">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-lime-400/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-7 h-7 text-lime-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight mb-2">{features[3].title}</h3>
                <p className="text-slate-400 text-lg">{features[3].description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
