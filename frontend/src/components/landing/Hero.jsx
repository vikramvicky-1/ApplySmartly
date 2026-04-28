import { motion } from "framer-motion";
import { ChevronRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LiquidButton from "../ui/LiquidButton";

const Hero = () => {
  const navigate = useNavigate();

  const supportingPoints = [
    "High-volume job applications",
    "Tailored resumes for every job",
    "Maximize shortlist chances",
  ];

  return (
    <section
      id="home"
      className="relative pt-32 md:pt-10 pb-10 overflow-hidden bg-background h-auto md:h-[calc(100vh-80px)] min-h-[850px] flex items-center justify-center"
    >
      {/* Premium Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full animate-pulse"></div>
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 h-full flex flex-col justify-center items-center">
        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-xs font-bold mb-10 backdrop-blur-sm uppercase tracking-[0.2em]"
        >
          <Sparkles size={14} className="animate-pulse" />
          <span>AI-Powered Resume Engine</span>
        </motion.div>

        {/* Powerful Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-[6.5rem] font-display font-black text-text-primary leading-[1.05] mb-10 tracking-tight max-w-6xl"
        >
          Stop Applying Blindly. <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-secondary to-primary bg-size-[200%_auto] animate-gradient italic">
            Start Applying Smartly.
          </span>
        </motion.h1>

        {/* Clean Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
        >
          Create ATS-optimized resumes and tailored cover letters for every job
          description in under 30 seconds.
        </motion.p>

        {/* Minimalist Proof Points */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-8 mb-12"
        >
          {supportingPoints.map((point, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-text-secondary font-bold text-sm"
            >
              <CheckCircle2 size={18} className="text-secondary" />
              <span>{point}</span>
            </div>
          ))}
        </motion.div>

        {/* Action Center */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
        >
          <LiquidButton
            onClick={() => navigate("/signup")}
            className="font-bold py-5 px-12 flex items-center gap-3 group text-lg"
          >
            Get Started Free
            <ChevronRight
              size={22}
              className="group-hover:translate-x-2 transition-transform"
            />
          </LiquidButton>

          <button className="bg-white hover:bg-surface text-text-primary border-2 border-border font-black py-5 px-11 rounded-full transition-all text-lg shadow-subtle flex items-center gap-3 cursor-pointer hover:border-primary/60 hover:ring-8 hover:ring-primary/5 active:scale-95">
            Install Extension
          </button>
        </motion.div>

        {/* Trust & Local Context (Pinned) */}
        <div className="lg:absolute bottom-12 left-0 right-0 px-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-[10px] text-text-muted font-bold uppercase tracking-[0.4em] mb-6"
          >
            No credit card required • Start instantly
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-text-muted font-black text-[10px] uppercase tracking-[0.2em]"
          >
            Empowering Indian students and freshers to win
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
