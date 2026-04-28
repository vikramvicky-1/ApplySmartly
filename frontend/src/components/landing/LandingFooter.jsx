import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github, Mail, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingFooter = () => {
    const navigate = useNavigate();

    const scrollToSection = (e, href) => {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
  
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    };

  return (
    <footer className="bg-white border-t border-border/50 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300">
                <img src="/logo.png" alt="Apply Smartly Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-display font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                Apply Smartly
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-8 font-medium">
              AI-powered tool that generates job-specific resumes and cover letters in under 30 seconds. Built for serious applicants.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-text-primary mb-6 uppercase tracking-widest text-xs">Product</h4>
            <ul className="space-y-4">
              <li><a href="#features" onClick={(e) => scrollToSection(e, "#features")} className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Features</a></li>
              <li><a href="#pricing" onClick={(e) => scrollToSection(e, "#pricing")} className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Pricing</a></li>
              <li><a href="#how-it-works" onClick={(e) => scrollToSection(e, "#how-it-works")} className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">How It Works</a></li>

              <li><button onClick={() => navigate('/signup')} className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Start Free</button></li>
            </ul>
          </div>

          {/* Trust Links */}
          <div>
            <h4 className="font-black text-text-primary mb-6 uppercase tracking-widest text-xs">Trust & Legal</h4>
            <ul className="space-y-4">
              <li><a href="#testimonials" onClick={(e) => scrollToSection(e, "#testimonials")} className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Testimonials</a></li>

              <li><a href="#" className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary text-sm font-bold transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="bg-slate-50 p-8 rounded-[32px] border border-border/50">
            <h4 className="font-black text-text-primary mb-4 text-sm flex items-center gap-2">
                <Sparkles size={16} className="text-primary" />
                Stay Updated
            </h4>
            <p className="text-text-muted text-[10px] uppercase font-bold tracking-widest mb-4">New templates every week</p>
            <div className="relative">
                <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full bg-white border border-border rounded-full py-3 px-4 text-xs font-bold focus:ring-2 focus:ring-primary/20 outline-none pr-12 transition-all"
                />
                <button className="absolute right-1 top-1 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-hover transition-all">
                    <ChevronRight size={18} />
                </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 pt-10 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-text-muted text-xs font-bold">
            © {new Date().getFullYear()} Apply Smartly. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs font-bold text-text-muted">
             <span>Made with 💡 for Indian Freshers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

import { ChevronRight } from 'lucide-react';
export default LandingFooter;
