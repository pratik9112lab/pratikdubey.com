import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at CloudScale',
    content: 'Pratik transformed our deployment process. We went from manual, error-prone releases to a fully automated CI/CD pipeline that just works.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'James Wilson',
    role: 'Founder of TechFlow',
    content: 'The Kubernetes migration was seamless. Our uptime has been 99.99% since Pratik took over our infrastructure management.',
    avatar: 'https://i.pravatar.cc/150?u=james'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Engineering Manager at DataPulse',
    content: 'Expert knowledge in AWS and Terraform. Pratik helped us reduce our cloud costs by 40% in just three months.',
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold">What Clients Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl glass border-white/5 relative group"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 group-hover:text-brand-primary/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-primary text-brand-primary" />
                ))}
              </div>

              <p className="text-gray-300 mb-8 italic leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full border-2 border-brand-primary/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
