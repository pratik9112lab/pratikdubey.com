import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Kubernetes Cluster on AWS',
    category: 'Infrastructure',
    description: 'Deployed a production-ready EKS cluster with auto-scaling, monitoring (Prometheus/Grafana), and automated backups.',
    image: 'https://picsum.photos/seed/k8s/600/400',
    tags: ['EKS', 'Terraform', 'Helm']
  },
  {
    title: 'Automated CI/CD Pipeline',
    category: 'Automation',
    description: 'Built a robust pipeline for a SaaS startup that reduced deployment time from 45 minutes to 4 minutes with zero downtime.',
    image: 'https://picsum.photos/seed/pipeline/600/400',
    tags: ['GitHub Actions', 'Docker', 'AWS']
  },
  {
    title: 'Infrastructure as Code Migration',
    category: 'Cloud Migration',
    description: 'Migrated a legacy on-premise infrastructure to AWS using Terraform, achieving 100% infrastructure reproducibility.',
    image: 'https://picsum.photos/seed/iac/600/400',
    tags: ['Terraform', 'Ansible', 'AWS']
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Case Studies</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Proven Results</h3>
          </div>
          <p className="text-lg text-gray-400 max-w-md">
            A selection of projects where I've helped businesses achieve technical excellence and operational efficiency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-3xl overflow-hidden glass border-white/5 hover:border-brand-primary/30 transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                      <Github className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <span className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h4 className="text-2xl font-bold mb-4 group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
