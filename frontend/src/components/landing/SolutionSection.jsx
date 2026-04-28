import { motion } from 'framer-motion';
import { Target, Zap, Rocket, BarChart3, Check } from 'lucide-react';

const SolutionSection = () => {
  const highlights = [
    {
      title: "One job → one tailored resume",
      desc: "Perfectly optimized for specific roles.",
      icon: Target
    },
    {
      title: "One click → personal cover letter",
      desc: "Tailored specifically to the job description.",
      icon: Search
    },
    {
      title: "Instant ATS Optimization",
      desc: "Ensures you rank higher in recruiter systems.",
      icon: Zap
    },
    {
      title: "Apply Faster, Better",
      desc: "Don't compromise quality for speed.",
      icon: BarChart3
    }
  ];

  return (
    <section id="solution" className="py-24 bg-slate-50/50 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight">
                Apply Smartly <br />
                <span className="text-primary italic">Changes the Game</span>
              </h2>
              <p className="text-xl text-text-secondary mb-10 leading-relaxed font-medium">
                Apply Smartly analyzes job descriptions and generates tailored resumes and cover letters optimized for ATS systems.
              </p>

              <div className="space-y-6">
                {highlights.map((h, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 shrink-0 bg-white shadow-subtle border border-border rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <h.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-black text-text-primary mb-1">{h.title}</h4>
                      <p className="text-text-secondary text-sm">{h.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative rounded-[56px] overflow-hidden border border-border shadow-card bg-white p-4">
               <div className="aspect-square bg-slate-50 rounded-[48px] flex items-center justify-center p-12 transition-transform hover:scale-[1.02] duration-500">
                 {/* Visual Representation of the "Engine" */}
                 <div className="relative w-full h-full flex items-center justify-center">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      className="absolute w-72 h-72 border-2 border-dashed border-primary/20 rounded-full"
                    />
                    <div className="relative z-10 w-48 h-48 bg-white rounded-[40px] shadow-glow flex items-center justify-center">
                        <Rocket size={60} className="text-primary animate-pulse" />
                    </div>
                    <div className="absolute top-[20%] right-[10%] bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full shadow-glow">
                        30 SECONDS
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { Search } from 'lucide-react';
export default SolutionSection;
