'use client';

import { motion } from 'framer-motion';
import { Zap, Lock, Download, Sparkles, Clock, Palette } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant Generation',
    description: 'Get professional scripts in seconds, not hours',
  },
  {
    icon: Lock,
    title: 'Completely Free',
    description: 'No credit card, no sign-up, no hidden costs',
  },
  {
    icon: Download,
    title: 'Easy Export',
    description: 'Copy or download scripts as text files',
  },
  {
    icon: Palette,
    title: '5 Styles',
    description: 'Cinematic, Animated, Documentary, Minimalist & More',
  },
  {
    icon: Sparkles,
    title: 'AI Powered',
    description: 'Advanced algorithms create unique content',
  },
  {
    icon: Clock,
    title: 'Custom Duration',
    description: 'Scripts from 15 to 120 seconds',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Everything you need to create amazing video scripts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-cyan-500/10 hover:border-cyan-500/30 rounded-2xl transition-all hover:bg-gradient-to-br hover:from-slate-800/70 hover:to-slate-900/70"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all">
                  <Icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
