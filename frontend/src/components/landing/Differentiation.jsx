import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const Differentiation = () => {
  const reasonPoints = [
    "Faster than manual tailoring workflow",
    "More affordable than expensive alternatives",
    "Higher daily usage limits for serious applicants",
    "True job-specific resume customization",
    "Seamless one-click extension integration"
  ];

  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
            >
              Why Apply Smartly Wins
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {reasonPoints.map((p, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 bg-white p-6 rounded-[32px] border border-border shadow-subtle group"
                >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Check size={18} strokeWidth={3} />
                    </div>
                    <span className="font-bold text-text-primary">{p}</span>
                </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl text-text-secondary font-medium">
               Most platforms only help you build general resumes. <br />
               <span className="text-primary font-black italic">Apply Smartly helps you get shortlist for specific jobs.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentiation;
