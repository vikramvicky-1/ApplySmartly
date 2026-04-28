import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border/50 py-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="text-lg font-black text-text-primary group-hover:text-primary transition-colors">
          {question}
        </span>
        <div className={`w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center transition-all ${isOpen ? 'bg-primary text-white rotate-180' : 'text-text-muted group-hover:bg-primary/10 group-hover:text-primary'}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-text-secondary leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      question: "Is this platform free to use?",
      answer: "Yes! We offer a Free Forever plan that includes basic resume analysis and a limited number of job applications per month. You can upgrade to Pro anytime for unlimited power."
    },
    {
      question: "How does auto apply work?",
      answer: "Once you optimize your resume and match with jobs, our AI engine handles the tedious form-filling process for you. It automatically enters your details into application portals with high precision."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use industry-standard bank-level encryption (AES-256) to protect your personal data and resumes. Your information is never shared with third parties without your explicit permission."
    },
    {
      question: "Will this guarantee a job?",
      answer: "While we can't guarantee a job offer, Apply Smartly significantly increases your interview call rate by optimizing your resume for ATS and allowing you to apply to 10x more jobs in the same amount of time."
    },
    {
      question: "Can I track all my applications?",
      answer: "Yes! Our central dashboard automatically syncs your applications (if applied through us) and allows you to manually add external applications to track everything in one unified view."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-black text-text-primary mb-6 tracking-tight"
            >
              Frequently Asked Questions
            </motion.h2>
          </div>

          <div className="bg-slate-50/50 rounded-[48px] p-8 md:p-12 border border-border/30">
            {faqs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
