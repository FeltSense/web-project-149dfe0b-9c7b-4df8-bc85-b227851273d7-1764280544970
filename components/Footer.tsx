'use client';

import { motion } from 'framer-motion';
import { Dumbbell, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react';

const quickLinks = [
  { name: 'Programs', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const programs = [
  { name: 'Strength Training', href: '#services' },
  { name: 'HIIT Classes', href: '#services' },
  { name: 'Personal Training', href: '#services' },
  { name: 'Nutrition Coaching', href: '#services' },
];

const socials = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Youtube', icon: Youtube, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 md:p-12 mb-16 border border-slate-800"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-lime-400/10 rounded-full blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-[1.1] text-white mb-3">
                Ready to Transform Your Body?
              </h3>
              <p className="text-slate-400 text-lg">
                Start your 7-day free trial today. No commitment required.
              </p>
            </div>
            <a
              href="#contact"
              className="group flex items-center gap-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-slate-800">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                FitPulse <span className="text-orange-600">Gym</span>
              </span>
            </a>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Push harder. Get stronger. Transform your life with elite training and a community that never quits.
            </p>
            <div className="flex items-center gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-orange-600 rounded-full transition-colors duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold text-lg mb-6">Programs</h4>
            <ul className="space-y-4">
              {programs.map((program) => (
                <li key={program.name}>
                  <a
                    href={program.href}
                    className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-orange-600 rounded-full transition-colors duration-300" />
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#contact"
                  className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-start gap-3 group"
                >
                  <MapPin className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>123 Fitness Avenue<br />New York, NY 10001</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-3"
                >
                  <Phone className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  (123) 456-7890
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@fitpulsegym.com"
                  className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-3"
                >
                  <Mail className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  info@fitpulsegym.com
                </a>
              </li>
            </ul>

            {/* Hours Badge */}
            <div className="mt-6 inline-flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700">
              <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
              <span className="text-slate-300 text-sm">Open 5AM - 11PM Daily</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} FitPulse Gym. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-orange-600 text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-500 hover:text-orange-600 text-sm transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-slate-500 hover:text-orange-600 text-sm transition-colors duration-300">
              Membership Agreement
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
