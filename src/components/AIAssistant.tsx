import React, { useState, useRef, useEffect } from 'react';
import { Coffee, Send, X, MessageCircle, Sparkles, User, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

const CAFE_INFO = {
  hours: "We're open daily from 7:00 AM to 11:00 PM. 🕒",
  location: "You can find us at 1st Floor, E89, Gokul Nagar Rd, behind BP Petrol Bunk, Sainikpuri, Secunderabad. 📍",
  menu: "Our favorites include Cold Coffees like Café Frappé, Indulgent Sundaes, and our signature Continental Sizzlers! 🥐☕",
  wifi: "Yes! We have free high-speed Wi-Fi for all our customers. Perfect for working or hanging out! 💻",
  contact: "Feel free to call us at +91 99930 95757. 📧",
  events: "We're a favorite hangout in Sainikpuri for friends, couples, and families! 🎶🎨",
  default: "I'm not quite sure about that, but I'd love to help! You can ask me about our hours, location, menu, or Wi-Fi. Or call us at +91 99930 95757! ☕"
};

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi there! I'm the Coffee Cup Bot. How can I help you brew up something special today? ☕" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (input: string): string => {
    const text = input.toLowerCase();
    if (text.includes('hour') || text.includes('time') || text.includes('open') || text.includes('close')) return CAFE_INFO.hours;
    if (text.includes('location') || text.includes('where') || text.includes('address') || text.includes('find') || text.includes('sainikpuri')) return CAFE_INFO.location;
    if (text.includes('menu') || text.includes('drink') || text.includes('food') || text.includes('eat') || text.includes('coffee') || text.includes('latte') || text.includes('frappe') || text.includes('shake')) return CAFE_INFO.menu;
    if (text.includes('wifi') || text.includes('internet') || text.includes('work')) return CAFE_INFO.wifi;
    if (text.includes('contact') || text.includes('email') || text.includes('phone') || text.includes('call') || text.includes('number')) return CAFE_INFO.contact;
    if (text.includes('event') || text.includes('jazz') || text.includes('workshop') || text.includes('music') || text.includes('story') || text.includes('about')) return CAFE_INFO.events;
    if (text.includes('hi') || text.includes('hello') || text.includes('hey')) return "Hello! How can I help you today? ☕";
    if (text.includes('thanks') || text.includes('thank you')) return "You're very welcome! Hope to see you at The Coffee Cup soon! 😊";
    
    return CAFE_INFO.default;
  };

  const handleSend = () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    // Simulate a small delay for a more "natural" feel
    setTimeout(() => {
      const botResponse = getResponse(userMessage);
      setMessages(prev => [...prev, { role: 'model', text: botResponse }]);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[500px] bg-off-white rounded-2xl shadow-2xl border border-coffee-brown/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-coffee-brown p-4 flex items-center justify-between text-off-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-off-white/20 rounded-full flex items-center justify-center">
                  <Coffee className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg leading-tight">Coffee Cup Bot</h3>
                  <p className="text-xs opacity-70">Automated Assistant</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-off-white/50">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'user' ? 'bg-rust text-white' : 'bg-coffee-brown text-white'
                    }`}>
                      {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-rust text-white rounded-tr-none' 
                        : 'bg-white text-charcoal shadow-sm border border-coffee-brown/5 rounded-tl-none'
                    }`}>
                      <div className="prose prose-sm max-w-none">
                        <Markdown>{msg.text}</Markdown>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-coffee-brown/5 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-coffee-brown/30 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-coffee-brown/30 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-coffee-brown/30 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-coffee-brown/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our coffee..."
                  className="w-full pl-4 pr-12 py-3 bg-off-white rounded-full border border-coffee-brown/10 focus:outline-none focus:ring-2 focus:ring-coffee-brown/20 text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 bg-coffee-brown text-off-white rounded-full hover:bg-rust transition-colors disabled:opacity-50 disabled:hover:bg-coffee-brown"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-center mt-2 text-charcoal/40 flex items-center justify-center gap-1">
                Automated Assistant <Sparkles className="w-2 h-2" />
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-coffee-brown text-off-white rounded-full shadow-lg flex items-center justify-center hover:bg-rust transition-colors relative group"
      >
        {isOpen ? <X className="w-7 h-7" /> : <Coffee className="w-7 h-7" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rust rounded-full border-2 border-off-white animate-pulse" />
        )}
        
        {/* Tooltip */}
        {!isOpen && (
          <div className="absolute right-full mr-4 px-3 py-1.5 bg-charcoal text-off-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat with Coffee Cup Bot
          </div>
        )}
      </motion.button>
    </div>
  );
};
