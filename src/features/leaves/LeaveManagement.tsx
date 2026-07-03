import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Textarea } from '../../components/ui/Textarea';
import { useAppStore } from '../../store/useAppStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Calendar as CalendarIcon, CheckCircle2, Clock, XCircle, ArrowRight } from 'lucide-react';
import type { LeaveRequest } from '../../data/mockData';

export const LeaveManagement = () => {
  const { leaves, addLeaveRequest } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    type: 'Sick' as LeaveRequest['type'],
    reason: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLeaveRequest(formData);
    setIsModalOpen(false);
    setFormData({ startDate: '', endDate: '', type: 'Sick', reason: '' });
  };

  const getStatusConfig = (status: string) => {
    switch(status) {
      case 'Approved': return { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-500/20', icon: <CheckCircle2 size={14} /> };
      case 'Rejected': return { color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-100 dark:bg-rose-500/20', icon: <XCircle size={14} /> };
      default: return { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-500/20', icon: <Clock size={14} /> };
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6"
      >
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-gradient pb-2">Leave Management</h2>
          <p className="text-muted-foreground font-medium">Request time off and track your leave history effortlessly.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2 rounded-2xl h-12 px-6 bg-brand-600 hover:bg-brand-700 shadow-xl shadow-brand-500/30 transition-all hover:scale-105 active:scale-95 text-white font-bold">
          <Plus size={20} strokeWidth={2.5} /> New Request
        </Button>
      </motion.div>

      <Card className="border-border/50 shadow-xl shadow-brand-500/5 bg-card/80 backdrop-blur-md overflow-hidden rounded-[2rem]">
        <CardHeader className="bg-muted/30 border-b border-border/50 pb-6 px-8 pt-8">
          <CardTitle className="text-2xl flex items-center gap-3 font-bold">
            <div className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400">
              <CalendarIcon size={22} />
            </div>
            Leave History
          </CardTitle>
          <CardDescription className="text-base mt-2 ml-14">Your recent applications and their current status.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/40 text-muted-foreground uppercase text-xs tracking-wider border-b border-border/50">
                <tr>
                  <th className="px-8 py-5 font-bold">Leave Type</th>
                  <th className="px-8 py-5 font-bold">Duration</th>
                  <th className="px-8 py-5 font-bold">Reason</th>
                  <th className="px-8 py-5 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50 bg-card">
                {leaves.map((leave, idx) => {
                  const statusConfig = getStatusConfig(leave.status);
                  return (
                    <motion.tr 
                      key={leave.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="hover:bg-muted/50 transition-colors group cursor-pointer"
                    >
                      <td className="px-8 py-6 font-bold text-foreground text-base group-hover:text-brand-600 transition-colors">{leave.type}</td>
                      <td className="px-8 py-6 text-muted-foreground font-medium">
                        <div className="flex items-center gap-2">
                          {leave.startDate} <ArrowRight size={14} className="text-muted-foreground/50"/> {leave.endDate}
                        </div>
                      </td>
                      <td className="px-8 py-6 max-w-[250px] truncate text-muted-foreground font-medium" title={leave.reason}>
                        {leave.reason || 'No reason provided'}
                      </td>
                      <td className="px-8 py-6">
                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm ${statusConfig.bg} ${statusConfig.color}`}>
                          {statusConfig.icon} {leave.status}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Redesigned Premium Glass Modal (Clean & Apple-like) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-lg"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-card rounded-[2rem] shadow-2xl border border-border z-10 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 sm:px-10 sm:pt-10 border-b border-border/50">
                <div>
                  <h3 className="text-2xl font-black text-foreground">Request Time Off</h3>
                  <p className="text-muted-foreground text-sm font-medium mt-1">Submit your leave request. Approvals usually take 1-2 business days.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="rounded-full p-2.5 bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors self-start">
                  <X size={20} />
                </button>
              </div>

              {/* Form */}
              <div className="p-6 sm:p-10 bg-card">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="startDate" className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Start Date</Label>
                      <Input 
                        id="startDate" 
                        type="date" 
                        required
                        className="h-14 rounded-2xl bg-muted/30 hover:bg-muted/50 border-transparent focus-visible:bg-background focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/10 font-semibold text-[15px] px-4 transition-all shadow-sm"
                        value={formData.startDate}
                        onChange={e => setFormData({...formData, startDate: e.target.value})}
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="endDate" className="text-xs uppercase tracking-wider text-muted-foreground font-bold">End Date</Label>
                      <Input 
                        id="endDate" 
                        type="date" 
                        required
                        className="h-14 rounded-2xl bg-muted/30 hover:bg-muted/50 border-transparent focus-visible:bg-background focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/10 font-semibold text-[15px] px-4 transition-all shadow-sm"
                        value={formData.endDate}
                        onChange={e => setFormData({...formData, endDate: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Leave Type</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {['Sick', 'Vacation', 'Personal', 'Maternity', 'Other'].map((type) => (
                        <div 
                          key={type}
                          onClick={() => setFormData({...formData, type: type as any})}
                          className={`cursor-pointer rounded-2xl border-2 p-3 text-center text-sm font-bold transition-all
                            ${formData.type === type 
                              ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-md scale-[1.02] dark:bg-brand-500/20 dark:text-brand-300' 
                              : 'border-transparent bg-muted/30 hover:bg-muted/60 text-muted-foreground hover:text-foreground'}`}
                        >
                          {type}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="reason" className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Reason (Optional)</Label>
                    <Textarea 
                      id="reason" 
                      placeholder="Briefly explain your reason..."
                      className="resize-none h-32 rounded-2xl bg-muted/30 hover:bg-muted/50 border-transparent focus-visible:bg-background focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/10 font-medium text-[15px] p-5 transition-all shadow-sm"
                      value={formData.reason}
                      onChange={e => setFormData({...formData, reason: e.target.value})}
                    />
                  </div>

                  <div className="pt-4 flex justify-end gap-4 mt-8">
                    <Button type="button" variant="ghost" className="rounded-2xl h-12 px-6 font-bold text-muted-foreground hover:text-foreground hover:bg-muted/80" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="rounded-2xl h-12 px-8 bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/20 text-white font-bold transition-transform hover:scale-105 active:scale-95">
                      Submit Request
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
