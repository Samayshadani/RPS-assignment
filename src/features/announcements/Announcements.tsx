import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAppStore } from '../../store/useAppStore';
import { Sparkles, Calendar as CalendarIcon, User, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

export const Announcements = () => {
  const { announcements } = useAppStore();
  const [selectedNews, setSelectedNews] = useState<string | null>(null);
  const [summarizedId, setSummarizedId] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?auto=format&fit=crop&q=80&w=1200", // Event / Townhall
    "https://images.unsplash.com/photo-1505751172876-fa1923c5c522?auto=format&fit=crop&q=80&w=1200", // Health / Wellness
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200", // Party
  ];

  const handleSummarize = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (summarizedId === id) return;
    
    setIsSummarizing(true);
    setTimeout(() => {
      setSummarizedId(id);
      setIsSummarizing(false);
    }, 1200);
  };

  const mockSummaries: Record<string, string[]> = {
    a1: ['Discuss Q4 performance & Q1 goals', 'Celebrate top performers', 'Lunch provided'],
    a2: ['New health provider starting next month', 'Better dental & vision coverage', 'Wait for enrollment email'],
    a3: ['Holiday party at Grand Hotel', 'RSVP by Friday', 'Festive casual dress code'],
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto space-y-4"
      >
        <h2 className="text-5xl font-black tracking-tight text-gradient">Company News</h2>
        <p className="text-lg text-muted-foreground font-medium">
          Stay updated with the latest announcements, events, and important company updates curated just for you.
        </p>
      </motion.div>

      {/* Masonry / Grid Layout for Announcements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {announcements.map((announcement, idx) => (
          <motion.div
            key={announcement.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
            onClick={() => setSelectedNews(announcement.id)}
          >
            <Card className="h-full overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-brand-500/20 transition-all flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7 }}
                  src={images[idx % images.length]} 
                  alt={announcement.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 z-20">
                  <div className="bg-white/90 dark:bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                    {format(new Date(announcement.date), 'MMM dd')}
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-600 dark:text-brand-400 mb-3 uppercase tracking-wider">
                  <User size={14} /> {announcement.author}
                </div>
                <h3 className="text-2xl font-bold mb-3 leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {announcement.title}
                </h3>
                <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed mb-6 flex-1">
                  {announcement.content}
                </p>
                
                <div className="pt-4 border-t border-border/50 flex items-center justify-between mt-auto">
                  <span className="text-sm font-bold text-foreground group-hover:text-brand-500 transition-colors flex items-center gap-2">
                    Read Article <motion.span className="inline-block" group-hover={{ x: 5 }}>→</motion.span>
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Article Read Modal / Expanded View */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={() => setSelectedNews(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-[2rem] shadow-2xl border border-border z-10 overflow-hidden flex flex-col"
            >
              {(() => {
                const article = announcements.find(a => a.id === selectedNews);
                const articleIndex = announcements.findIndex(a => a.id === selectedNews);
                if (!article) return null;

                return (
                  <>
                    <div className="relative h-64 sm:h-80 w-full shrink-0">
                      <img src={images[articleIndex % images.length]} alt="Article Header" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <button onClick={() => setSelectedNews(null)} className="absolute top-6 right-6 rounded-full p-2 bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors">
                        <X size={20} />
                      </button>
                      <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-white pr-6">
                        <div className="flex items-center gap-4 mb-3 text-sm font-semibold opacity-90">
                          <span className="flex items-center gap-1.5"><CalendarIcon size={16}/> {format(new Date(article.date), 'MMMM dd, yyyy')}</span>
                          <span className="flex items-center gap-1.5"><User size={16}/> {article.author}</span>
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-black leading-tight drop-shadow-md">{article.title}</h2>
                      </div>
                    </div>

                    <div className="p-6 sm:p-10 overflow-y-auto flex-1 text-lg text-foreground/90 leading-relaxed space-y-6">
                      <p>{article.content}</p>
                      
                      {/* AI Summary Section */}
                      <div className="mt-10 p-6 bg-gradient-to-br from-brand-50 to-purple-50 dark:from-brand-900/10 dark:to-purple-900/10 rounded-2xl border border-brand-100 dark:border-brand-800/50">
                        {!summarizedId || summarizedId !== article.id ? (
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div>
                              <h4 className="font-bold flex items-center gap-2 mb-1"><Sparkles size={18} className="text-brand-500" /> Need a quick TL;DR?</h4>
                              <p className="text-sm text-muted-foreground">Let our AI assistant summarize the key points for you instantly.</p>
                            </div>
                            <Button 
                              onClick={(e) => handleSummarize(e, article.id)}
                              disabled={isSummarizing}
                              className="w-full sm:w-auto rounded-xl bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/20 text-white"
                            >
                              {isSummarizing ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                                  <Sparkles size={18} className="mr-2" />
                                </motion.div>
                              ) : (
                                <Sparkles size={18} className="mr-2" />
                              )}
                              {isSummarizing ? 'Analyzing...' : 'Generate AI Summary'}
                            </Button>
                          </div>
                        ) : (
                          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 font-bold mb-4 uppercase tracking-wider text-sm">
                              <Sparkles size={18} /> AI Key Takeaways
                            </div>
                            <ul className="space-y-4">
                              {mockSummaries[article.id]?.map((point, i) => (
                                <motion.li 
                                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + (i * 0.1) }}
                                  key={i} 
                                  className="flex gap-3 text-base font-medium"
                                >
                                  <span className="text-brand-500 mt-1"><CheckCircle2 size={18} /></span>
                                  {point}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CheckCircle2 = ({size=24, className=""}:any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
)
