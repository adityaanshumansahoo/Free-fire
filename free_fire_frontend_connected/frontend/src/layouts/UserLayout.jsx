import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { 
  Home, PlusSquare, Shield, Trophy, 
  CheckSquare, Bell, HelpCircle, LogOut, 
  Menu, User, UserCheck, Settings, Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import Drawer from '../components/Drawer';
import NotificationCard from '../components/NotificationCard';
import Button from '../components/Button';
import clsx from 'clsx';

export const UserLayout = () => {
  const { user, logout } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead, settings } = useData();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Filter user notifications
  const userNotifications = notifications.filter(
    (n) => n.userId === user?.id || n.userId === 'all'
  );
  const unreadCount = userNotifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Create Squad', path: '/create-squad', icon: PlusSquare },
    { name: 'My Squads', path: '/my-squads', icon: Shield },
    { name: 'Tournaments', path: '/tournaments', icon: Trophy },
    { name: 'Registered Matches', path: '/registered-matches', icon: CheckSquare },
    { name: 'Results', path: '/results', icon: Trophy },
    { name: 'Notifications', path: '/notifications', icon: Bell, badgeCount: unreadCount },
    { name: 'Help & Support', path: '/help', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-gaming-black flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-gaming-dark/95 border-b border-white/5 backdrop-blur-md px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-gaming-gray hover:text-white transition-colors duration-200"
          >
            <Menu size={24} />
          </button>
          
          <Link to="/" className="flex items-center gap-2">
            <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-gaming-neonPurple to-gaming-neonCyan text-glow-purple uppercase tracking-wider">
              {settings?.logo || '🔥 FF ARENA'}
            </span>
          </Link>
        </div>

        {/* Right Nav Options */}
        <div className="flex items-center gap-4">
          {/* Admin toggle if logged in user is admin */}
          {user?.role === 'admin' && (
            <Link to="/admin">
              <Button variant="outline" size="sm" className="hidden sm:inline-flex gap-1.5 py-1 px-3 text-xs">
                <Settings size={12} />
                Admin Dashboard
              </Button>
            </Link>
          )}

          {/* Notification Bell */}
          <button
            onClick={() => setNotifDrawerOpen(true)}
            className="relative p-2 text-gaming-gray hover:text-white transition-colors duration-200"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-4 w-4 bg-gaming-neonPurple text-white rounded-full text-[9px] font-black flex items-center justify-center shadow-[0_0_8px_rgba(168,85,247,0.7)] animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Profile Menu Toggle */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 border border-white/10 hover:border-gaming-neonPurple/50 rounded-full px-2.5 py-1 bg-gaming-black/50 transition-all duration-300"
            >
              <img
                src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
                alt={user?.name}
                className="h-6 w-6 rounded-full bg-gaming-dark"
              />
              <span className="text-xs font-semibold uppercase tracking-wider text-white hidden md:inline truncate max-w-[80px]">
                {user?.name.split(' ')[0]}
              </span>
            </button>

            {/* Profile Dropdown */}
            {profileDropdownOpen && (
              <>
                <div onClick={() => setProfileDropdownOpen(false)} className="fixed inset-0 z-10" />
                <div className="absolute right-0 mt-2.5 w-48 bg-gaming-card border border-white/10 rounded-md shadow-glass z-20 py-2.5 overflow-hidden animate-fadeIn">
                  <div className="px-4 py-2 border-b border-white/5">
                    <span className="block text-xs font-bold text-white uppercase tracking-wider truncate">
                      {user?.name}
                    </span>
                    <span className="block text-[10px] text-gaming-gray font-mono truncate">
                      UID: {user?.uid}
                    </span>
                  </div>
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gaming-neonCyan hover:bg-white/5 transition-colors duration-200"
                    >
                      <Settings size={14} />
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-400 hover:bg-white/5 transition-colors duration-200"
                  >
                    <LogOut size={14} />
                    Log Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content & Sidebar Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-gaming-dark border-r border-white/5 py-6 px-4 shrink-0">
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    clsx(
                      'flex items-center justify-between px-4 py-3 rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-300 group',
                      isActive
                        ? 'bg-gaming-neonPurple/10 border-l-2 border-gaming-neonPurple text-gaming-neonPurple shadow-[inset_4px_0_10px_rgba(168,85,247,0.05)]'
                        : 'text-gaming-gray hover:text-white hover:bg-white/5'
                    )
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </div>
                  {item.badgeCount > 0 && (
                    <span className="bg-gaming-neonPurple text-white px-2 py-0.5 rounded-full text-[10px] font-black">
                      {item.badgeCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* User profile Summary */}
          <div className="border-t border-white/5 pt-5 mt-auto flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <img
                src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
                alt={user?.name}
                className="h-8 w-8 rounded-full border border-white/10"
              />
              <div className="max-w-[120px]">
                <span className="block text-xs font-bold text-white truncate">{user?.name}</span>
                <span className="block text-[9px] text-gaming-gray uppercase tracking-widest font-bold">Player</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-gaming-gray hover:text-red-400 p-1.5 transition-colors duration-200"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </aside>

        {/* Dynamic page contents scroll frame */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 relative">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Navigation Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="Arena Navigation"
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
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'flex items-center justify-between px-4 py-3 rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-300',
                      isActive
                        ? 'bg-gaming-neonPurple/15 text-gaming-neonPurple border-l-2 border-gaming-neonPurple'
                        : 'text-gaming-gray hover:text-white hover:bg-white/5'
                    )
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </div>
                  {item.badgeCount > 0 && (
                    <span className="bg-gaming-neonPurple text-white px-2 py-0.5 rounded-full text-[9px] font-bold">
                      {item.badgeCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="border-t border-white/5 pt-5 mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
                alt={user?.name}
                className="h-8 w-8 rounded-full border border-white/10"
              />
              <div className="max-w-[120px]">
                <span className="block text-xs font-bold text-white truncate">{user?.name}</span>
                <span className="block text-[9px] text-gaming-gray font-mono">UID: {user?.uid}</span>
              </div>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="text-gaming-gray hover:text-red-400 p-1.5 transition-colors duration-200"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </Drawer>

      {/* Notifications Drawer (Slide-in right) */}
      <Drawer
        isOpen={notifDrawerOpen}
        onClose={() => setNotifDrawerOpen(false)}
        title="Live Feed Notifications"
        position="right"
        width="max-w-sm"
      >
        <div className="flex flex-col h-full">
          {userNotifications.length > 0 && unreadCount > 0 && (
            <button
              onClick={() => markAllNotificationsRead(user?.id)}
              className="text-[10px] text-gaming-neonCyan hover:underline font-bold uppercase tracking-widest text-right mb-4 cursor-pointer"
            >
              Mark all as read
            </button>
          )}

          <div className="flex-1 overflow-y-auto space-y-3">
            {userNotifications.length === 0 ? (
              <div className="py-12 flex flex-col items-center justify-center text-center text-gaming-gray">
                <Bell size={24} className="opacity-20 mb-2 animate-bounce" />
                <span className="text-xs">No notifications yet.</span>
              </div>
            ) : (
              userNotifications.map((notif) => (
                <NotificationCard
                  key={notif.id}
                  notification={notif}
                  onMarkRead={(id) => markNotificationRead(id)}
                />
              ))
            )}
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default UserLayout;
