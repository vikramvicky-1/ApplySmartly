import { motion } from 'framer-motion';
import { Play, Sparkles, LayoutDashboard, Rocket } from 'lucide-react';
import LiquidButton from '../ui/LiquidButton';
import { useNavigate } from 'react-router-dom';

const DemoSection = () => {
    const navigate = useNavigate();
  const steps = [
    { title: "Resume Upload", icon: Sparkles, desc: "AI reads your current resume." },
    { title: "AI Optimization", icon: LayoutDashboard, desc: "ATS-friendly improvements." },
    { title: "Job Application", icon: Rocket, desc: "One-click automated applying." },
    { title: "Tracking", icon: Play, desc: "Real-time dashboard updates." }
  ];

  return (
    <section id="demo" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
          >
            See Apply Smartly in Action
          </motion.h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-900 rounded-[64px] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
            {/* Ambient Glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/2">
                    <div className="space-y-8">
                        {steps.map((s, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex gap-6 items-center"
                            >
                                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <s.icon size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">{s.title}</h4>
                                    <p className="text-text-muted text-sm">{s.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12">
                         <LiquidButton onClick={() => navigate('/signup')} className="px-10 py-4">
                            Try Demo
                         </LiquidButton>
                    </div>
                </div>

                <div className="md:w-1/2 w-full">
                    <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-950 rounded-[40px] border border-white/5 flex items-center justify-center group/play cursor-pointer relative overflow-hidden">
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/play:opacity-100 transition-opacity"></div>
                        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white shadow-glow group-hover/play:scale-110 transition-transform z-10">
                            <Play size={32} />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 opacity-40">
                             <div className="h-2 bg-white/10 w-3/4 rounded-full"></div>
                             <div className="h-2 bg-white/10 w-1/2 rounded-full"></div>
                             <div className="h-2 bg-white/10 w-2/3 rounded-full"></div>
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

export default DemoSection;
