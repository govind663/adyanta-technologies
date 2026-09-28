import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

import {
  MessageSquare,
  X,
  Send,
  Bot,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  isLeadForm?: boolean;
  suggestedAction?: {
    type: "whatsapp" | "quote" | "portfolio";
    label: string;
    url?: string;
  };
}

interface ChatResponse {
  text: string;
  action?: Message["suggestedAction"];
  showLead?: boolean;
}

const getTimestamp = () =>
  new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

export const AiChatbot: React.FC = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "welcome-1",
      sender: "bot",
      text: `Greetings. I am ADYANTA's Grounded AI Assistant. I provide verified answers regarding our software engineering capabilities, municipal e-governance portals, and enterprise platforms. How may I assist you today?`,
      timestamp: getTimestamp(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const [leadFormState, setLeadFormState] = useState({
    name: "",
    email: "",
    mobile: "",
    submitted: false,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickPrompts = [
    "Explore E-Governance Portals",
    "Navi Mumbai Office Location",
    "Verified Production Projects",
    "Get a Project Quote",
    "Connect on WhatsApp",
  ];

  /**
   * ============================================================
   * GROUNDED RETRIEVAL ENGINE
   * ============================================================
   */

  const answerQuery = useCallback(
    (userQuery: string): ChatResponse => {
      const q = userQuery.trim().toLowerCase();
      const kb = storageService.getChatbotKnowledge();

      for (const item of kb) {
        const match = item.keywords.some((keyword) =>
          q.includes(keyword.toLowerCase()),
        );

        if (match) {
          let action: Message["suggestedAction"];

          if (
            q.includes("quote") ||
            q.includes("price") ||
            q.includes("cost") ||
            q.includes("pricing") ||
            q.includes("budget")
          ) {
            action = {
              type: "quote",
              label: "Open Quote Wizard",
              url: "/get-a-quote",
            };
          } else if (
            q.includes("whatsapp") ||
            q.includes("chat")
          ) {
            action = {
              type: "whatsapp",
              label: "Chat on WhatsApp (+91 90047 63926)",
              url: COMPANY_INFO.whatsappUrl,
            };
          } else if (
            q.includes("portfolio") ||
            q.includes("project")
          ) {
            action = {
              type: "portfolio",
              label: "View Verified Portfolio",
              url: "/portfolio",
            };
          }

          return {
            text: item.answer,
            action,
            showLead:
              q.includes("quote") ||
              q.includes("cost") ||
              q.includes("contact") ||
              q.includes("hire") ||
              q.includes("pricing"),
          };
        }
      }

      if (
        q.includes("portfolio") ||
        q.includes("pmc") ||
        q.includes("umc") ||
        q.includes("case study") ||
        q.includes("case studies")
      ) {
        return {
          text: `ADYANTA has engineered 12 verified production deployments, including Panvel Municipal Corporation (PMC Fire Brigade NOC at fire.smartpmc.co.in, Marriage Registration, Animal Licensing) and Ulhasnagar Municipal Corporation (UMC Divyang Welfare at umc.divyangyojana.com, Marriage Registration, Pandal Registration), as well as Shiv Shakkti Process Equipment and Jett4.`,
          action: {
            type: "portfolio",
            label: "Browse Verified Portfolio",
            url: "/portfolio",
          },
        };
      }

      if (
        q.includes("quote") ||
        q.includes("cost") ||
        q.includes("pricing") ||
        q.includes("budget") ||
        q.includes("hire")
      ) {
        return {
          text: `Our software engineering projects typically range between ₹2L to ₹30L+ depending on statutory complexity, security audits, integration requirements, and deployment specifications. For a project-specific commercial proposal, please use the quote workflow.`,
          showLead: true,
          action: {
            type: "quote",
            label: "Launch Quote Wizard",
            url: "/get-a-quote",
          },
        };
      }

      if (
        q.includes("contact") ||
        q.includes("phone") ||
        q.includes("email") ||
        q.includes("address") ||
        q.includes("location") ||
        q.includes("office")
      ) {
        return {
          text: `Our headquarters is in ${COMPANY_INFO.location}. You can call us directly at ${COMPANY_INFO.phone} or email ${COMPANY_INFO.email}. Operating hours: ${COMPANY_INFO.hours}.`,
          action: {
            type: "whatsapp",
            label: "Connect on WhatsApp",
            url: COMPANY_INFO.whatsappUrl,
          },
        };
      }

      return {
        text: `ADYANTA Technologies Pvt. Ltd. (tagline "FROM ORIGIN TO INFINITY") specializes in sovereign e-governance systems, custom Laravel/React applications, AI automation, enterprise platforms, and cloud security. For specific RFP or project requirements, you can submit your contact details below or connect directly with our engineering coordinators.`,
        showLead: true,
        action: {
          type: "whatsapp",
          label: "WhatsApp +91 90047 63926",
          url: COMPANY_INFO.whatsappUrl,
        },
      };
    },
    [],
  );

  /**
   * ============================================================
   * SEND MESSAGE
   * ============================================================
   */

  const handleSend = useCallback(
    (textToSend?: string) => {
      const query = (textToSend ?? input).trim();

      if (!query || isTyping) return;

      const userMsg: Message = {
        id: `usr-${Date.now()}`,
        sender: "user",
        text: query,
        timestamp: getTimestamp(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      window.setTimeout(() => {
        const response = answerQuery(query);

        const botMsg: Message = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: response.text,
          timestamp: getTimestamp(),
          suggestedAction: response.action,
          isLeadForm: response.showLead,
        };

        setMessages((prev) => {
          const nextMessages = [...prev, botMsg];

          storageService.saveChatTranscript(nextMessages);

          return nextMessages;
        });

        setIsTyping(false);
      }, 550);
    },
    [answerQuery, input, isTyping],
  );

  /**
   * ============================================================
   * GLOBAL OPEN EVENT
   * ============================================================
   */

  useEffect(() => {
    const handleCustomOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{
        prompt?: string;
      }>;

      setIsOpen(true);

      if (customEvent.detail?.prompt) {
        window.setTimeout(() => {
          handleSend(customEvent.detail.prompt);
        }, 250);
      }
    };

    window.addEventListener(
      "open-ai-chatbot",
      handleCustomOpen,
    );

    return () => {
      window.removeEventListener(
        "open-ai-chatbot",
        handleCustomOpen,
      );
    };
  }, [handleSend]);

  /**
   * ============================================================
   * AUTO SCROLL
   * ============================================================
   */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, isTyping]);

  /**
   * ============================================================
   * FOCUS INPUT
   * ============================================================
   */

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 150);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  /**
   * ============================================================
   * ESCAPE KEY
   * ============================================================
   */

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  /**
   * ============================================================
   * SUGGESTED ACTION
   * ============================================================
   */

  const handleSuggestedAction = (
    action: Message["suggestedAction"],
  ) => {
    if (!action?.url) return;

    if (action.url.startsWith("http")) {
      window.open(
        action.url,
        "_blank",
        "noopener,noreferrer",
      );

      return;
    }

    setIsOpen(false);
    navigate(action.url);
  };

  /**
   * ============================================================
   * LEAD SUBMISSION
   * ============================================================
   */

  const handleLeadSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = leadFormState.name.trim();
    const email = leadFormState.email.trim();
    const mobile = leadFormState.mobile.trim();

    if (!name || !email || !mobile) {
      toast.error(
        "Please enter name, email, and mobile number.",
      );
      return;
    }

    if (name.length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (mobile.replace(/\D/g, "").length < 10) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    const lastUserMessage = [...messages]
      .reverse()
      .find((message) => message.sender === "user");

    try {
      storageService.createLead({
        name,
        email,
        mobile,
        requirement: `[AI Chatbot Lead] Inquired during chat session. Last query: ${
          lastUserMessage?.text || "General Inquiry"
        }`,
        source: "AI Chatbot",
        pageUrl: window.location.pathname,
        status: "New",
        priority: "High",
      });

      setLeadFormState((prev) => ({
        ...prev,
        submitted: true,
      }));

      toast.success(
        "Your contact information has been routed to our technical lead.",
      );

      const acknowledgement: Message = {
        id: `ack-${Date.now()}`,
        sender: "bot",
        text: `Thank you, ${name}. Your inquiry has been registered. A senior technical coordinator will contact you shortly via ${mobile}. You may also connect via WhatsApp for immediate coordination.`,
        timestamp: getTimestamp(),
        suggestedAction: {
          type: "whatsapp",
          label: "Immediate WhatsApp Handoff",
          url: COMPANY_INFO.whatsappUrl,
        },
      };

      setMessages((prev) => {
        const nextMessages = [...prev, acknowledgement];

        storageService.saveChatTranscript(nextMessages);

        return nextMessages;
      });
    } catch (error) {
      console.error(
        "AI chatbot lead submission error:",
        error,
      );

      toast.error(
        "Unable to submit your details right now. Please try again.",
      );
    }
  };

  return (
    <>
      {/* =========================================================
          FLOATING LAUNCHER
      ========================================================== */}

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ADYANTA AI Assistant"
          title="Open AI Assistant"
          className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500 p-3.5 text-[#071A3D] shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        >
          <div className="relative">
            <Bot
              className="h-6 w-6 text-[#071A3D]"
              aria-hidden="true"
            />

            <span
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-amber-500"
              aria-hidden="true"
            />
          </div>

          <span className="hidden pr-1.5 text-xs font-bold sm:inline">
            AI Assistant
          </span>
        </button>
      )}

      {/* =========================================================
          CHAT WINDOW
      ========================================================== */}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="adyanta-ai-chat-title"
          className="fixed bottom-4 right-4 z-50 flex h-[min(600px,calc(100vh-2rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:bottom-6 sm:right-6 sm:w-96"
        >
          {/* =====================================================
              HEADER
          ====================================================== */}

          <header className="flex shrink-0 items-center justify-between border-b border-border bg-[#071A3D] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-400">
                <Bot
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <h2
                  id="adyanta-ai-chat-title"
                  className="flex flex-wrap items-center gap-1.5 text-xs font-bold"
                >
                  ADYANTA AI Assistant

                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-amber-400">
                    <Sparkles
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    />
                    Grounded
                  </span>
                </h2>

                <p className="text-[10px] text-white/65">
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
                aria-label="Handoff to WhatsApp"
                className="rounded-lg p-1.5 text-emerald-400 transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <MessageSquare
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                title="Close Chat"
                className="rounded-lg p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <X
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            </div>
          </header>

          {/* =====================================================
              QUICK PROMPTS
          ====================================================== */}

          <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-border/50 bg-muted/40 px-3 py-2 text-[11px]">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                disabled={isTyping}
                className="shrink-0 rounded-full border border-border bg-background px-2.5 py-1 text-foreground transition-all hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:text-amber-400"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* =====================================================
              MESSAGES
          ====================================================== */}

          <div
            className="flex-1 space-y-3.5 overflow-y-auto p-4 text-xs"
            aria-live="polite"
            aria-label="AI Assistant conversation"
          >
            {messages.map((message) => {
              const isUser = message.sender === "user";

              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${
                    isUser
                      ? "items-end"
                      : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      isUser
                        ? "rounded-br-md bg-amber-500 text-[#071A3D]"
                        : "rounded-bl-md border border-border/60 bg-muted/70 text-foreground"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center gap-1.5">
                      {isUser ? (
                        <span className="text-[9px] font-bold uppercase tracking-wider opacity-70">
                          You
                        </span>
                      ) : (
                        <>
                          <Bot
                            className="h-3 w-3 text-amber-500"
                            aria-hidden="true"
                          />

                          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            ADYANTA AI
                          </span>
                        </>
                      )}
                    </div>

                    <p className="whitespace-pre-wrap leading-relaxed">
                      {message.text}
                    </p>

                    {/* Suggested Action */}
                    {message.suggestedAction && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleSuggestedAction(
                              message.suggestedAction,
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-md border border-amber-500 bg-amber-500 px-3 py-1.5 text-[11px] font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                        >
                          <span>
                            {message.suggestedAction.label}
                          </span>

                          {message.suggestedAction.url?.startsWith(
                            "http",
                          ) ? (
                            <ExternalLink
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRightIcon />
                          )}
                        </button>
                      </div>
                    )}

                    {/* In-Chat Lead Form */}
                    {message.isLeadForm &&
                      !leadFormState.submitted && (
                        <form
                          onSubmit={handleLeadSubmit}
                          className="mt-3 space-y-2 border-t border-border/50 pt-3"
                        >
                          <div className="flex items-center gap-1.5">
                            <ShieldCheck
                              className="h-3.5 w-3.5 text-amber-500"
                              aria-hidden="true"
                            />

                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                              Quick Contact Handoff
                            </span>
                          </div>

                          <Input
                            id={`chat-lead-name-${message.id}`}
                            name="chat-lead-name"
                            type="text"
                            placeholder="Your Name"
                            value={leadFormState.name}
                            onChange={(event) =>
                              setLeadFormState((prev) => ({
                                ...prev,
                                name: event.target.value,
                              }))
                            }
                            autoComplete="name"
                            minLength={2}
                            maxLength={100}
                            className="h-8 bg-card text-xs"
                            required
                          />

                          <Input
                            id={`chat-lead-email-${message.id}`}
                            name="chat-lead-email"
                            type="email"
                            placeholder="Corporate Email"
                            value={leadFormState.email}
                            onChange={(event) =>
                              setLeadFormState((prev) => ({
                                ...prev,
                                email: event.target.value,
                              }))
                            }
                            autoComplete="email"
                            maxLength={150}
                            className="h-8 bg-card text-xs"
                            required
                          />

                          <Input
                            id={`chat-lead-mobile-${message.id}`}
                            name="chat-lead-mobile"
                            type="tel"
                            inputMode="tel"
                            placeholder="Mobile / WhatsApp Number"
                            value={leadFormState.mobile}
                            onChange={(event) =>
                              setLeadFormState((prev) => ({
                                ...prev,
                                mobile: event.target.value,
                              }))
                            }
                            autoComplete="tel"
                            minLength={10}
                            maxLength={20}
                            className="h-8 bg-card text-xs"
                            required
                          />

                          <Button
                            type="submit"
                            className="h-8 w-full bg-amber-500 text-[11px] font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                          >
                            Submit Contact Details
                          </Button>
                        </form>
                      )}
                  </div>

                  <span className="mt-1 px-1 text-[9px] text-muted-foreground">
                    {message.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div
                className="flex items-center gap-2 px-2 py-2 text-xs text-muted-foreground"
                role="status"
              >
                <Bot
                  className="h-3.5 w-3.5 animate-pulse text-amber-500"
                  aria-hidden="true"
                />

                <span>
                  Checking verified knowledge base...
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* =====================================================
              INPUT FOOTER
          ====================================================== */}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
            className="flex shrink-0 items-center gap-2 border-t border-border bg-card p-3"
          >
            <label
              htmlFor="adyanta-ai-input"
              className="sr-only"
            >
              Ask ADYANTA AI Assistant
            </label>

            <Input
              ref={inputRef}
              id="adyanta-ai-input"
              name="ai-message"
              type="text"
              placeholder="Ask about services, PMC/UMC portals, quote..."
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              disabled={isTyping}
              autoComplete="off"
              maxLength={1000}
              className="h-9 text-xs"
            />

            <Button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              title="Send message"
              className="h-9 w-9 shrink-0 bg-amber-500 p-0 text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              <Send
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Button>
          </form>

          {/* =====================================================
              FOOTER STATUS
          ====================================================== */}

          <div className="flex shrink-0 items-center justify-center gap-1.5 border-t border-border/50 bg-muted/30 px-3 py-1.5 text-[9px] text-muted-foreground">
            <CheckCircle2
              className="h-3 w-3 text-emerald-600"
              aria-hidden="true"
            />
            Grounded responses • Human handoff available
          </div>
        </div>
      )}
    </>
  );
};

const ArrowRightIcon: React.FC = () => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className="h-3 w-3"
    aria-hidden="true"
  >
    <path
      d="M3 8h9M8 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);