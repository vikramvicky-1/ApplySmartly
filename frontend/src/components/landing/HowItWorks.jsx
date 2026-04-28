import { motion } from 'framer-motion';
import { Search, Zap, CheckCircle, LayoutDashboard, Globe } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Globe,
      title: "Open a Job Listing",
      desc: "Our extension captures the job description automatically from any site.",
      color: "bg-indigo-500",
      delay: 0.1
    },
    {
      icon: Zap,
      title: "Generate Instantly",
      desc: "AI creates a resume + cover letter tailored specifically to that job.",
      color: "bg-sky-500",
      delay: 0.2
    },
    {
      icon: CheckCircle,
      title: "Apply Confidently",
      desc: "Download and submit your perfectly optimized application package.",
      color: "bg-violet-500",
      delay: 0.3
    },
    {
      icon: LayoutDashboard,
      title: "Track Everything",
      desc: "Monitor status and response rates for all applications in one dashboard.",
      color: "bg-emerald-500",
      delay: 0.4
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50/50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
          >
            From Job Post to Application <br />
            <span className="text-primary tracking-tighter">In Seconds</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-0.5 bg-border -z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: step.delay }}
              className="relative z-10 text-center flex flex-col items-center"
            >
              <div className={`w-24 h-24 ${step.color} rounded-[32px] flex items-center justify-center text-white shadow-xl mb-8 group-hover:scale-110 transition-transform`}>
                <step.icon size={44} />
              </div>
              <div className="bg-white/0 px-4">
                 <h3 className="text-xl font-black text-text-primary mb-3">
                    <span className="text-primary mr-2">0{index + 1}.</span>
                    {step.title}
                 </h3>
                 <p className="text-text-secondary text-sm leading-relaxed pb-2 font-medium">
                    {step.desc}
                 </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
