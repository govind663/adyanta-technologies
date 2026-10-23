import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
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
  Sparkles,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

interface SuggestedAction {
  type: "whatsapp" | "quote" | "portfolio";
  label: string;
  url?: string;
}

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  isLeadForm?: boolean;
  suggestedAction?: SuggestedAction;
}

interface ChatResponse {
  text: string;
  action?: SuggestedAction;
  showLead?: boolean;
}

interface LeadFormState {
  name: string;
  email: string;
  mobile: string;
  submitted: boolean;
}

interface OpenChatEventDetail {
  prompt?: string;
}

interface KnowledgeItem {
  keywords?: unknown;
  answer?: unknown;
}

const MAX_MESSAGE_LENGTH = 1000;
const MAX_MESSAGES = 100;
const RESPONSE_DELAY_MS = 250;

const QUICK_PROMPTS = [
  "Explore E-Governance Portals",
  "Navi Mumbai Office Location",
  "Verified Production Projects",
  "Get a Project Quote",
  "Connect on WhatsApp",
];

function getTimestamp(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createMessageId(prefix: string): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function createWelcomeMessage(): Message {
  return {
    id: createMessageId("welcome"),
    sender: "bot",
    text:
      "Namaste! I am ADYANTA's configured AI Assistant. I can help you explore our software engineering capabilities, e-governance portals, enterprise platforms and project enquiry process. How may I assist you today?",
    timestamp: getTimestamp(),
  };
}

function normalizeQuery(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}\s.+@/-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasPhrase(query: string, phrases: string[]): boolean {
  return phrases.some((phrase) => {
    const normalized = normalizeQuery(phrase);

    if (!normalized) return false;

    return ` ${query} `.includes(` ${normalized} `);
  });
}

function isValidEmail(email: string): boolean {
  return (
    email.length <= 150 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function isValidMobile(mobile: string): boolean {
  const digits = mobile.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function getExternalHttpUrl(value?: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

function isInternalPath(value?: string): boolean {
  return Boolean(
    value &&
      value.startsWith("/") &&
      !value.startsWith("//") &&
      !value.includes("\\") &&
      !value.includes("\r") &&
      !value.includes("\n"),
  );
}

const INITIAL_LEAD_FORM: LeadFormState = {
  name: "",
  email: "",
  mobile: "",
  submitted: false,
};

export const AiChatbot = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    createWelcomeMessage(),
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadFormState, setLeadFormState] =
    useState<LeadFormState>(INITIAL_LEAD_FORM);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isTypingRef = useRef(false);
  const isSubmittingLeadRef = useRef(false);
  const mountedRef = useRef(false);
  const responseTimerRef = useRef<number | null>(null);
  const openPromptTimerRef = useRef<number | null>(null);
  const messagesRef = useRef<Message[]>(messages);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (responseTimerRef.current !== null) {
        window.clearTimeout(responseTimerRef.current);
      }

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
      }

      isTypingRef.current = false;
      isSubmittingLeadRef.current = false;
    };
  }, []);

  const appendMessages = useCallback((newMessages: Message[]) => {
    if (!mountedRef.current) return;

    setMessages((previous) => {
      const updated = [...previous, ...newMessages].slice(-MAX_MESSAGES);
      messagesRef.current = updated;

      try {
        storageService.saveChatTranscript(updated);
      } catch (error) {
        console.error("Unable to save chat transcript:", error);
      }

      return updated;
    });
  }, []);

  const answerQuery = useCallback((userQuery: string): ChatResponse => {
    const q = normalizeQuery(userQuery);

    let knowledgeBase: KnowledgeItem[] = [];

    try {
      const stored = storageService.getChatbotKnowledge();
      knowledgeBase = Array.isArray(stored)
        ? (stored as KnowledgeItem[])
        : [];
    } catch (error) {
      console.error("Unable to load chatbot knowledge:", error);
    }

    const isQuoteQuery = hasPhrase(q, [
      "quote",
      "quotation",
      "pricing",
      "price",
      "cost",
      "budget",
      "hire",
      "project estimate",
      "get a quote",
    ]);

    const isContactQuery = hasPhrase(q, [
      "contact",
      "phone",
      "email",
      "address",
      "location",
      "office",
      "reach you",
      "talk to team",
    ]);

    const isPortfolioQuery = hasPhrase(q, [
      "portfolio",
      "projects",
      "project",
      "case study",
      "case studies",
      "pmc",
      "umc",
      "production deployment",
    ]);

    const isWhatsAppQuery = hasPhrase(q, [
      "whatsapp",
      "whats app",
      "chat with team",
      "talk to someone",
    ]);

    const isGreeting = hasPhrase(q, [
      "hi",
      "hello",
      "hey",
      "namaste",
      "good morning",
      "good afternoon",
      "good evening",
    ]);

    if (isGreeting) {
      return {
        text:
          "Namaste! Welcome to ADYANTA Technologies. I can help with our services, e-governance platforms, enterprise software, portfolio, office contact details or a project quote. What would you like to explore?",
      };
    }

    if (isQuoteQuery) {
      return {
        text:
          "Project costs depend on scope, integrations, security requirements and deployment needs. Share your contact details below or use our quote workflow to discuss a project-specific estimate.",
        showLead: true,
        action: {
          type: "quote",
          label: "Open Quote Wizard",
          url: "/get-a-quote",
        },
      };
    }

    if (isWhatsAppQuery) {
      return {
        text:
          "You can contact the ADYANTA team on WhatsApp to discuss your requirement. Please use the link below.",
        action: {
          type: "whatsapp",
          label: "Chat on WhatsApp",
          url: COMPANY_INFO.whatsappUrl,
        },
      };
    }

    if (isContactQuery) {
      return {
        text:
          `Our office is located at ${COMPANY_INFO.location}. ` +
          `Phone: ${COMPANY_INFO.phone}. ` +
          `Email: ${COMPANY_INFO.email}. ` +
          `Operating hours: ${COMPANY_INFO.hours}.`,
        action: {
          type: "whatsapp",
          label: "Connect on WhatsApp",
          url: COMPANY_INFO.whatsappUrl,
        },
      };
    }

    if (isPortfolioQuery) {
      return {
        text:
          "ADYANTA's configured portfolio covers municipal e-governance and enterprise software initiatives, including Panvel Municipal Corporation services, Ulhasnagar Municipal Corporation services, Shiv Shakkti Process Equipments and Jett4. Visit the portfolio page for available project details.",
        action: {
          type: "portfolio",
          label: "View Portfolio",
          url: "/portfolio",
        },
      };
    }

    if (
      hasPhrase(q, [
        "services",
        "service",
        "what do you do",
        "your capabilities",
        "e governance",
        "e-governance",
        "software development",
        "web development",
        "enterprise software",
        "laravel",
        "react",
        "automation",
        "cloud security",
      ])
    ) {
      return {
        text:
          "ADYANTA Technologies focuses on e-governance systems, custom software development, Laravel and React applications, enterprise platforms, AI-assisted automation and cloud-related solutions. For an exact scope or technical requirement, contact our team.",
        showLead: true,
        action: {
          type: "quote",
          label: "Discuss Your Project",
          url: "/get-a-quote",
        },
      };
    }

    /*
     * Search configured knowledge after high-priority intents.
     * Exact single-word matches help avoid false positives such as
     * matching "hi" inside an unrelated word.
     */
    for (const item of knowledgeBase) {
      const keywords = Array.isArray(item.keywords)
        ? item.keywords.filter(
            (keyword): keyword is string =>
              typeof keyword === "string" &&
              keyword.trim().length > 0,
          )
        : [];

      const matched = keywords.some((keyword) => {
        const normalizedKeyword = normalizeQuery(keyword);

        if (!normalizedKeyword) return false;

        if (normalizedKeyword.includes(" ")) {
          return ` ${q} `.includes(` ${normalizedKeyword} `);
        }

        return new RegExp(
          `(^|[^\\p{L}\\p{N}_])${normalizedKeyword.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&",
          )}($|[^\\p{L}\\p{N}_])`,
          "u",
        ).test(q);
      });

      if (matched && typeof item.answer === "string") {
        return {
          text: item.answer.slice(0, 5000),
          showLead: hasPhrase(q, [
            "quote",
            "pricing",
            "cost",
            "contact",
            "hire",
            "budget",
          ]),
        };
      }
    }

    return {
      text:
        "I couldn't find a specific answer in the configured knowledge base. I can still help you explore ADYANTA's services, portfolio, office contact details or project quote process.",
      action: {
        type: "whatsapp",
        label: "Contact Our Team",
        url: COMPANY_INFO.whatsappUrl,
      },
      showLead: true,
    };
  }, []);

  const handleSend = useCallback(
    (textToSend?: string) => {
      const query = (textToSend ?? input)
        .trim()
        .slice(0, MAX_MESSAGE_LENGTH);

      if (!query || isTypingRef.current) return;

      isTypingRef.current = true;
      setIsTyping(true);
      setInput("");

      const userMessage: Message = {
        id: createMessageId("user"),
        sender: "user",
        text: query,
        timestamp: getTimestamp(),
      };

      appendMessages([userMessage]);

      if (responseTimerRef.current !== null) {
        window.clearTimeout(responseTimerRef.current);
      }

      responseTimerRef.current = window.setTimeout(() => {
        try {
          const response = answerQuery(query);

          appendMessages([
            {
              id: createMessageId("bot"),
              sender: "bot",
              text: response.text,
              timestamp: getTimestamp(),
              suggestedAction: response.action,
              isLeadForm: response.showLead,
            },
          ]);
        } catch (error) {
          console.error("Chatbot response error:", error);

          appendMessages([
            {
              id: createMessageId("bot-error"),
              sender: "bot",
              text:
                "Sorry, I couldn't process that request. Please try again or contact our team directly.",
              timestamp: getTimestamp(),
              suggestedAction: {
                type: "whatsapp",
                label: "Contact Our Team",
                url: COMPANY_INFO.whatsappUrl,
              },
            },
          ]);
        } finally {
          isTypingRef.current = false;

          if (mountedRef.current) {
            setIsTyping(false);
          }

          responseTimerRef.current = null;
        }
      }, RESPONSE_DELAY_MS);
    },
    [answerQuery, appendMessages, input],
  );

  useEffect(() => {
    const handleCustomOpen = (event: Event) => {
      const customEvent =
        event as CustomEvent<OpenChatEventDetail>;

      setIsOpen(true);

      const prompt = customEvent.detail?.prompt?.trim();

      if (!prompt) return;

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
      }

      openPromptTimerRef.current = window.setTimeout(() => {
        handleSend(prompt);
        openPromptTimerRef.current = null;
      }, 300);
    };

    window.addEventListener("open-ai-chatbot", handleCustomOpen);

    return () => {
      window.removeEventListener("open-ai-chatbot", handleCustomOpen);

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
        openPromptTimerRef.current = null;
      }
    };
  }, [handleSend]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleSuggestedAction = useCallback(
    (action?: SuggestedAction) => {
      if (!action?.url) {
        toast.error("This action is not available.");
        return;
      }

      const externalUrl = getExternalHttpUrl(action.url);

      if (externalUrl) {
        window.open(externalUrl, "_blank", "noopener,noreferrer");
        return;
      }

      if (isInternalPath(action.url)) {
        setIsOpen(false);
        navigate(action.url);
        return;
      }

      toast.error("This link is not available.");
    },
    [navigate],
  );

  const handleLeadSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (
        isSubmittingLeadRef.current ||
        leadFormState.submitted
      ) {
        return;
      }

      const name = leadFormState.name.trim();
      const email = leadFormState.email.trim();
      const mobile = leadFormState.mobile.trim();

      if (name.length < 2 || name.length > 100) {
        toast.error("Please enter a valid name.");
        return;
      }

      if (!isValidEmail(email)) {
        toast.error("Please enter a valid email address.");
        return;
      }

      if (!isValidMobile(mobile)) {
        toast.error(
          "Please enter a valid phone number with 10–15 digits.",
        );
        return;
      }

      isSubmittingLeadRef.current = true;
      setIsSubmittingLead(true);

      const lastUserMessage = [...messagesRef.current]
        .reverse()
        .find((message) => message.sender === "user");

      try {
        /*
         * Supports a synchronous or Promise-returning createLead method.
         * Verify its implementation: if it only writes local storage,
         * this does not mean the Laravel API has received the lead.
         */
        await Promise.resolve(
          storageService.createLead({
            name,
            email,
            mobile,
            requirement: `[AI Chatbot Lead] Last query: ${
              lastUserMessage?.text || "General enquiry"
            }`,
            source: "AI Chatbot",
            pageUrl: window.location.pathname,
            status: "New",
            priority: "High",
          }),
        );

        if (!mountedRef.current) return;

        setLeadFormState((previous) => ({
          ...previous,
          submitted: true,
        }));

        toast.success("Your contact details have been submitted.");

        appendMessages([
          {
            id: createMessageId("ack"),
            sender: "bot",
            text:
              `Thank you, ${name}. Your contact details have been submitted through this form. ` +
              "You can also contact our team directly on WhatsApp.",
            timestamp: getTimestamp(),
            suggestedAction: {
              type: "whatsapp",
              label: "Continue on WhatsApp",
              url: COMPANY_INFO.whatsappUrl,
            },
          },
        ]);
      } catch (error) {
        console.error("Chatbot lead submission failed:", error);

        if (mountedRef.current) {
          toast.error(
            "We couldn't submit your details. Please try again or contact our team.",
          );
        }
      } finally {
        isSubmittingLeadRef.current = false;

        if (mountedRef.current) {
          setIsSubmittingLead(false);
        }
      }
    },
    [appendMessages, leadFormState],
  );

  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSend();
  };

  const resetConversation = useCallback(() => {
    if (isTypingRef.current || isSubmittingLeadRef.current) return;

    const welcome = createWelcomeMessage();

    messagesRef.current = [welcome];
    setMessages([welcome]);
    setInput("");
    setLeadFormState(INITIAL_LEAD_FORM);

    try {
      storageService.saveChatTranscript([welcome]);
    } catch (error) {
      console.error("Unable to reset stored transcript:", error);
    }
  }, []);

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ADYANTA AI Assistant"
          title="Open AI Assistant"
          className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500 p-3.5 text-[#071A3D] shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          <span className="relative">
            <Bot className="h-6 w-6" aria-hidden="true" />
            <span
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-amber-500"
              aria-hidden="true"
            />
          </span>

          <span className="hidden pr-1.5 text-xs font-bold sm:inline">
            AI Assistant
          </span>
        </button>
      )}

      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="adyanta-ai-chat-title"
          className="fixed bottom-3 right-3 z-50 flex h-[min(680px,calc(100dvh-1.5rem))] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:bottom-6 sm:right-6 sm:w-[400px]"
        >
          <header className="flex shrink-0 items-center justify-between border-b border-border bg-[#071A3D] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-400">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h2
                  id="adyanta-ai-chat-title"
                  className="flex flex-wrap items-center gap-1.5 text-xs font-bold"
                >
                  ADYANTA AI Assistant

                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-amber-400">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    Knowledge Based
                  </span>
                </h2>

                <p className="mt-1 text-[10px] text-white/65">
                  {COMPANY_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <a
                href={
                  getExternalHttpUrl(COMPANY_INFO.whatsappUrl) ?? undefined
                }
                target="_blank"
                rel="noopener noreferrer"
                title="Contact us on WhatsApp"
                aria-label="Contact us on WhatsApp"
                className="rounded-lg p-2 text-emerald-400 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={resetConversation}
                disabled={isTyping || isSubmittingLead}
                title="Start a new conversation"
                aria-label="Start a new conversation"
                className="rounded-lg p-2 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:opacity-40"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                title="Close chat"
                className="rounded-lg p-2 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-border/50 bg-muted/40 px-3 py-2 text-[11px]">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                disabled={isTyping}
                className="shrink-0 rounded-full border border-border bg-background px-2.5 py-1.5 text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:text-amber-400"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div
            className="flex-1 space-y-4 overflow-y-auto p-4 text-xs"
            aria-label="AI Assistant conversation"
            aria-live="polite"
            aria-relevant="additions text"
            aria-atomic="false"
          >
            {messages.map((message) => {
              const isUser = message.sender === "user";

              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-3 ${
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
                            ADYANTA ASSISTANT
                          </span>
                        </>
                      )}
                    </div>

                    <p className="whitespace-pre-wrap break-words leading-relaxed">
                      {message.text}
                    </p>

                    {message.suggestedAction && (
                      <div className="pt-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleSuggestedAction(message.suggestedAction)
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-amber-500 bg-amber-500 px-3 py-2 text-[11px] font-semibold text-[#071A3D] transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                        >
                          <span>{message.suggestedAction.label}</span>
                          {getExternalHttpUrl(
                            message.suggestedAction.url,
                          ) ? (
                            <ExternalLink
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          ) : (
                            <span aria-hidden="true">→</span>
                          )}
                        </button>
                      </div>
                    )}

                    {message.isLeadForm && !leadFormState.submitted && (
                      <form
                        onSubmit={handleLeadSubmit}
                        className="mt-4 space-y-2.5 border-t border-border/50 pt-3"
                      >
                        <div className="flex items-center gap-1.5">
                          <ShieldCheck
                            className="h-4 w-4 text-amber-500"
                            aria-hidden="true"
                          />
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            Request a Callback
                          </span>
                        </div>

                        <Input
                          id="chat-lead-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={leadFormState.name}
                          onChange={(event) =>
                            setLeadFormState((previous) => ({
                              ...previous,
                              name: event.target.value,
                            }))
                          }
                          autoComplete="name"
                          minLength={2}
                          maxLength={100}
                          disabled={isSubmittingLead}
                          className="h-9 bg-card text-xs"
                          required
                        />

                        <Input
                          id="chat-lead-email"
                          name="email"
                          type="email"
                          placeholder="Email address"
                          value={leadFormState.email}
                          onChange={(event) =>
                            setLeadFormState((previous) => ({
                              ...previous,
                              email: event.target.value,
                            }))
                          }
                          autoComplete="email"
                          maxLength={150}
                          disabled={isSubmittingLead}
                          className="h-9 bg-card text-xs"
                          required
                        />

                        <Input
                          id="chat-lead-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="Mobile / WhatsApp number"
                          value={leadFormState.mobile}
                          onChange={(event) =>
                            setLeadFormState((previous) => ({
                              ...previous,
                              mobile: event.target.value,
                            }))
                          }
                          autoComplete="tel"
                          maxLength={25}
                          disabled={isSubmittingLead}
                          className="h-9 bg-card text-xs"
                          required
                        />

                        <p className="text-[10px] leading-relaxed text-muted-foreground">
                          By submitting, you agree that our team may contact
                          you about this enquiry.
                        </p>

                        <Button
                          type="submit"
                          disabled={isSubmittingLead}
                          className="h-9 w-full bg-amber-500 text-xs font-semibold text-[#071A3D] hover:bg-amber-600 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                        >
                          {isSubmittingLead ? (
                            <>
                              <LoaderCircle
                                className="mr-2 h-4 w-4 animate-spin"
                                aria-hidden="true"
                              />
                              Submitting...
                            </>
                          ) : (
                            "Submit Enquiry"
                          )}
                        </Button>
                      </form>
                    )}
                  </div>

                  <time className="mt-1.5 px-1 text-[9px] text-muted-foreground">
                    {message.timestamp}
                  </time>
                </div>
              );
            })}

            {isTyping && (
              <div
                className="flex items-center gap-2 px-2 py-2 text-xs text-muted-foreground"
                role="status"
                aria-live="polite"
              >
                <LoaderCircle
                  className="h-4 w-4 animate-spin text-amber-500"
                  aria-hidden="true"
                />
                <span>Checking configured knowledge...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleChatSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-border bg-card p-3"
          >
            <label htmlFor="adyanta-ai-input" className="sr-only">
              Ask ADYANTA Assistant
            </label>

            <Input
              ref={inputRef}
              id="adyanta-ai-input"
              name="message"
              type="text"
              placeholder="Ask about services, projects or quotes..."
              value={input}
              onChange={(event) =>
                setInput(event.target.value.slice(0, MAX_MESSAGE_LENGTH))
              }
              disabled={isTyping}
              autoComplete="off"
              maxLength={MAX_MESSAGE_LENGTH}
              className="h-10 text-xs"
            />

            <Button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              title="Send message"
              className="h-10 w-10 shrink-0 bg-amber-500 p-0 text-[#071A3D] hover:bg-amber-600 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>

          <div className="flex shrink-0 items-center justify-center gap-1.5 border-t border-border/50 bg-muted/30 px-3 py-2 text-[9px] text-muted-foreground">
            <CheckCircle2
              className="h-3 w-3 text-emerald-600"
              aria-hidden="true"
            />
            Configured knowledge • Contact handoff available
          </div>
        </section>
      )}
    </>
  );
};

export default AiChatbot;