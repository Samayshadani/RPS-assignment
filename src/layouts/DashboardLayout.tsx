import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Bell, 
  Moon, 
  Sun,
  Menu,
  X,
  Sparkles,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem = ({ icon, label, active, onClick }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "relative flex w-full items-center space-x-3 rounded-xl px-4 py-3 text-sm font-medium transition-all group",
      active 
        ? "text-brand-600 dark:text-brand-400" 
        : "text-muted-foreground hover:text-foreground"
    )}
  >
    {active && (
      <motion.div 
        layoutId="activeTab"
        className="absolute inset-0 bg-brand-500/10 dark:bg-brand-500/20 rounded-xl"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    )}
    <span className="relative z-10 group-hover:scale-110 transition-transform">{icon}</span>
    <span className="relative z-10">{label}</span>
  </button>
);

export const DashboardLayout = ({ children, currentTab, setCurrentTab }: { children: React.ReactNode, currentTab: string, setCurrentTab: (tab: string) => void }) => {
  const { theme, toggleTheme } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'leaves', label: 'Leave Management', icon: <Calendar size={20} /> },
    { id: 'directory', label: 'Team Directory', icon: <Users size={20} /> },
    { id: 'announcements', label: 'Announcements', icon: <Bell size={20} /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed dark:bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] transition-colors duration-500">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 transform border-r border-border/50 bg-card/80 backdrop-blur-xl transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 shadow-2xl lg:shadow-none",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-20 items-center justify-between border-b border-border/50 px-6">
          <div className="flex items-center space-x-2 font-black text-2xl text-gradient">
            <Sparkles className="h-6 w-6 text-brand-500" />
            <span>EmpDash</span>
          </div>
          <button className="lg:hidden p-2 rounded-full hover:bg-muted" onClick={() => setSidebarOpen(false)}>
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>
        
        <div className="flex flex-col justify-between h-[calc(100vh-5rem)] p-4">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={currentTab === item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setSidebarOpen(false);
                }}
              />
            ))}
          </nav>
          
          <div className="rounded-2xl bg-gradient-to-br from-brand-500/10 to-purple-500/10 border border-brand-500/20 p-5 backdrop-blur-md relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="absolute inset-0 bg-brand-500/5 group-hover:bg-brand-500/10 transition-colors"></div>
            <div className="flex items-center space-x-4 mb-4 relative z-10">
              <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-brand-500 shadow-sm bg-card group-hover:scale-110 transition-transform">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Samay" alt="Avatar" />
              </div>
              <div>
                <p className="text-sm font-bold">Samay</p>
                <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">Frontend Dev</p>
              </div>
            </div>
            <Button variant="outline" className="w-full text-xs h-9 rounded-xl relative z-10 bg-card/50 border-border/50 hover:bg-card">
              View Profile
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden relative">
        <header className="flex h-20 items-center justify-between border-b border-border/50 bg-card/50 backdrop-blur-xl px-6 lg:px-10 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center lg:hidden">
            <button onClick={() => setSidebarOpen(true)} className="mr-4 p-2 rounded-full hover:bg-muted">
              <Menu size={20} className="text-muted-foreground" />
            </button>
            <span className="font-bold text-lg">{navItems.find(i => i.id === currentTab)?.label}</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-4 flex-1">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full h-10 pl-10 pr-4 rounded-full bg-muted/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button onClick={toggleTheme} className="flex items-center justify-center h-10 w-10 rounded-full border border-border/50 bg-card/50 hover:bg-muted transition-colors shadow-sm">
              <motion.div initial={false} animate={{ rotate: theme === 'dark' ? 180 : 0 }}>
                {theme === 'dark' ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-slate-600" />}
              </motion.div>
            </button>
            <button className="relative flex items-center justify-center h-10 w-10 rounded-full border border-border/50 bg-card/50 hover:bg-muted transition-colors shadow-sm">
              <Bell size={18} className="text-muted-foreground" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-6 lg:p-10 scroll-smooth">
          <motion.div 
            key={currentTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-7xl"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
};
