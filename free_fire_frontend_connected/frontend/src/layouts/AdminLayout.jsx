import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Trophy, CreditCard, 
  Shield, Award, Key, FileText, Image as ImageIcon, 
  Bell, Settings, LogOut, ArrowLeft, Menu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import Drawer from '../components/Drawer';
import clsx from 'clsx';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { settings } = useData();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Tournaments', path: '/admin/tournaments', icon: Trophy },
    { name: 'Payment Approvals', path: '/admin/payments', icon: CreditCard },
    { name: 'Squad List', path: '/admin/squads', icon: Shield },
    { name: 'Leaderboard Results', path: '/admin/results', icon: Award },
    { name: 'Room allocations', path: '/admin/rooms', icon: Key },
    { name: 'Rules & Guidelines', path: '/admin/rules', icon: FileText },
    { name: 'Banner manager', path: '/admin/banners', icon: ImageIcon },
    { name: 'Send Alert Notif', path: '/admin/notifications', icon: Bell },
    { name: 'Branding Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gaming-black flex flex-col">
      {/* Admin Top Navbar */}
      <header className="sticky top-0 z-40 bg-gaming-dark/95 border-b border-gaming-neonCyan/20 backdrop-blur-md px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-gaming-gray hover:text-white transition-colors duration-200"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-black bg-gaming-neonCyan text-black px-2.5 py-0.5 rounded tracking-widest uppercase">
              Admin
            </span>
            <span className="text-sm font-bold text-white uppercase hidden sm:inline">
              {settings?.name || 'Arena Console'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Back to User Dashboard Link */}
          <Link to="/">
            <button className="inline-flex items-center gap-1.5 text-xs text-gaming-gray hover:text-gaming-neonCyan bg-white/5 hover:bg-gaming-neonCyan/10 border border-white/5 hover:border-gaming-neonCyan/20 px-3 py-1.5 rounded transition-all duration-300">
              <ArrowLeft size={12} />
              <span>Player Lobby</span>
            </button>
          </Link>

          <button
            onClick={handleLogout}
            className="text-gaming-gray hover:text-red-400 p-2 transition-colors duration-200"
            title="Log Out"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Main Framework Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar navigation */}
        <aside className="hidden md:flex flex-col w-64 bg-gaming-dark border-r border-white/5 py-6 px-4 shrink-0">
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/admin'}
                  className={({ isActive }) =>
                    clsx(
                      'flex items-center gap-3 px-4 py-3 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-300',
                      isActive
                        ? 'bg-gaming-neonCyan/10 border-l-2 border-gaming-neonCyan text-gaming-neonCyan'
                        : 'text-gaming-gray hover:text-white hover:bg-white/5'
                    )
                  }
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic page contents scroll frame */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer panel */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="Admin Console"
        width="max-w-[260px]"
      >
        <div className="flex flex-col h-full py-4 justify-between">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/admin'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'flex items-center gap-3 px-4 py-3 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-300',
                      isActive
                        ? 'bg-gaming-neonCyan/10 border-l-2 border-gaming-neonCyan text-gaming-neonCyan'
                        : 'text-gaming-gray hover:text-white hover:bg-white/5'
                    )
                  }
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </Drawer>
    </div>
  );
};

export default AdminLayout;
