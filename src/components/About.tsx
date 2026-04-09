import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const skills = [
  'AWS', 'Docker', 'Kubernetes', 'Jenkins', 
  'GitHub Actions', 'Terraform', 'Ansible', 
  'Prometheus', 'Grafana', 'CI/CD Automation'
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Engineering <span className="text-gradient">Reliability</span> & <span className="text-gradient">Scale</span>
            </h3>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              I'm Pratik Dubey, a DevOps Engineer dedicated to helping businesses bridge the gap between development and operations. 
              With years of experience in cloud architecture and automation, I specialize in building resilient systems that grow with your business.
            </p>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              My approach focuses on business-driven outcomes: faster deployment cycles, zero-downtime migrations, and significant cloud cost optimization.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div key={skill} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-brand-primary w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass p-2">
              <img 
                src="https://picsum.photos/seed/devops/800/800" 
                alt="Pratik Dubey" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 glass-dark p-6 rounded-2xl shadow-2xl max-w-[240px] border-l-4 border-l-brand-primary">
              <p className="text-3xl font-bold mb-1">50+</p>
              <p className="text-sm text-gray-400 font-medium">Successful Cloud Migrations & Deployments</p>
            </div>
            
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-accent/30 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
