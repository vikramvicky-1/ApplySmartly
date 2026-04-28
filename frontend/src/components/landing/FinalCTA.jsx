import { motion } from "framer-motion";
import { Rocket, ArrowRight, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FinalCTA = () => {
  const navigate = useNavigate();
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-[64px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-glow border border-white/10"
        >
          {/* Animated Background Graphics */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
          <div
            className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full animate-pulse"
            style={{ animationDelay: "1.5s" }}
          ></div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-sm font-bold mb-8 backdrop-blur-sm">
              <Rocket size={16} className="text-secondary" />
              <span>Your Next Interview Starts Here</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-display font-black mb-8 leading-[1.1] tracking-tight">
              Create better applications. <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-white/80 to-white">
                Apply faster. Get noticed.
              </span>
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Normal Button with Hover Animation (Replaces LiquidButton) */}
              <motion.button
                onClick={() => navigate("/signup")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white text-slate-900 px-12 py-5 rounded-full font-black text-lg flex items-center justify-center gap-3 transition-shadow hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] shadow-subtle group cursor-pointer"
              >
                Start Free
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 px-8 py-5 rounded-full font-black text-lg transition-all backdrop-blur-sm cursor-pointer shadow-subtle"
              >
                <Download size={22} className="text-secondary" />
                Install Extension
              </motion.button>
            </div>

            <p className="mt-10 text-white/30 text-[10px] font-black uppercase tracking-[0.4em]">
              Join 1,200+ Indian freshers applying smarter today
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
