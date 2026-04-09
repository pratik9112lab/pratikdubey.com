import { motion } from 'motion/react';
import { 
  GitBranch, 
  Box, 
  Layers, 
  Cloud, 
  Code2, 
  Activity, 
  LifeBuoy 
} from 'lucide-react';

const services = [
  {
    title: 'CI/CD Pipeline Setup',
    description: 'Automate your release process with Jenkins, GitHub Actions, or GitLab CI for faster, reliable deployments.',
    icon: GitBranch,
    tags: ['Jenkins', 'GitHub Actions', 'GitLab']
  },
  {
    title: 'Docker & Containerization',
    description: 'Modernize your apps with Docker. We implement container best practices for consistency across environments.',
    icon: Box,
    tags: ['Docker', 'Compose', 'Registry']
  },
  {
    title: 'Kubernetes Deployment',
    description: 'Enterprise-grade cluster setup, auto-scaling, and self-healing infrastructure for high-availability apps.',
    icon: Layers,
    tags: ['K8s', 'Helm', 'ArgoCD']
  },
  {
    title: 'AWS Cloud Infrastructure',
    description: 'Secure and scalable AWS architecture using EC2, VPC, RDS, and Auto Scaling groups.',
    icon: Cloud,
    tags: ['AWS', 'VPC', 'IAM']
  },
  {
    title: 'Infrastructure as Code',
    description: 'Eliminate manual configuration. We use Terraform and Ansible to manage your entire stack as code.',
    icon: Code2,
    tags: ['Terraform', 'Ansible', 'CloudFormation']
  },
  {
    title: 'Monitoring & Logging',
    description: 'Full visibility into your stack with Prometheus, Grafana, and ELK. Detect issues before they impact users.',
    icon: Activity,
    tags: ['Prometheus', 'Grafana', 'ELK']
  },
  {
    title: 'DevOps Support Retainer',
    description: 'Peace of mind with monthly support plans. We handle updates, security patches, and scaling.',
    icon: LifeBuoy,
    tags: ['24/7 Support', 'Maintenance']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">What I Do</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Comprehensive DevOps Solutions</h3>
          <p className="text-lg text-gray-400">
            Tailored services designed to optimize your infrastructure, improve developer productivity, and reduce operational overhead.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl glass hover:bg-white/[0.08] transition-all duration-500 border-white/5 hover:border-brand-primary/30 flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-primary/20 transition-all">
                <service.icon className="text-brand-primary w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-4 group-hover:text-brand-primary transition-colors">{service.title}</h4>
              <p className="text-gray-400 mb-8 flex-grow leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/5 text-gray-500">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
