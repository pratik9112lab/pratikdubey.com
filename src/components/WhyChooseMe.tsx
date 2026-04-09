import { motion } from 'motion/react';
import { Rocket, ShieldCheck, DollarSign, Clock, TrendingUp } from 'lucide-react';

const benefits = [
  {
    title: 'Faster Release Cycles',
    description: 'Reduce time-to-market by automating manual tasks and streamlining your CI/CD pipelines.',
    icon: Rocket
  },
  {
    title: 'Zero-Downtime Deployment',
    description: 'Implement blue-green or canary deployments to ensure your users never experience service interruptions.',
    icon: Clock
  },
  {
    title: 'Cost-Efficient Cloud',
    description: 'Optimize resource allocation and implement auto-scaling to significantly reduce your monthly cloud bill.',
    icon: DollarSign
  },
  {
    title: '24/7 Monitoring',
    description: 'Proactive monitoring and alerting systems that notify us of issues before your customers notice.',
    icon: ShieldCheck
  },
  {
    title: 'Scalable Infrastructure',
    description: 'Build systems that can handle 10x growth without breaking a sweat using Kubernetes and IaC.',
    icon: TrendingUp
  }
];

export default function WhyChooseMe() {
  return (
    <section className="py-24 bg-brand-primary/[0.03] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Why Choose Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Focus on Your Product, <br />
              <span className="text-gradient">I'll Handle the Rest</span>
            </h3>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              Managing infrastructure shouldn't be a bottleneck for your growth. I provide the expertise of a full DevOps team at a fraction of the cost, allowing your developers to focus on what they do best: building features.
            </p>
            
            <div className="space-y-6">
              {benefits.slice(0, 3).map((benefit) => (
                <div key={benefit.title} className="flex gap-6 p-6 rounded-2xl glass-dark hover:bg-white/5 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="text-brand-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{benefit.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-6">
            {benefits.slice(3).map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex gap-6 p-8 rounded-3xl glass hover:bg-white/[0.08] transition-all border-white/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/20 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="text-brand-primary w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{benefit.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
            
            {/* Call to Action Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-brand-primary to-brand-accent text-white relative overflow-hidden group"
            >
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-2">Ready to scale?</h4>
                <p className="text-white/80 mb-6">Let's build a robust infrastructure for your business.</p>
                <a href="#contact" className="inline-flex items-center gap-2 bg-white text-brand-primary px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                  Get Started Now
                </a>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
