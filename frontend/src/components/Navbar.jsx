import { Search, Bell, Menu, LogOut, ChevronDown } from 'lucide-react';
import useAuthStore from '../store/auth.store';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuthStore();
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(navigate);
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-10 w-full">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-text-secondary hover:bg-surface rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>

        <div className="relative max-w-md w-full hidden sm:block">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" 
            size={18} 
          />
          <input 
            type="text" 
            placeholder="Search..."
            className="w-full bg-surface border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 text-text-primary placeholder:text-text-muted outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Mobile Search Button */}
        <button className="sm:hidden p-2 text-text-secondary hover:bg-surface rounded-full transition-all">
          <Search size={20} />
        </button>

        <button className="p-2 text-text-secondary hover:bg-surface rounded-full relative transition-all group">
          <Bell size={20} className="group-hover:text-primary transition-colors" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-danger rounded-full border-2 border-background"></span>
        </button>

        <div className="h-8 w-px bg-border hidden md:block"></div>

        <div 
          className="relative flex items-center gap-2 md:gap-3 cursor-pointer group"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-text-primary leading-tight group-hover:text-primary transition-colors">
              {user?.name || "User"}
            </p>
            <p className="text-xs text-text-muted leading-tight whitespace-nowrap">
              {user?.email || "Apply Smartly Member"}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 border border-primary/30 overflow-hidden ring-2 ring-transparent group-hover:ring-primary/50 transition-all">
              <img 
                src={user?.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                alt="User profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <ChevronDown size={16} className={`text-text-muted transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </div>

          {/* Profile Dropdown */}
          {showDropdown && (
            <div className="absolute top-full right-0 mt-3 w-64 bg-white border border-border rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 origin-top-right">
              <div className="p-4 border-b border-border flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src={user?.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="avatar" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 leading-none mb-1">{user?.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
              </div>
              
              <div className="p-2">
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2.5 flex items-center gap-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-sm font-semibold"
                >
                  <LogOut size={18} className="text-gray-500" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>

  );
};

export default Navbar;
