import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import LiquidButton from '../ui/LiquidButton';
import { useNavigate } from 'react-router-dom';

const PricingSection = () => {
  const navigate = useNavigate();
  const plans = [
    {
      name: "Free Plan",
      price: "₹0",
      description: "Perfect for casual job seekers.",
      features: [
        "Limited job applications",
        "Limited resume generations",
        "Limited cover letters",
        "Limited ATS analysis",
        "Full Extension access"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Pro Plan",
      price: "₹149",
      description: "More usage. Lower price. Built for serious applicants.",
      features: [
        "30 job applications / day",
        "30 optimized resumes / day",
        "30 cover letters / day",
        "Full ATS optimization",
        "Application tracking",
        "Premium templates",
        "Extension access"
      ],
      cta: "Start Free",
      popular: true
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
          >
            Simple Pricing. Maximum Output.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white p-10 rounded-[48px] border transition-all ${
                plan.popular ? 'border-primary shadow-glow scale-105 z-10' : 'border-border/50 shadow-subtle hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] uppercase font-black tracking-widest px-4 py-1.5 rounded-full shadow-glow">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-black text-text-primary mb-2 tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-5xl font-display font-black text-primary tracking-tighter">{plan.price}</span>
                  <span className="text-text-secondary font-bold">/mo</span>
                </div>
                <p className="text-text-secondary text-sm font-medium leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex gap-3 items-center">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-sm text-text-primary font-bold">{f}</span>
                  </div>
                ))}
              </div>

              {plan.popular ? (
                <LiquidButton className="w-full py-4 text-sm" onClick={() => navigate('/signup')}>
                  {plan.cta}
                </LiquidButton>
              ) : (
                <button 
                  onClick={() => navigate('/signup')}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-text-primary font-black py-4 rounded-full border border-border/50 transition-all text-sm"
                >
                  {plan.cta}
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
