import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LiquidButton from "../ui/LiquidButton";

const LandingNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy Logic
      const sections = [
        "home",
        "features",
        "how-it-works",
        "pricing",
        "testimonials",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + height
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Pricing", href: "#pricing" },
  ];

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
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-xl border-b border-border/50 py-4 shadow-subtle"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300">
            <img
              src="/logo.png"
              alt="Apply Smartly Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-2xl font-display font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
            Apply Smartly
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2 bg-surface/50 backdrop-blur-md border border-border/40 p-1 rounded-full">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`relative px-4 py-1.5 text-sm font-bold transition-colors z-10 ${
                  isActive
                    ? "text-secondary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-pill"
                    className="absolute inset-0 bg-secondary/15 rounded-full -z-10 shadow-sm"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => navigate("/login")}
            className="text-text-primary font-bold hover:text-primary transition-colors px-4 text-sm cursor-pointer"
          >
            Log in
          </button>
          <button className="bg-surface hover:bg-background border border-border hover:border-primary/50 text-text-primary px-5 py-2.5 rounded-full font-bold text-xs transition-all shadow-subtle hidden lg:block uppercase tracking-widest cursor-pointer hover:ring-2 hover:ring-primary/10">
            Install Extension
          </button>
          <LiquidButton
            onClick={() => navigate("/signup")}
            className="font-bold py-2.5 px-6 flex items-center gap-2 group text-sm cursor-pointer"
          >
            Start Free
            <ChevronRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </LiquidButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-text-primary p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-surface border-b border-border p-6 md:hidden shadow-card"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-xl text-text-secondary font-medium"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-border" />
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => navigate("/login")}
                  className="text-xl text-text-primary font-semibold text-left mb-2"
                >
                  Log in
                </button>
                <button className="bg-slate-50 border border-border hover:border-primary/50 text-text-primary py-4 rounded-full font-bold text-center mb-2 cursor-pointer hover:ring-2 hover:ring-primary/10 transition-all">
                  Install Extension
                </button>
                <LiquidButton
                  onClick={() => navigate("/signup")}
                  className="font-semibold py-4 px-6 text-center"
                >
                  Start Free
                </LiquidButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default LandingNavbar;
