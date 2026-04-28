import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TestimonialCard = ({ quote, author, role, i }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.1 }}
    className="bg-white p-8 md:p-10 rounded-[40px] border border-border shadow-subtle relative group hover:shadow-card transition-all"
  >
    <Quote size={40} className="text-primary/10 absolute top-8 right-8 group-hover:text-primary/20 transition-colors" />
    <p className="text-xl md:text-2xl font-medium text-text-primary mb-8 leading-relaxed italic pr-10">
      "{quote}"
    </p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-primary border border-border overflow-hidden">
         {author[0]}
      </div>
      <div>
        <h4 className="font-black text-text-primary leading-tight">{author}</h4>
        <p className="text-text-muted text-sm font-bold">{role}</p>
      </div>
    </div>
  </motion.div>
);

const Testimonials = () => {
  const reviews = [
    {
      quote: "Applied to 15 jobs in a day without stress. This tool is a lifesaver for my job hunt.",
      author: "Aditi S.",
      role: "Fresh Graduate"
    },
    {
      quote: "Started getting interview calls after using this. The ATS optimization actually works!",
      author: "Rahul M.",
      role: "Full Stack Developer"
    },
    {
      quote: "Best tool for freshers applying daily. No more manual cover letter writing for every post.",
      author: "Sneha K.",
      role: "Software Engineering Student"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-black text-text-primary tracking-tight mb-4"
          >
            Real Impact for Real Users
          </motion.h2>
          <p className="text-text-secondary font-medium">Join 1,200+ students landing jobs faster.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <TestimonialCard key={i} {...r} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
