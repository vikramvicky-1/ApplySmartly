import { motion } from 'framer-motion';
import { Target, Zap, FileText, LayoutDashboard, Rocket, Palette, Globe } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white p-8 rounded-[40px] border border-border/50 hover:border-primary/50 hover:shadow-card transition-all duration-300 group"
  >
    <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-6 shadow-subtle group-hover:rotate-6">
      <Icon size={28} />
    </div>
    <h3 className="text-lg font-display font-black text-text-primary mb-4 leading-tight">{title}</h3>
    <p className="text-text-secondary text-sm leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const Features = () => {
  const features = [
    {
      icon: Rocket,
      title: "Job-Specific Resume Generator",
      description: "Creates a customized resume for every single job description automatically.",
      delay: 0.1
    },
    {
      icon: FileText,
      title: "AI Cover Letter Generator",
      description: "Generates personalized cover letters instantly tailored to the job requirements.",
      delay: 0.2
    },
    {
      icon: Zap,
      title: "ATS Optimization Engine",
      description: "Ensures your resume passes ATS filters and ranks higher in recruiter searches.",
      delay: 0.3
    },
    {
      icon: Target,
      title: "30 Seconds Workflow",
      description: "Turn 30–60 minutes of manual resume tailoring into just 30 seconds of AI work.",
      delay: 0.4
    },
    {
      icon: LayoutDashboard,
      title: "Application Tracker",
      description: "Manage and track all your job applications from applied to offer in one place.",
      delay: 0.5
    },
    {
      icon: Palette,
      title: "Premium Templates",
      description: "Access clean, professional, and ATS-friendly resume designs that stand out.",
      delay: 0.6
    },
    {
      icon: Globe,
      title: "Smart Browser Extension",
      description: "Extracts job descriptions automatically from platforms like LinkedIn and Indeed.",
      delay: 0.7
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
          >
            Everything You Need to <br />
            <span className="text-primary italic">Get Shortlisted</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
          
          {/* Subtle Built for context */}
          <div className="lg:col-span-2 xl:col-span-1 bg-primary/5 rounded-[40px] p-8 flex flex-col justify-center border border-primary/10">
             <h4 className="text-primary font-black mb-2 uppercase tracking-widest text-xs">Mission</h4>
             <p className="text-text-secondary font-bold leading-relaxed">
                Empowering applicants to handle high-volume searches without compromising on quality.
             </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
