import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { useAppStore } from '../../store/useAppStore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockAttendanceStats } from '../../data/mockData';
import { Users, Calendar, Clock, ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export const DashboardOverview = () => {
  const { teamMembers, leaves, announcements } = useAppStore();
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-gradient pb-2">Overview</h2>
          <p className="text-muted-foreground font-medium">Welcome back, Samay! Here's what's happening today.</p>
        </div>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <motion.div variants={item} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 400 }}>
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-lg overflow-hidden relative">
            <div className="absolute right-0 top-0 w-24 h-24 bg-brand-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Total Team</CardTitle>
              <div className="p-2 bg-brand-50 dark:bg-brand-500/10 rounded-xl text-brand-600 dark:text-brand-400">
                <Users className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">{teamMembers.length}</div>
              <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1 font-semibold">
                <TrendingUp size={14} /> +2 this month
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={item} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 400 }}>
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-lg overflow-hidden relative">
            <div className="absolute right-0 top-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Pending Leaves</CardTitle>
              <div className="p-2 bg-amber-50 dark:bg-amber-500/10 rounded-xl text-amber-600 dark:text-amber-400">
                <Calendar className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">{pendingLeaves}</div>
              <p className="text-sm text-muted-foreground mt-1 font-medium">Require your action</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 400 }}>
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-lg overflow-hidden relative">
            <div className="absolute right-0 top-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Avg Work Hours</CardTitle>
              <div className="p-2 bg-purple-50 dark:bg-purple-500/10 rounded-xl text-purple-600 dark:text-purple-400">
                <Clock className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">7.8h</div>
              <p className="text-sm text-muted-foreground mt-1 font-medium">Across the team</p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={item} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 400 }}>
          <Card className="bg-gradient-to-br from-brand-600 to-purple-600 text-white border-transparent shadow-xl shadow-brand-500/20 overflow-hidden relative cursor-pointer group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
            <div className="absolute -right-4 -top-4 bg-white/20 p-4 rounded-full group-hover:scale-150 transition-transform duration-500">
              <ArrowUpRight className="h-6 w-6 text-white" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-bold text-brand-100 uppercase tracking-wider">Latest News</CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-xl font-bold leading-tight line-clamp-1">{announcements[0]?.title}</div>
              <p className="text-sm text-brand-200 mt-2 line-clamp-2 leading-relaxed">{announcements[0]?.content}</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-7"
      >
        <Card className="col-span-4 border-border/50 shadow-xl shadow-brand-500/5 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Attendance Trends</CardTitle>
            <CardDescription>Average working hours over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockAttendanceStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--border)" opacity={0.5} />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                    cursor={{ stroke: '#6366f1', strokeWidth: 2, strokeDasharray: '4 4' }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-border/50 shadow-xl shadow-brand-500/5 bg-card/80 backdrop-blur-sm flex flex-col">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Recent Leaves</CardTitle>
            <CardDescription>Status of the latest applications</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              {leaves.slice(0, 4).map((leave, i) => (
                <motion.div 
                  key={leave.id} 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-bold">{leave.type} Leave</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar size={12} /> {leave.startDate}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm
                    ${leave.status === 'Approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 
                      leave.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : 
                      'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'}`}>
                    {leave.status}
                  </div>
                </motion.div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 rounded-xl border border-border/50 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              View All Requests
            </button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
