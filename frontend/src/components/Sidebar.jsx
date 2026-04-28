import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Edit3,
  Briefcase,
  Bookmark,
  Settings,
  Rocket,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { Link, useLocation } from 'react-router-dom';
import LiquidButton from './ui/LiquidButton';

const SidebarItem = ({ icon: Icon, label, active, isCollapsed, to }) => (
  <Link
    to={to || "#"}
    className={`flex items-center gap-3 px-3 py-3 rounded-full transition-all relative group/item ${
      active
        ? "bg-primary/10 text-primary"
        : "text-text-secondary hover:bg-background hover:text-text-primary"
    }`}
  >
    {active && (
      <motion.div 
        layoutId="activeTab"
        className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
      />
    )}
    <div className="shrink-0">
      <Icon size={20} />
    </div>
    <span
      className={`font-medium transition-all duration-300 overflow-hidden whitespace-nowrap ${
        isCollapsed ? "lg:w-0 lg:opacity-0" : "w-auto opacity-100"
      }`}
    >
      {label}
    </span>
    
    {isCollapsed && (
      <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-card border border-border rounded-lg text-xs text-text-primary opacity-0 lg:group-hover/item:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-xl">
        {label}
      </div>
    )}
  </Link>
);

const Sidebar = ({
  isCollapsed,
  setIsCollapsed,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  const location = useLocation();

  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-50 flex flex-col h-screen bg-surface border-r border-border transition-all duration-300 ease-in-out group
      lg:static lg:translate-x-0 shadow-subtle
      ${isCollapsed ? "lg:w-20" : "lg:w-64"}
      ${isMobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"}
    `}
    >
      <div className={`p-4 md:p-6 flex items-center relative h-24 transition-all duration-300 ${
        isCollapsed && !isMobileMenuOpen ? "lg:justify-center" : "justify-between"
      }`}>
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Logo container */}
          <div
            className={`flex items-center gap-3 transition-all duration-300 ${
              isCollapsed && !isMobileMenuOpen
                ? "lg:group-hover:opacity-0"
                : "opacity-100"
            }`}
          >
            <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
              isCollapsed && !isMobileMenuOpen ? "lg:ml-0" : "ml-0"
            }`}>
              <img src="/logo.png" alt="Apply Smartly Logo" className="w-full h-full object-contain" />
            </div>
            <h1
              className={`text-xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary font-display transition-all duration-300 ${
                isCollapsed ? "lg:opacity-0 lg:w-0" : "opacity-100 w-auto"
              }`}
            >
              Apply Smartly
            </h1>
          </div>
        </div>
        
        {/* Toggle button for desktop */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`
            hidden lg:flex p-2 rounded-full text-text-secondary hover:bg-surface hover:text-primary transition-all duration-300
            ${
              isCollapsed
                ? "absolute left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-surface border border-border mt-0"
                : "opacity-100"
            }
          `}
        >
          {isCollapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <PanelLeftClose size={20} />
          )}
        </button>

        {/* Close button for mobile */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden p-1 text-text-secondary hover:text-text-primary transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1">
        <SidebarItem
          icon={LayoutDashboard}
          label="Dashboard"
          active={location.pathname === '/dashboard'}
          isCollapsed={isCollapsed}
          to="/dashboard"
        />
        <SidebarItem
          icon={FileText}
          label="Resume Optimizer"
          active={location.pathname === '/job-input' || location.pathname === '/resume-builder'}
          isCollapsed={isCollapsed}
          to="/job-input"
        />
        <SidebarItem
          icon={Edit3}
          label="Edit Master Resume"
          active={location.pathname === '/upload-resume'}
          isCollapsed={isCollapsed}
          to="/upload-resume"
        />
        <SidebarItem
          icon={Briefcase}
          label="Applications"
          isCollapsed={isCollapsed}
        />
        <SidebarItem
          icon={Bookmark}
          label="Saved Jobs"
          isCollapsed={isCollapsed}
        />
        <SidebarItem
          icon={Settings}
          label="Settings"
          isCollapsed={isCollapsed}
        />
      </nav>

      <div className="p-4 mt-auto">
        {!isCollapsed && (
          <div className="bg-primary/5 rounded-[32px] p-5 border border-primary/10 mb-6 animate-fadeIn shadow-subtle">
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">
              Pro Plan
            </p>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              Unlock AI-powered mock interviews.
            </p>
            <LiquidButton className="w-full py-2.5 text-sm">
              Upgrade Now
            </LiquidButton>
          </div>
        )}

        <button className="flex items-center gap-3 px-3 py-2 text-text-muted hover:text-danger hover:bg-danger/10 rounded-full w-full transition-all group/logout relative">
          <LogOut size={20} className="shrink-0" />
          <span
            className={`font-medium transition-all duration-300 overflow-hidden whitespace-nowrap ${
              isCollapsed ? "lg:w-0 lg:opacity-0" : "w-auto opacity-100"
            }`}
          >
            Logout
          </span>
          {isCollapsed && (
            <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-card border border-border rounded-lg text-xs text-text-primary opacity-0 lg:group-hover/logout:opacity-100 transition-opacity whitespace-nowrap z-60 pointer-events-none shadow-xl">
              Logout
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
