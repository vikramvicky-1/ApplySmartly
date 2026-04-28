import { motion } from 'framer-motion';
import { Zap, Target, Rocket } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    {
      label: "Reduction in application time",
      value: "95%",
      icon: Zap,
      color: "text-amber-500",
      bg: "bg-amber-500/10"
    },
    {
      label: "ATS Score Improvement",
      value: "80%+",
      icon: Target,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      label: "More Interview Calls",
      value: "3x",
      icon: Rocket,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-black text-text-primary tracking-tight">
                Speed Meets Results
            </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 p-10 rounded-[48px] border border-border shadow-subtle hover:shadow-card transition-all text-center group"
            >
              <div className={`w-16 h-16 ${stat.bg} ${stat.color} rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-12 transition-transform`}>
                <stat.icon size={32} />
              </div>
              <div className="text-5xl lg:text-6xl font-display font-black text-text-primary mb-4 tracking-tighter">
                {stat.value}
              </div>
              <p className="text-text-secondary font-bold text-lg leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
        >
            <p className="text-text-muted font-black uppercase tracking-[0.2em] text-xs">
                Apply to more jobs without burnout. Guaranteed.
            </p>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
