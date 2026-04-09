import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-secondary text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-secondary"></span>
            </span>
            Available for new projects
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8">
            Scale Faster with <br />
            <span className="text-gradient">DevOps as a Service</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            I help startups and businesses automate deployments, optimize cloud infrastructure, 
            reduce downtime, and scale securely using modern DevOps practices.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto bg-brand-primary hover:bg-brand-secondary text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2 group"
            >
              Book Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto glass hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              View Services
            </a>
          </div>
        </motion.div>

        {/* Stats / Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12"
        >
          <div className="flex flex-col items-center gap-2">
            <Shield className="text-brand-primary w-6 h-6 mb-2" />
            <span className="text-2xl font-bold">99.9%</span>
            <span className="text-xs text-gray-500 uppercase tracking-wider">Uptime Guaranteed</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Zap className="text-brand-primary w-6 h-6 mb-2" />
            <span className="text-2xl font-bold">10x</span>
            <span className="text-xs text-gray-500 uppercase tracking-wider">Faster Releases</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Cpu className="text-brand-primary w-6 h-6 mb-2" />
            <span className="text-2xl font-bold">40%</span>
            <span className="text-xs text-gray-500 uppercase tracking-wider">Cost Reduction</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Terminal className="text-brand-primary w-6 h-6 mb-2" />
            <span className="text-2xl font-bold">24/7</span>
            <span className="text-xs text-gray-500 uppercase tracking-wider">Expert Support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Terminal({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}
