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

const QUICK_PROMPTS = [
  "Explore E-Governance Portals",
  "Navi Mumbai Office Location",
  "Verified Production Projects",
  "Get a Project Quote",
  "Connect on WhatsApp",
];

const INITIAL_MESSAGE: Message = {
  id: "welcome-1",
  sender: "bot",
  text: `Greetings. I am ADYANTA's Grounded AI Assistant. I can help you explore our software engineering capabilities, e-governance portals, and enterprise platforms. How may I assist you today?`,
  timestamp: getTimestamp(),
};

function getTimestamp(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidMobile(mobile: string): boolean {
  const digits = mobile.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function getExternalHttpUrl(value: string): string | null {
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

export const AiChatbot = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    INITIAL_MESSAGE,
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  const [leadFormState, setLeadFormState] =
    useState<LeadFormState>({
      name: "",
      email: "",
      mobile: "",
      submitted: false,
    });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Refs prevent duplicate sends caused by stale state closures.
  const isTypingRef = useRef(false);
  const isSubmittingLeadRef = useRef(false);

  const responseTimerRef = useRef<number | null>(null);
  const openPromptTimerRef = useRef<number | null>(null);

  /**
   * GROUNDED KNOWLEDGE RETRIEVAL
   *
   * Answers are retrieved from the configured local knowledge base
   * and supported fallback responses.
   */
  const answerQuery = useCallback(
    (userQuery: string): ChatResponse => {
      const q = userQuery.trim().toLowerCase();
      const knowledgeBase = storageService.getChatbotKnowledge();

      for (const item of knowledgeBase) {
        const keywords = Array.isArray(item.keywords)
          ? item.keywords
          : [];

        const matched = keywords.some(
          (keyword) =>
            typeof keyword === "string" &&
            keyword.trim().length > 0 &&
            q.includes(keyword.toLowerCase()),
        );

        if (!matched) continue;

        let action: SuggestedAction | undefined;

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
            label: "Chat on WhatsApp",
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
            q.includes("pricing") ||
            q.includes("budget"),
        };
      }

      if (
        q.includes("portfolio") ||
        q.includes("pmc") ||
        q.includes("umc") ||
        q.includes("case study") ||
        q.includes("case studies")
      ) {
        return {
          text: `ADYANTA's portfolio includes municipal e-governance and enterprise software deployments. Examples in the configured portfolio include Panvel Municipal Corporation services, Ulhasnagar Municipal Corporation services, Shiv Shakkti Process Equipment, and Jett4. Please visit the portfolio for project details.`,
          action: {
            type: "portfolio",
            label: "Browse Portfolio",
            url: "/portfolio",
          },
        };
      }

      if (
        q.includes("quote") ||
        q.includes("cost") ||
        q.includes("pricing") ||
        q.includes("budget") ||
        q.includes("hire") ||
        q.includes("price")
      ) {
        return {
          text: `Project costs depend on functional scope, integrations, security requirements, and deployment specifications. Share your requirements through our quote workflow to request a project-specific proposal.`,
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
          text: `Our office is located at ${COMPANY_INFO.location}. You can reach us at ${COMPANY_INFO.phone} or ${COMPANY_INFO.email}. Operating hours: ${COMPANY_INFO.hours}.`,
          action: {
            type: "whatsapp",
            label: "Connect on WhatsApp",
            url: COMPANY_INFO.whatsappUrl,
          },
        };
      }

      return {
        text: `ADYANTA Technologies Pvt. Ltd. specializes in e-governance systems, custom Laravel and React applications, AI automation, enterprise platforms, and cloud security. For a specific RFP or project requirement, submit your contact details below or connect with our team.`,
        showLead: true,
        action: {
          type: "whatsapp",
          label: "Connect on WhatsApp",
          url: COMPANY_INFO.whatsappUrl,
        },
      };
    },
    [],
  );

  /**
   * APPEND MESSAGES AND SAVE TRANSCRIPT
   */
  const appendMessages = useCallback((newMessages: Message[]) => {
    setMessages((previous) => {
      const updated = [...previous, ...newMessages];

      try {
        storageService.saveChatTranscript(updated);
      } catch (error) {
        // Chat interaction should remain usable if transcript storage fails.
        console.error("Unable to save chat transcript:", error);
      }

      return updated;
    });
  }, []);

  /**
   * SEND MESSAGE
   */
  const handleSend = useCallback(
    (textToSend?: string) => {
      const query = (textToSend ?? input).trim();

      if (!query || isTypingRef.current) return;

      // Set the ref synchronously to prevent rapid duplicate sends.
      isTypingRef.current = true;
      setIsTyping(true);

      const userMessage: Message = {
        id: createMessageId("user"),
        sender: "user",
        text: query,
        timestamp: getTimestamp(),
      };

      setMessages((previous) => {
        const updated = [...previous, userMessage];

        try {
          storageService.saveChatTranscript(updated);
        } catch (error) {
          console.error("Unable to save chat transcript:", error);
        }

        return updated;
      });

      setInput("");

      if (responseTimerRef.current !== null) {
        window.clearTimeout(responseTimerRef.current);
      }

      responseTimerRef.current = window.setTimeout(() => {
        try {
          const response = answerQuery(query);

          const botMessage: Message = {
            id: createMessageId("bot"),
            sender: "bot",
            text: response.text,
            timestamp: getTimestamp(),
            suggestedAction: response.action,
            isLeadForm: response.showLead,
          };

          appendMessages([botMessage]);
        } catch (error) {
          console.error("Chatbot response error:", error);

          appendMessages([
            {
              id: createMessageId("bot-error"),
              sender: "bot",
              text: "Sorry, I couldn't process that request right now. Please try again or contact our team directly.",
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
          setIsTyping(false);
          responseTimerRef.current = null;
        }
      }, 450);
    },
    [answerQuery, appendMessages, input],
  );

  /**
   * GLOBAL OPEN EVENT
   *
   * Example:
   * window.dispatchEvent(
   *   new CustomEvent("open-ai-chatbot", {
   *     detail: { prompt: "Get a Project Quote" },
   *   }),
   * );
   */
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
      }, 250);
    };

    window.addEventListener("open-ai-chatbot", handleCustomOpen);

    return () => {
      window.removeEventListener(
        "open-ai-chatbot",
        handleCustomOpen,
      );

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
        openPromptTimerRef.current = null;
      }
    };
  }, [handleSend]);

  /**
   * CLEAN UP TIMERS ON UNMOUNT
   */
  useEffect(() => {
    return () => {
      if (responseTimerRef.current !== null) {
        window.clearTimeout(responseTimerRef.current);
      }

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
      }

      isTypingRef.current = false;
    };
  }, []);

  /**
   * AUTO SCROLL
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, isTyping]);

  /**
   * FOCUS INPUT
   */
  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  /**
   * ESCAPE KEY
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  /**
   * SUGGESTED ACTION
   */
  const handleSuggestedAction = useCallback(
    (action?: SuggestedAction) => {
      if (!action?.url) return;

      const externalUrl = getExternalHttpUrl(action.url);

      if (externalUrl) {
        window.open(
          externalUrl,
          "_blank",
          "noopener,noreferrer",
        );
        return;
      }

      // Only allow local application paths for internal navigation.
      if (
        action.url.startsWith("/") &&
        !action.url.startsWith("//")
      ) {
        setIsOpen(false);
        navigate(action.url);
        return;
      }

      toast.error("This link is not available.");
    },
    [navigate],
  );

  /**
   * LEAD SUBMISSION
   */
  const handleLeadSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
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

      if (email.length > 150 || !isValidEmail(email)) {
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

        setLeadFormState((previous) => ({
          ...previous,
          submitted: true,
        }));

        toast.success(
          "Your contact details have been registered.",
        );

        const acknowledgement: Message = {
          id: createMessageId("ack"),
          sender: "bot",
          text: `Thank you, ${name}. Your inquiry has been registered. Our team can contact you using the details you provided. You can also reach us directly on WhatsApp.`,
          timestamp: getTimestamp(),
          suggestedAction: {
            type: "whatsapp",
            label: "Continue on WhatsApp",
            url: COMPANY_INFO.whatsappUrl,
          },
        };

        appendMessages([acknowledgement]);
      } catch (error) {
        console.error(
          "AI chatbot lead submission error:",
          error,
        );

        toast.error(
          "Unable to submit your details right now. Please try again.",
        );

        isSubmittingLeadRef.current = false;
        setIsSubmittingLead(false);
      }
    },
    [appendMessages, leadFormState, messages],
  );

  /**
   * CHAT FORM SUBMISSION
   */
  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSend();
  };

  return (
    <>
      {/* FLOATING LAUNCHER */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ADYANTA AI Assistant"
          title="Open AI Assistant"
          className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500 p-3.5 text-[#071A3D] shadow-2xl transition-all duration-200 hover:scale-105 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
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

      {/* CHAT WINDOW */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="adyanta-ai-chat-title"
          className="fixed bottom-4 right-4 z-50 flex h-[min(600px,calc(100dvh-2rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:bottom-6 sm:right-6 sm:w-96"
        >
          {/* HEADER */}
          <header className="flex shrink-0 items-center justify-between border-b border-border bg-[#071A3D] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-400">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h2
                  id="adyanta-ai-chat-title"
                  className="flex flex-wrap items-center gap-1.5 text-xs font-bold"
                >
                  ADYANTA AI Assistant

                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-amber-400">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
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
                href={getExternalHttpUrl(COMPANY_INFO.whatsappUrl) ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                title="Contact us on WhatsApp"
                aria-label="Contact us on WhatsApp"
                className="rounded-lg p-1.5 text-emerald-400 transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                title="Close Chat"
                className="rounded-lg p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* QUICK PROMPTS */}
          <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-border/50 bg-muted/40 px-3 py-2 text-[11px]">
            {QUICK_PROMPTS.map((prompt) => (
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

          {/* MESSAGES */}
          <div
            className="flex-1 space-y-3.5 overflow-y-auto p-4 text-xs"
            aria-label="AI Assistant conversation"
            aria-live="polite"
            aria-relevant="additions"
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

                    <p className="whitespace-pre-wrap break-words leading-relaxed">
                      {message.text}
                    </p>

                    {/* SUGGESTED ACTION */}
                    {message.suggestedAction && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleSuggestedAction(message.suggestedAction)
                          }
                          className="inline-flex items-center gap-1.5 rounded-md border border-amber-500 bg-amber-500 px-3 py-1.5 text-[11px] font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                        >
                          <span>{message.suggestedAction.label}</span>

                          {getExternalHttpUrl(
                            message.suggestedAction.url ?? "",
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

                    {/* LEAD FORM */}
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
                              setLeadFormState((previous) => ({
                                ...previous,
                                name: event.target.value,
                              }))
                            }
                            autoComplete="name"
                            minLength={2}
                            maxLength={100}
                            disabled={isSubmittingLead}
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
                              setLeadFormState((previous) => ({
                                ...previous,
                                email: event.target.value,
                              }))
                            }
                            autoComplete="email"
                            maxLength={150}
                            disabled={isSubmittingLead}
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
                              setLeadFormState((previous) => ({
                                ...previous,
                                mobile: event.target.value,
                              }))
                            }
                            autoComplete="tel"
                            maxLength={25}
                            disabled={isSubmittingLead}
                            className="h-8 bg-card text-xs"
                            required
                          />

                          <Button
                            type="submit"
                            disabled={isSubmittingLead}
                            className="h-8 w-full bg-amber-500 text-[11px] font-semibold text-[#071A3D] transition-all hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                          >
                            {isSubmittingLead
                              ? "Submitting..."
                              : "Submit Contact Details"}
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
                <span>Checking configured knowledge base...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT FOOTER */}
          <form
            onSubmit={handleChatSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-border bg-card p-3"
          >
            <label htmlFor="adyanta-ai-input" className="sr-only">
              Ask ADYANTA AI Assistant
            </label>

            <Input
              ref={inputRef}
              id="adyanta-ai-input"
              name="ai-message"
              type="text"
              placeholder="Ask about services, portals, quotes..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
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
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>

          {/* FOOTER STATUS */}
          <div className="flex shrink-0 items-center justify-center gap-1.5 border-t border-border/50 bg-muted/30 px-3 py-1.5 text-[9px] text-muted-foreground">
            <CheckCircle2
              className="h-3 w-3 text-emerald-600"
              aria-hidden="true"
            />
            Configured responses • Human handoff available
          </div>
        </section>
      )}
    </>
  );
};

const ArrowRightIcon = () => (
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

export default AiChatbot;