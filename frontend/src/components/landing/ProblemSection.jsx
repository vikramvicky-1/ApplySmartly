import { motion } from 'framer-motion';
import { AlertCircle, XCircle, Clock, Search } from 'lucide-react';

const ProblemSection = () => {
  const painPoints = [
    {
      icon: Clock,
      text: "Same resume for every job → rejected instantly",
      color: "text-amber-500",
      bg: "bg-amber-500/10"
    },
    {
      icon: Search,
      text: "No ATS optimization → filtered out instantly",
      color: "text-rose-500",
      bg: "bg-rose-500/10"
    },
    {
      icon: AlertCircle,
      text: "Writing cover letters takes way too long",
      color: "text-indigo-500",
      bg: "bg-indigo-500/10"
    },
    {
      icon: XCircle,
      text: "No personalization → zero recruiter responses",
      color: "text-slate-500",
      bg: "bg-slate-500/10"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
          >
            Why Most Applications <br />
            <span className="text-secondary">Get Ignored</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 p-8 rounded-[40px] border border-border/50 shadow-subtle hover:shadow-card transition-all group"
            >
              <div className={`w-12 h-12 ${point.bg} ${point.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <point.icon size={24} />
              </div>
              <p className="font-bold text-text-primary leading-tight text-sm">
                {point.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="text-2xl md:text-3xl font-display font-black text-text-primary">
            "More applications won’t fix this. <span className="text-primary italic">Better applications will.</span>"
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
