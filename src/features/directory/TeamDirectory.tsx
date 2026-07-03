import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { useAppStore } from '../../store/useAppStore';
import { Search, Filter, Mail, MessageSquare, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TeamDirectory = () => {
  const { teamMembers } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const roles = ['All', ...Array.from(new Set(teamMembers.map(m => m.department)))];

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          member.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'All' || member.department === filterRole;
    return matchesSearch && matchesRole;
  });

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
      >
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-gradient pb-2">Team Directory</h2>
          <p className="text-muted-foreground">Find and connect with your colleagues instantly.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-500" />
            <Input 
              placeholder="Search by name or role..." 
              className="pl-10 h-11 rounded-xl border-border/50 bg-card shadow-sm transition-all focus-visible:ring-brand-500 focus-visible:shadow-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {/* Custom Animated Dropdown to fix Dark Mode native select issue */}
          <div className="relative w-full sm:w-48" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-between h-11 w-full rounded-xl border border-border/50 bg-card px-4 py-2 text-sm shadow-sm transition-all hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-brand-500" />
                <span className="font-medium">{filterRole}</span>
              </div>
              <ChevronDown className={`h-4 w-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-50 mt-2 w-full rounded-xl border border-border/50 bg-card shadow-xl overflow-hidden glass"
                >
                  <div className="py-1">
                    {roles.map(role => (
                      <button
                        key={role}
                        onClick={() => {
                          setFilterRole(role);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-brand-500/10 hover:text-brand-600 dark:hover:text-brand-400
                          ${filterRole === role ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold' : 'text-foreground'}`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filteredMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(5px)" }}
              transition={{ duration: 0.3, delay: idx * 0.05, type: 'spring' }}
            >
              <Card className="overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 transition-all hover:shadow-2xl hover:shadow-brand-500/10 group cursor-pointer h-full flex flex-col">
                <div className="h-28 bg-gradient-to-br from-brand-400 to-purple-600 dark:from-brand-800 dark:to-purple-900 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                  {/* Decorative background circle */}
                  <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-2xl group-hover:bg-white/20 transition-all"></div>
                </div>
                <CardContent className="p-6 relative pt-0 flex-1 flex flex-col">
                  <div className="absolute -top-12 left-6">
                    <div className="relative">
                      <motion.img 
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        src={member.avatarUrl} 
                        alt={member.name} 
                        className="h-24 w-24 rounded-full border-4 border-card bg-muted shadow-lg object-cover"
                      />
                      <span className={`absolute bottom-2 right-2 h-4 w-4 rounded-full border-2 border-card shadow-sm
                        ${member.status === 'online' ? 'bg-green-500' : 
                          member.status === 'offline' ? 'bg-slate-400' : 
                          member.status === 'in-meeting' ? 'bg-red-500' : 'bg-yellow-500'}`} 
                        title={member.status}
                      />
                    </div>
                  </div>
                  <div className="pt-14 flex-1">
                    <h3 className="font-bold text-xl group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{member.name}</h3>
                    <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mt-1">{member.role}</p>
                    <p className="text-xs text-muted-foreground mt-1 bg-muted inline-block px-2 py-1 rounded-md">{member.department}</p>
                    
                    <div className="mt-6 flex gap-3 pt-4 border-t border-border/50">
                      <button className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 dark:bg-brand-500/10 dark:hover:bg-brand-500/20 dark:text-brand-300 py-2.5 text-xs font-semibold transition-colors">
                        <MessageSquare size={16} /> Chat
                      </button>
                      <button className="flex items-center justify-center rounded-xl bg-muted hover:bg-muted/80 text-foreground py-2.5 px-3 transition-colors">
                        <Mail size={16} />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredMembers.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full py-20 text-center flex flex-col items-center justify-center"
          >
            <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-4">
              <Search size={40} className="text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-bold">No results found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters to find what you're looking for.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
