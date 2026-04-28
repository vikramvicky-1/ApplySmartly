import { motion } from 'framer-motion';

const PlatformIntegration = () => {
  const platforms = [
    { 
      name: "LinkedIn", 
      color: "#0077B5", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" 
    },
    { 
      name: "Indeed", 
      color: "#2164f3", 
      logo: "https://cdn.simpleicons.org/indeed/2164f3" 
    },
    { 
      name: "Glassdoor", 
      color: "#0CAA41", 
      logo: "https://cdn.simpleicons.org/glassdoor/0CAA41" 
    },
    { 
      name: "Naukri", 
      color: "#2D2D2D", 
      logo: "https://static.naukimg.com/s/4/100/i/naukri_Logo.png" 
    },
    { 
      name: "Wellfound", 
      color: "#000000", 
      logo: "https://cdn.simpleicons.org/wellfound/000000" 
    },
    { 
      name: "Internshala", 
      color: "#1295C9", 
      logo: "https://internshala.com/favicon.ico" 
    },
    { 
      name: "Unstop", 
      color: "#1C4980", 
      logo: "https://d8it4huxumps7.cloudfront.net/uploads/images/unstop/unstop-logo.svg" 
    },
    { 
      name: "Foundit", 
      color: "#6A2BBA", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Foundit-Logo.svg" 
    },
    { 
      name: "Hirist", 
      color: "#1D1D1D", 
      logo: "https://www.hirist.tech/favicon.ico" 
    },
    { 
      name: "Cutshort", 
      color: "#000000", 
      logo: "https://cutshort.io/favicon.ico" 
    },
    { 
      name: "Instahyre", 
      color: "#F37021", 
      logo: "https://static.instahyre.com/images/favicon.ico" 
    },
    { 
      name: "Shine", 
      color: "#E51E25", 
      logo: "https://www.shine.com/favicon.ico" 
    }
  ];

  return (
    <section className="py-12 bg-slate-50/50 border-y border-border/40 overflow-hidden">
      <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2">
                Works Where You Apply
            </h3>
            <p className="text-text-secondary text-xs font-bold opacity-70">
                Automatically detects job descriptions directly from these platforms.
            </p>
          </motion.div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8 lg:gap-10 place-items-center">
          {platforms.map((p, i) => (
            <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3, scale: 1.05 }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
            >
                <div 
                  className="w-14 h-14 rounded-2xl bg-white shadow-subtle border border-border flex items-center justify-center p-3 transition-all duration-300 group-hover:shadow-card group-hover:border-primary/30"
                >
                    <img 
                      src={p.logo} 
                      alt={p.name} 
                      className={`w-full h-full object-contain ${p.name === 'Naukri' ? 'scale-150' : ''} ${p.name === 'LinkedIn' ? 'scale-110' : ''}`} 
                    />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-text-muted group-hover:text-primary transition-colors">
                    {p.name}
                </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformIntegration;
