'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'Lost 45 lbs in 6 months',
    image: 'https://i.pravatar.cc/150?img=12',
    quote: 'FitPulse completely transformed my approach to fitness. The trainers pushed me beyond what I thought possible.',
  },
  {
    name: 'Sarah Williams',
    role: 'Marathon Runner',
    image: 'https://i.pravatar.cc/150?img=23',
    quote: 'From couch potato to completing my first marathon. The community here is unmatched.',
  },
  {
    name: 'David Rodriguez',
    role: 'Gained 20 lbs muscle',
    image: 'https://i.pravatar.cc/150?img=53',
    quote: 'Best investment I ever made. The personalized programs and state-of-the-art equipment are game changers.',
  },
];

export default function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-slate-50 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold uppercase tracking-wider text-sm">Success Stories</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mt-4">
            Real Results. Real People.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                {/* Video thumbnail style header */}
                <div className="relative h-48 bg-slate-900 overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center group-hover:bg-orange-700 transition-colors duration-300 shadow-lg">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  {/* Duration badge */}
                  <div className="absolute bottom-3 right-3 bg-slate-900/80 text-white text-xs px-2 py-1 rounded">
                    2:30
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden relative">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{testimonial.name}</p>
                      <p className="text-orange-600 text-sm font-medium">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
