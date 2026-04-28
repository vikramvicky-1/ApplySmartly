import { motion } from 'framer-motion';
import { TrendingUp, Minus } from 'lucide-react';

const StatsCard = ({ title, value, trend, trendValue, icon: Icon }) => {
  const isPositive = trend === 'up';
  const isNeutral = trend === 'neutral';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-surface p-7 rounded-[24px] border border-border/50 flex flex-col gap-1 shadow-card hover:shadow-glow transition-all duration-300 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-[40px] rounded-full -mr-12 -mt-12 group-hover:bg-primary/10 transition-colors"></div>
      
      <div className="flex justify-between items-start mb-2 relative z-10">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary group-hover:text-primary transition-colors">{title}</span>
        {Icon && (
          <div className="p-2.5 rounded-full bg-background text-text-muted group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-subtle">
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="flex items-end justify-between relative z-10">
        <span className="text-3xl font-black text-text-primary tracking-tight font-display">{value}</span>
        
        {isNeutral ? (
          <span className="text-text-muted text-sm font-semibold flex items-center bg-surface px-2 py-0.5 rounded-full">
            <Minus size={14} className="mr-1" />
            {trendValue}
          </span>
        ) : (
          <span className={`text-sm font-semibold flex items-center px-2 py-0.5 rounded-full ${
            isPositive 
              ? 'text-success bg-success/10' 
              : 'text-danger bg-danger/10'
          }`}>
            <TrendingUp 
              size={14} 
              className={`mr-1 ${!isPositive && 'rotate-180'}`} 
            />
            {trendValue}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default StatsCard;
