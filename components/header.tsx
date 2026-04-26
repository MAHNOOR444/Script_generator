'use client';

import { motion } from 'framer-motion';
import { Film } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-b from-slate-950/80 to-slate-950/0 backdrop-blur-md border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              ScriptAI
            </h1>
            <p className="text-xs text-slate-400">AI Video Scripts</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <a href="#features" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium">
            Features
          </a>
          <a href="#generator" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium">
            Create
          </a>
        </motion.div>
      </div>
    </header>
  );
}
