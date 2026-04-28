import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, ArrowRight, ChevronLeft, Loader } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LiquidButton from '../components/ui/LiquidButton';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import useAuthStore from '../store/auth.store';
import { useGoogleLogin } from '@react-oauth/google';

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { signup, googleLogin, isLoading } = useAuthStore();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data) => {
    signup(data, navigate);
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: (codeResponse) => googleLogin(codeResponse.access_token, navigate),
    onError: (error) => console.log('Google Login Failed:', error)
  });

  return (
    <div className="min-h-screen bg-background text-text-primary selection:bg-primary/30 relative flex flex-col">
      <header className="absolute top-0 inset-x-0 z-50 px-8 py-6">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2.5 text-text-muted hover:text-primary transition-all font-bold text-sm group"
        >
          <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center group-hover:border-primary/50 group-hover:shadow-glow transition-all">
            <ChevronLeft size={20} />
          </div>
          <span className="inline">Back to home</span>
        </Link>
      </header>

      <main className="grow flex items-center justify-center p-6 relative z-10 overflow-hidden">
        <div className="w-full max-w-[420px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface/80 backdrop-blur-xl border border-border/50 rounded-[40px] p-6 shadow-card"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden transition-all duration-300 shadow-glow bg-white p-1.5">
                <img src="/logo.png" alt="Apply Smartly Logo" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary font-display">
                  Apply Smartly
              </h1>
            </div>

            <header className="mb-3 text-center">
              <h2 className="text-xl font-black text-text-primary tracking-tight">Create Account</h2>
              <p className="text-text-secondary text-[10px] mt-0.5">Join professionals landing jobs faster.</p>
            </header>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted ml-1" htmlFor="name">Full Name</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">
                    <User size={18} />
                  </div>
                  <input 
                    className={`w-full bg-background/50 border ${errors.name ? 'border-danger focus:border-danger' : 'border-border focus:border-primary/50'} rounded-full px-11 py-3.5 text-text-primary placeholder:text-text-muted/40 focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-300`}
                    id="name" 
                    placeholder="John Doe" 
                    type="text"
                    {...register("name")}
                  />
                </div>
                {errors.name && <p className="text-xs text-danger ml-1 font-medium">{errors.name.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted ml-1" htmlFor="email">Email Address</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    className={`w-full bg-background/50 border ${errors.email ? 'border-danger focus:border-danger' : 'border-border focus:border-primary/50'} rounded-full px-11 py-3.5 text-text-primary placeholder:text-text-muted/40 focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-300`}
                    id="email" 
                    placeholder="name@company.com" 
                    type="email"
                    {...register("email")}
                  />
                </div>
                {errors.email && <p className="text-xs text-danger ml-1 font-medium">{errors.email.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted ml-1" htmlFor="password">Password</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    className={`w-full bg-background/50 border ${errors.password ? 'border-danger focus:border-danger' : 'border-border focus:border-primary/50'} rounded-full px-11 py-3.5 text-text-primary placeholder:text-text-muted/40 focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-300`}
                    id="password" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                  />
                  <button 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors" 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-danger ml-1 font-medium">{errors.password.message}</p>}
              </div>

              <LiquidButton 
                className="w-full mt-4 py-4 group" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? <Loader className="animate-spin" size={18} /> : "Create Account"}
                {!isLoading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
              </LiquidButton>
            </form>

            <div className="flex items-center my-4">
              <div className="grow h-px bg-border/50"></div>
              <span className="px-4 text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">or</span>
              <div className="grow h-px bg-border/50"></div>
            </div>

            <button 
              onClick={() => handleGoogleLogin()}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-surface hover:bg-slate-50 border border-border hover:border-primary/30 hover:shadow-md text-text-primary font-bold py-3 rounded-full cursor-pointer transition-all duration-300 active:scale-[0.98] shadow-subtle text-sm disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <img 
                alt="Google" 
                className="w-4 h-4" 
                src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" 
              />
              <span>Continue with Google</span>
            </button>
          </motion.div>

          <p className="text-center mt-3 text-text-secondary text-xs">
            Already have an account? 
            <Link className="text-primary font-bold hover:underline ml-1" to="/login">Sign In</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Signup;
