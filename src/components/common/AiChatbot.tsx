import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { COMPANY_INFO, VERIFIED_PORTFOLIO } from '@/data/mockData';
import { storageService } from '@/services/storageService';
import { toast } from 'sonner';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  isLeadForm?: boolean;
  suggestedAction?: {
    type: 'whatsapp' | 'quote' | 'portfolio';
    label: string;
    url?: string;
  };
}

export const AiChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [leadFormState, setLeadFormState] = useState({
    name: '',
    email: '',
    mobile: '',
    submitted: false,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize greeting on first open and listen to global open event
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome-1',
          sender: 'bot',
          text: `Greetings. I am ADYANTA's Grounded AI Assistant. I provide verified answers regarding our software engineering capabilities, municipal e-governance portals, and enterprise platforms. How may I assist you today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }

    const handleCustomOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      if (customEvent.detail?.prompt) {
        setTimeout(() => {
          handleSend(customEvent.detail.prompt);
        }, 300);
      }
    };

    window.addEventListener('open-ai-chatbot', handleCustomOpen);
    return () => window.removeEventListener('open-ai-chatbot', handleCustomOpen);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = [
    'Explore E-Governance Portals',
    'Navi Mumbai Office Location',
    'Verified Production Projects',
    'Get a Project Quote',
    'Connect on WhatsApp',
  ];

  // Grounded Retrieval Engine
  const answerQuery = (userQuery: string): { text: string; action?: Message['suggestedAction']; showLead?: boolean } => {
    const q = userQuery.toLowerCase();
    const kb = storageService.getChatbotKnowledge();

    // Check specific knowledge items
    for (const item of kb) {
      const match = item.keywords.some((k) => q.includes(k.toLowerCase()));
      if (match) {
        let action: Message['suggestedAction'];
        if (q.includes('quote') || q.includes('price') || q.includes('cost')) {
          action = { type: 'quote', label: 'Open Quote Wizard', url: '/get-a-quote' };
        } else if (q.includes('whatsapp') || q.includes('chat')) {
          action = { type: 'whatsapp', label: 'Chat on WhatsApp (+91 90047 63926)', url: COMPANY_INFO.whatsappUrl };
        } else if (q.includes('portfolio') || q.includes('project')) {
          action = { type: 'portfolio', label: 'View 12 Verified Case Studies', url: '/portfolio' };
        }
        return { text: item.answer, action, showLead: q.includes('quote') || q.includes('cost') || q.includes('contact') };
      }
    }

    // Default grounded fallback
    if (q.includes('portfolio') || q.includes('pmc') || q.includes('umc') || q.includes('case study')) {
      return {
        text: `ADYANTA has engineered 12 verified production deployments, including Panvel Municipal Corporation (PMC Fire Brigade NOC at fire.smartpmc.co.in, Marriage Registration, Animal Licensing) and Ulhasnagar Municipal Corporation (UMC Divyang Welfare at umc.divyangyojana.com, Marriage Registration, Pandal Registration), as well as Shiv Shakkti Process Equipment and Jett4.`,
        action: { type: 'portfolio', label: 'Browse Verified Portfolio', url: '/portfolio' },
      };
    }

    if (q.includes('quote') || q.includes('cost') || q.includes('pricing') || q.includes('budget') || q.includes('hire')) {
      return {
        text: `Our software engineering projects typically range between ₹2L to ₹30L+ depending on statutory complexity, security audits, and deployment specifications. Would you like to submit your contact details for an official architectural proposal?`,
        showLead: true,
        action: { type: 'quote', label: 'Launch Quote Wizard', url: '/get-a-quote' },
      };
    }

    if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('address') || q.includes('location')) {
      return {
        text: `Our headquarters is in ${COMPANY_INFO.location}. You can call us directly at ${COMPANY_INFO.phone} or email ${COMPANY_INFO.email}. Operating hours: ${COMPANY_INFO.hours}.`,
        action: { type: 'whatsapp', label: 'Connect on WhatsApp', url: COMPANY_INFO.whatsappUrl },
      };
    }

    return {
      text: `ADYANTA Technologies Pvt. Ltd. (tagline "FROM ORIGIN TO INFINITY") specializes in sovereign e-governance systems, custom Laravel/React applications, AI automation, and cloud security. For specific RFP requirements, please provide your contact details below or chat directly with our engineering coordinators.`,
      showLead: true,
      action: { type: 'whatsapp', label: 'WhatsApp +91 90047 63926', url: COMPANY_INFO.whatsappUrl },
    };
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = answerQuery(query);
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: response.action,
        isLeadForm: response.showLead,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      // Save transcript to storage
      storageService.saveChatTranscript([...messages, userMsg, botMsg]);
    }, 550);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadFormState.name || !leadFormState.email || !leadFormState.mobile) {
      toast.error('Please enter name, email, and mobile number.');
      return;
    }

    storageService.createLead({
      name: leadFormState.name,
      email: leadFormState.email,
      mobile: leadFormState.mobile,
      requirement: `[AI Chatbot Lead] Inquired during chat session. Last query: ${messages[messages.length - 2]?.text || 'General Inquiry'}`,
      source: 'AI Chatbot',
      pageUrl: window.location.pathname,
      status: 'New',
      priority: 'High',
    });

    setLeadFormState((prev) => ({ ...prev, submitted: true }));
    toast.success('Your contact information has been routed to our technical lead.');

    setMessages((prev) => [
      ...prev,
      {
        id: `ack-${Date.now()}`,
        sender: 'bot',
        text: `Thank you, ${leadFormState.name}. Your inquiry has been registered in our CRM. A senior technical coordinator will contact you shortly via ${leadFormState.mobile}. You may also connect via WhatsApp for immediate coordination.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: {
          type: 'whatsapp',
          label: 'Immediate WhatsApp Handoff',
          url: COMPANY_INFO.whatsappUrl,
        },
      },
    ]);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-primary text-primary-foreground p-3.5 rounded-full shadow-2xl hover:scale-105 transition-all border border-accent/40 flex items-center gap-2 group cursor-pointer"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-accent" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <span className="text-xs font-semibold pr-1.5 hidden sm:inline">
            AI Assistant
          </span>
        </button>
      )}

      {/* Chat Drawer Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[85vh] sm:max-h-[600px] h-[550px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="px-4 py-3.5 bg-primary text-primary-foreground border-b border-border flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold flex items-center gap-1.5">
                  ADYANTA AI Assistant
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-accent/20 text-accent font-normal">
                    Grounded
                  </span>
                </h3>
                <p className="text-[10px] text-primary-foreground/70">
                  Navi Mumbai Engineering Office
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Handoff to WhatsApp"
                className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-400 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 bg-muted/40 border-b border-border/50 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none text-[11px] shrink-0">
            {quickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-full bg-card border border-border text-foreground/80 hover:border-accent hover:text-accent transition-colors shrink-0 cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 space-y-2 ${
                    m.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-xs'
                      : 'bg-muted/70 text-foreground border border-border/60 rounded-bl-xs'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>

                  {/* Suggested Action Button */}
                  {m.suggestedAction && (
                    <div className="pt-1">
                      {m.suggestedAction.url?.startsWith('http') ? (
                        <a
                          href={m.suggestedAction.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent text-accent-foreground font-semibold text-[11px] hover:opacity-90 transition-opacity"
                        >
                          <span>{m.suggestedAction.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <a
                          href={m.suggestedAction.url}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent text-accent-foreground font-semibold text-[11px] hover:opacity-90 transition-opacity"
                        >
                          <span>{m.suggestedAction.label}</span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* In-Chat Lead Form */}
                  {m.isLeadForm && !leadFormState.submitted && (
                    <form
                      onSubmit={handleLeadSubmit}
                      className="mt-2 pt-2 border-t border-border/40 space-y-2 text-foreground"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-accent block">
                        Quick Contact Handoff
                      </span>
                      <Input
                        placeholder="Your Name"
                        value={leadFormState.name}
                        onChange={(e) =>
                          setLeadFormState({ ...leadFormState, name: e.target.value })
                        }
                        className="h-8 text-xs bg-card"
                        required
                      />
                      <Input
                        type="email"
                        placeholder="Corporate Email"
                        value={leadFormState.email}
                        onChange={(e) =>
                          setLeadFormState({ ...leadFormState, email: e.target.value })
                        }
                        className="h-8 text-xs bg-card"
                        required
                      />
                      <Input
                        type="tel"
                        placeholder="Mobile / WhatsApp Number"
                        value={leadFormState.mobile}
                        onChange={(e) =>
                          setLeadFormState({ ...leadFormState, mobile: e.target.value })
                        }
                        className="h-8 text-xs bg-card"
                        required
                      />
                      <Button
                        type="submit"
                        size="sm"
                        className="w-full bg-accent text-accent-foreground h-8 text-[11px] font-semibold"
                      >
                        Submit Contact Details
                      </Button>
                    </form>
                  )}
                </div>

                <span className="text-[9px] text-muted-foreground mt-1 px-1">
                  {m.timestamp}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground p-2">
                <Bot className="w-3.5 h-3.5 text-accent animate-spin" />
                <span>Checking verified knowledge base...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-card border-t border-border flex items-center gap-2 shrink-0">
            <Input
              placeholder="Ask about services, PMC/UMC portals, quote..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              className="h-9 text-xs"
            />
            <Button
              onClick={() => handleSend()}
              size="sm"
              className="bg-primary text-primary-foreground h-9 w-9 p-0 shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
