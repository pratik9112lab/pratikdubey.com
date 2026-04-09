import { motion } from 'motion/react';
import { Check, HelpCircle } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$999',
    period: '/project',
    description: 'Perfect for early-stage startups needing a solid foundation.',
    features: [
      'CI/CD Pipeline Setup',
      'Basic Dockerization',
      'AWS Infrastructure Setup',
      'Security Best Practices',
      '1 Month Support'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Growth',
    price: '$2,499',
    period: '/month',
    description: 'Ongoing DevOps support for scaling businesses.',
    features: [
      'Kubernetes Management',
      'Infrastructure as Code',
      'Advanced Monitoring',
      'Cost Optimization',
      'Priority 24/7 Support',
      'Unlimited Pipeline Updates'
    ],
    cta: 'Start Growth Plan',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions for complex enterprise requirements.',
    features: [
      'Multi-Cloud Strategy',
      'Compliance Audits (SOC2/ISO)',
      'Custom Tooling Development',
      'Dedicated Account Manager',
      'On-site Training',
      'SLA-backed Support'
    ],
    cta: 'Contact for Pricing',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Plans</h3>
          <p className="text-lg text-gray-400">
            Choose the plan that fits your current stage. No hidden fees, just expert DevOps service.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl flex flex-col h-full transition-all duration-500 ${
                plan.popular 
                  ? 'bg-gradient-to-b from-brand-primary/20 to-transparent border-2 border-brand-primary shadow-2xl shadow-brand-primary/10' 
                  : 'glass border-white/5 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 font-medium">{plan.period}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-brand-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="text-brand-primary w-3 h-3" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                  plan.popular
                    ? 'bg-brand-primary text-white hover:bg-brand-secondary shadow-lg shadow-brand-primary/20'
                    : 'glass hover:bg-white/10 text-white'
                }`}
              >
                {plan.cta}
              </a>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <HelpCircle className="w-3 h-3" />
                <span>Need a custom plan? Let's talk.</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
