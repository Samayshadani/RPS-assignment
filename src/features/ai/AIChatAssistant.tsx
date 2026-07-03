import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const AIChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Hi Samay! I am your AI assistant. How can I help you today? You can ask me about HR policies, team directory, or recent announcements.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = "I'm sorry, I didn't quite catch that. Could you ask about leaves, policies, or announcements?";
      const lower = userMessage.toLowerCase();
      
      if (lower.includes('leave') || lower.includes('holiday')) {
        aiReply = "You can request leaves from the 'Leave Management' tab. Currently, you have 0 pending leaves.";
      } else if (lower.includes('announcement') || lower.includes('news')) {
        aiReply = "The latest announcement is about the Q4 Townhall Meeting. Check the Announcements tab for the AI summary!";
      } else if (lower.includes('hello') || lower.includes('hi')) {
        aiReply = "Hello! How can I assist you with your dashboard today?";
      }

      setMessages(prev => [...prev, { role: 'ai', text: aiReply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[100]">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(true)}
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-2xl transition-all hover:shadow-brand-500/50"
            >
              <div className="absolute inset-0 rounded-full animate-ping bg-brand-500 opacity-20"></div>
              <Sparkles size={24} className="relative z-10" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 30, scale: 0.9, filter: "blur(10px)" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute bottom-0 right-0 w-[340px] sm:w-[400px] overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-border bg-card flex flex-col"
              style={{ height: '550px', maxHeight: '80vh' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between bg-gradient-to-r from-brand-600 to-purple-600 p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                    <Bot size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm tracking-wide">HR AI Assistant</h3>
                    <p className="text-xs text-brand-100 font-medium">Always here to help ✨</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="rounded-full p-2 hover:bg-white/20 transition-colors">
                  <X size={20} />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-background">
                {messages.map((msg, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-[15px] font-medium leading-relaxed
                      ${msg.role === 'user' 
                        ? 'bg-gradient-to-br from-brand-600 to-purple-600 text-white rounded-br-sm shadow-md shadow-brand-500/20' 
                        : 'bg-card border border-border shadow-sm text-foreground rounded-bl-sm'}`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-start">
                    <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm flex gap-1.5 items-center">
                      <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-brand-500 rounded-full"/>
                      <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-purple-500 rounded-full"/>
                      <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-brand-500 rounded-full"/>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-border bg-card p-4">
                <form onSubmit={handleSubmit} className="flex gap-3 relative">
                  <Input 
                    placeholder="Ask me anything..." 
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    className="flex-1 rounded-2xl h-12 bg-muted/50 hover:bg-muted border-transparent focus-visible:bg-background focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/10 transition-all pl-5 pr-14"
                  />
                  <Button type="submit" size="icon" className="absolute right-1 top-1 h-10 w-10 rounded-xl bg-brand-600 hover:bg-brand-700 text-white shadow-md transition-transform hover:scale-105 active:scale-95" disabled={!input.trim()}>
                    <Send size={16} className="-ml-0.5" />
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
