import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! Welcome to Alanji Computers And Services. I am your automated digital assistant. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: 'CCTV Quote', query: 'I need a CCTV installation quote' },
    { label: 'Repair Service', query: 'How much for a laptop repair?' },
    { label: 'Business Hours', query: 'What are your working hours?' },
    { label: 'Custom Build PC', query: 'Do you assemble custom gaming PCs?' }
  ];

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Generate responsive bot message
    setTimeout(() => {
      const botResponseText = getBotResponse(textToSend);
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  const getBotResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('cctv') || q.includes('camera') || q.includes('security')) {
      return "We offer Hikvision, CP PLUS, and Dahua CCTV installations! Solutions range from Dome cameras for indoor safety to PTZ and weather-proof Bullet cameras for comprehensive monitoring. Would you like to fill out our CCTV Solution request or 'Request a Custom Quote' form on our webpage for pricing details?";
    }
    if (q.includes('repair') || q.includes('fix') || q.includes('service') || q.includes('upgrade')) {
      return "Our repair services include screen replacements, hardware upgrades (RAM/SSD starting from ₹499), diagnostic troubleshooting, OS installs (starting from ₹799), and data recovery. You can directly fill out our 'Book a Service' request form in the Services section for a technician callback!";
    }
    if (q.includes('hour') || q.includes('time') || q.includes('open') || q.includes('close')) {
      return "Alanji Computers and Services is open Monday through Saturday, from 9:30 AM to 7:30 PM. We are closed on Sundays.";
    }
    if (q.includes('custom') || q.includes('assemble') || q.includes('pc') || q.includes('gaming')) {
      return "Yes, we custom-build high-performance gaming, design, and office workstations! We build with components from top brands like Intel, AMD, ASUS, and Corsair, tailored exactly to your budget. Contact us via WhatsApp or our Contact Form for a personalized component list!";
    }
    if (q.includes('price') || q.includes('cost') || q.includes('rate')) {
      return "Our hardware repairs start as low as ₹499, and on-site diagnostics are just ₹299 (fully waived if repaired with us). CCTV kits depend on the number of cameras and storage (NVR/DVR). Please request a quote via our Pricing section for precise rates!";
    }
    if (q.includes('contact') || q.includes('phone') || q.includes('whatsapp') || q.includes('email') || q.includes('call')) {
      return "You can reach us directly via call/WhatsApp at +91 9884292211, email us at alanjiwaseem@gmail.com, or drop by our service center! Use the Contact Us section below for our dynamic Google Map coordinates.";
    }
    return "Thank you for asking! For detailed questions regarding computer repairs, CCTV solutions, or product stock, please leave a message in our Contact form or click our WhatsApp Direct support button below. We are here to help!";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="chatbot-widget-container">
      {/* Chat Trigger Button */}
      {!isOpen && (
        <motion.button
          id="chat-trigger-btn"
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-none bg-brand-panel border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:ring-offset-1 focus:ring-offset-black transition-all cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageSquare className="h-6 w-6" />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-window-box"
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="flex h-[480px] w-[340px] flex-col rounded-none border border-gray-800 bg-brand-panel/95 shadow-2xl backdrop-blur-md sm:w-[380px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-800 bg-brand-bg px-4 py-3 rounded-none">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-sub border border-gray-800 text-cyan-400">
                    <Bot className="h-5 w-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 ring-1 ring-black" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Alanji AI Assist</h3>
                  <p className="text-[9px] font-mono text-cyan-400 uppercase">Support Agent Online</p>
                </div>
              </div>
              <button
                id="chat-close-btn"
                onClick={() => setIsOpen(false)}
                className="rounded-none p-1 text-gray-400 hover:bg-brand-box hover:text-white transition-colors cursor-pointer border border-transparent hover:border-gray-800"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-none px-4 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-cyan-600 text-white font-medium border border-cyan-500/30'
                        : 'bg-brand-box text-gray-200 border border-gray-800'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="block mt-1.5 text-[8px] font-mono text-right opacity-50">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 pt-1 flex flex-wrap gap-1.5 font-sans" id="chat-quick-prompts">
                {quickPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(p.query)}
                    className="rounded-none border border-gray-800 bg-brand-sub px-2.5 py-1 text-[10px] text-cyan-400 hover:bg-brand-box hover:border-cyan-500/40 transition-colors cursor-pointer font-mono"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="border-t border-gray-800 p-3 flex gap-2 bg-brand-bg/80"
              id="chat-input-form"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-none bg-brand-box border border-gray-800 px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-0 transition-colors"
              />
              <button
                type="submit"
                className="flex items-center justify-center rounded-none bg-cyan-600 p-2 text-white hover:bg-cyan-500 transition-colors cursor-pointer border border-cyan-500/20"
                id="chat-submit-btn"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
