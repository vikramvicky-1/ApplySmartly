import { motion } from 'framer-motion';

const LiquidButton = ({ children, className = "", onClick, type = "button", ...props }) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover="hover"
      whileTap="tap"
      initial="initial"
      className={`
        relative group overflow-hidden 
        bg-primary text-white 
        rounded-full font-bold 
        transition-all duration-300 
        shadow-glow hover:shadow-cyan-500/20
        cursor-pointer
        ${className}
      `}
      {...props}
    >
      {/* Background Filling Layer 1 (Accent) */}
      <motion.div
        variants={{
          initial: { y: "100%" },
          hover: { y: "0%" }
        }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 24,
          mass: 0.5
        }}
        className="absolute inset-0 bg-secondary/40 z-0 rounded-full"
      />

      {/* Background Filling Layer 2 (Main) */}
      <motion.div
        variants={{
          initial: { y: "100%" },
          hover: { y: "0%" }
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 22,
          mass: 0.4,
          delay: 0.08
        }}
        className="absolute inset-0 bg-secondary z-0 rounded-full"
      />
      
      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

export default LiquidButton;
