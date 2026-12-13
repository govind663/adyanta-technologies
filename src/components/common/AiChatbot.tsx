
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
  Headphones,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { COMPANY_INFO } from "@/data/mockData";
import { storageService } from "@/services/storageService";
import { toast } from "sonner";

/* =========================================================
   TYPES
========================================================= */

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
  consent: boolean;
  submitted: boolean;
}

interface OpenChatEventDetail {
  prompt?: string;
}

interface KnowledgeItem {
  keywords?: unknown;
  answer?: unknown;
}

/* =========================================================
   CONFIGURATION
========================================================= */

const MAX_MESSAGE_LENGTH = 1000;
const MAX_MESSAGES = 100;
const MAX_KNOWLEDGE_ANSWER_LENGTH = 5000;

const RESPONSE_DELAY_MS = 300;
const OPEN_PROMPT_DELAY_MS = 300;

const SITE_ORIGIN =
  "https://adyanta.shivshaktiequipments.com";

const QUICK_PROMPTS = [
  "Explore E-Governance Portals",
  "Navi Mumbai Office Location",
  "Verified Production Projects",
  "Get a Project Quote",
  "Connect on WhatsApp",
];

const INITIAL_LEAD_FORM: LeadFormState = {
  name: "",
  email: "",
  mobile: "",
  consent: false,
  submitted: false,
};

/* =========================================================
   CHATBOT UTILITIES
========================================================= */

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
      "Namaste! Welcome to ADYANTA Technologies.\n\n" +
      "I am your virtual business assistant. I can help you explore our software engineering services, e-governance portals, enterprise applications, automation solutions, production projects and project enquiry process.\n\n" +
      "What would you like to explore today?",
    timestamp: getTimestamp(),
  };
}

/**
 * Normalize incoming user queries.
 * Supports Unicode, Hindi and English text.
 */
function normalizeQuery(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}\s.+@/-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Match complete phrases rather than partial words.
 */
function hasPhrase(
  query: string,
  phrases: string[],
): boolean {
  return phrases.some((phrase) => {
    const normalized = normalizeQuery(phrase);

    if (!normalized) return false;

    return ` ${query} `.includes(` ${normalized} `);
  });
}

/**
 * Escape regular expression characters.
 */
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Validate email.
 */
function isValidEmail(email: string): boolean {
  return (
    email.length <= 150 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

/**
 * Validate mobile number.
 */
function isValidMobile(mobile: string): boolean {
  const digits = mobile.replace(/\D/g, "");

  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Normalize mobile number before storing.
 */
function normalizeMobile(mobile: string): string {
  return mobile.trim().replace(/[^\d+]/g, "");
}

/**
 * Validate external HTTP/HTTPS links.
 */
function getExternalHttpUrl(
  value?: string,
): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Validate internal React Router paths.
 */
function isInternalPath(value?: string): boolean {
  return Boolean(
    value &&
      value.startsWith("/") &&
      !value.startsWith("//") &&
      !value.includes("\\") &&
      !/[\r\n]/.test(value),
  );
}

/**
 * Match configured knowledge-base keywords.
 */
function matchesKeyword(
  query: string,
  keyword: string,
): boolean {
  const normalizedKeyword = normalizeQuery(keyword);

  if (!normalizedKeyword) return false;

  if (normalizedKeyword.includes(" ")) {
    return ` ${query} `.includes(
      ` ${normalizedKeyword} `,
    );
  }

  const pattern = new RegExp(
    `(^|[^\\p{L}\\p{N}_])${escapeRegex(
      normalizedKeyword,
    )}($|[^\\p{L}\\p{N}_])`,
    "u",
  );

  return pattern.test(query);
}

/* =========================================================
   ACTION HELPERS
========================================================= */

function getWhatsAppAction(): SuggestedAction {
  return {
    type: "whatsapp",
    label: "Chat on WhatsApp",
    url: COMPANY_INFO.whatsappUrl,
  };
}

function getQuoteAction(): SuggestedAction {
  return {
    type: "quote",
    label: "Discuss Your Project",
    url: "/get-a-quote",
  };
}

function getPortfolioAction(): SuggestedAction {
  return {
    type: "portfolio",
    label: "View Portfolio",
    url: "/portfolio",
  };
}

/* =========================================================
   INTENT DETECTION
========================================================= */

function detectIntent(query: string) {
  return {
    greeting: hasPhrase(query, [
      "hi",
      "hello",
      "hey",
      "namaste",
      "नमस्ते",
      "हेलो",
      "good morning",
      "good afternoon",
      "good evening",
    ]),

    quote: hasPhrase(query, [
      "quote",
      "quotation",
      "pricing",
      "price",
      "cost",
      "budget",
      "hire",
      "project estimate",
      "get a quote",
      "request a proposal",
      "development charges",
      "website price",
      "how much",
      "कितना खर्च",
      "कीमत",
      "बजट",
    ]),

    contact: hasPhrase(query, [
      "contact",
      "phone",
      "email",
      "address",
      "location",
      "office",
      "reach you",
      "talk to team",
      "contact details",
      "contact information",
      "where are you located",
      "आपका पता",
      "फोन नंबर",
    ]),

    portfolio: hasPhrase(query, [
      "portfolio",
      "projects",
      "project",
      "case study",
      "case studies",
      "pmc",
      "umc",
      "production deployment",
      "live projects",
      "client projects",
      "completed projects",
    ]),

    whatsapp: hasPhrase(query, [
      "whatsapp",
      "whats app",
      "chat with team",
      "talk to someone",
      "speak to human",
      "human support",
      "live support",
    ]),

    services: hasPhrase(query, [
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
      "crm",
      "erp",
      "hrms",
      "ecommerce",
      "api development",
      "mobile application",
      "custom software",
      "ai solutions",
    ]),

    about: hasPhrase(query, [
      "about company",
      "about adyanta",
      "who are you",
      "who is adyanta",
      "your company",
      "company profile",
      "company information",
      "tell me about your company",
    ]),

    support: hasPhrase(query, [
      "technical support",
      "maintenance",
      "website maintenance",
      "application support",
      "bug fixing",
      "ongoing support",
      "existing application",
      "existing website",
    ]),

    industries: hasPhrase(query, [
      "industries",
      "industry",
      "business sectors",
      "which industries",
      "industries you serve",
    ]),

    technology: hasPhrase(query, [
      "technology stack",
      "tech stack",
      "technologies",
      "programming languages",
      "frameworks",
      "php",
      "laravel",
      "react js",
      "typescript",
      "node js",
      "mysql",
      "postgresql",
      "aws",
    ]),
  };
}

/* =========================================================
   KNOWLEDGE BASE
========================================================= */

function getKnowledgeBase(): KnowledgeItem[] {
  try {
    const stored = storageService.getChatbotKnowledge();

    if (!Array.isArray(stored)) {
      return [];
    }

    return stored as KnowledgeItem[];
  } catch (error) {
    console.error(
      "Unable to load chatbot knowledge:",
      error,
    );

    return [];
  }
}

function findKnowledgeAnswer(
  query: string,
  knowledgeBase: KnowledgeItem[],
): string | null {
  for (const item of knowledgeBase) {
    const keywords = Array.isArray(item.keywords)
      ? item.keywords.filter(
          (keyword): keyword is string =>
            typeof keyword === "string" &&
            keyword.trim().length > 0,
        )
      : [];

    const matched = keywords.some((keyword) =>
      matchesKeyword(query, keyword),
    );

    if (
      matched &&
      typeof item.answer === "string" &&
      item.answer.trim()
    ) {
      return item.answer
        .trim()
        .slice(0, MAX_KNOWLEDGE_ANSWER_LENGTH);
    }
  }

  return null;
}

/* =========================================================
   MAIN CHAT RESPONSE ENGINE
========================================================= */

function answerQuery(userQuery: string): ChatResponse {
  const query = normalizeQuery(userQuery);

  const knowledgeBase = getKnowledgeBase();

  const intent = detectIntent(query);

  // 1. Greetings
  if (intent.greeting) {
    return {
      text:
        "Namaste! Welcome to ADYANTA Technologies.\n\n" +
        "I can help you with:\n\n" +
        "• Software and web application development\n" +
        "• E-governance and municipal portals\n" +
        "• CRM, ERP and HRMS solutions\n" +
        "• Project portfolio and production projects\n" +
        "• Pricing, quotations and technical support\n\n" +
        "What would you like to know?",
    };
  }

  // 2. Company information
  if (intent.about) {
    return {
      text:
        "ADYANTA Technologies is a software engineering and digital solutions company focused on building business applications, enterprise platforms and custom software.\n\n" +
        "Our capabilities include web development, e-governance systems, CRM, ERP, HRMS, eCommerce, API integrations and business process automation.\n\n" +
        "Our tagline is: From Origin to Infinity.\n\n" +
        "Contact our team to discuss your requirements.",
      action: getQuoteAction(),
    };
  }

  // 3. Pricing and quotation
  if (intent.quote) {
    return {
      text:
        "Thank you for considering ADYANTA Technologies.\n\n" +
        "Project pricing depends on:\n\n" +
        "• Project scope and functionality\n" +
        "• Number of pages or application modules\n" +
        "• Third-party API integrations\n" +
        "• Security and authentication requirements\n" +
        "• Hosting, deployment and maintenance\n\n" +
        "Share your contact details to request a callback and discuss a project-specific estimate.",
      showLead: true,
      action: getQuoteAction(),
    };
  }

  // 4. WhatsApp and human assistance
  if (intent.whatsapp) {
    return {
      text:
        "You can connect directly with the ADYANTA team on WhatsApp.\n\n" +
        "Our team can discuss your project requirements, technical questions and business enquiries.",
      action: getWhatsAppAction(),
    };
  }

  // 5. Contact details
  if (intent.contact) {
    return {
      text:
        `Here are the ADYANTA Technologies contact details:\n\n` +
        `Office: ${COMPANY_INFO.location}\n\n` +
        `Phone: ${COMPANY_INFO.phone}\n\n` +
        `Email: ${COMPANY_INFO.email}\n\n` +
        `Business Hours: ${COMPANY_INFO.hours}\n\n` +
        "You can also contact our team through WhatsApp.",
      action: getWhatsAppAction(),
    };
  }

  // 6. Portfolio
  if (intent.portfolio) {
    return {
      text:
        "ADYANTA's configured portfolio includes software and digital platform initiatives such as:\n\n" +
        "• Panvel Municipal Corporation (PMC) related portal work\n" +
        "• Ulhasnagar Municipal Corporation (UMC) related portal work\n" +
        "• Shiv Shakkti Process Equipments\n" +
        "• Jett4\n\n" +
        "Visit our portfolio page to explore the available project details and case studies.",
      action: getPortfolioAction(),
    };
  }

  // 7. Technical support
  if (intent.support) {
    return {
      text:
        "ADYANTA can discuss technical support and maintenance requirements for existing websites and applications.\n\n" +
        "Support scope may include:\n\n" +
        "• Bug investigation and resolution\n" +
        "• Website and application maintenance\n" +
        "• Backend and API support\n" +
        "• Deployment and hosting assistance\n" +
        "• Performance and security improvements\n\n" +
        "Share your requirement to discuss a suitable support arrangement.",
      showLead: true,
      action: getQuoteAction(),
    };
  }

  // 8. Services
  if (intent.services) {
    return {
      text:
        "ADYANTA Technologies provides custom software engineering and digital solutions.\n\n" +
        "Our service capabilities include:\n\n" +
        "• Website and web application development\n" +
        "• E-governance and municipal portals\n" +
        "• CRM, ERP and HRMS platforms\n" +
        "• eCommerce solutions\n" +
        "• REST API development and integrations\n" +
        "• Business process automation\n" +
        "• AI-assisted solutions\n" +
        "• Cloud and deployment support\n" +
        "• Admin dashboards and enterprise applications\n\n" +
        "Tell us about your business requirement to discuss the right solution.",
      showLead: true,
      action: getQuoteAction(),
    };
  }

  // 9. Industries
  if (intent.industries) {
    return {
      text:
        "ADYANTA's software engineering capabilities can support businesses across different sectors, including:\n\n" +
        "• Government and public services\n" +
        "• Manufacturing and industrial businesses\n" +
        "• Healthcare and professional services\n" +
        "• Education and training\n" +
        "• Startups and SMEs\n" +
        "• eCommerce and digital businesses\n" +
        "• Agencies and enterprise teams\n\n" +
        "Share your industry and requirements so we can understand your project.",
      showLead: true,
      action: getQuoteAction(),
    };
  }

  // 10. Technologies
  if (intent.technology) {
    return {
      text:
        "ADYANTA's configured technical capabilities include modern web technologies and software engineering tools.\n\n" +
        "Our technology experience includes:\n\n" +
        "• Laravel and PHP\n" +
        "• React and TypeScript\n" +
        "• REST APIs and integrations\n" +
        "• Database-driven applications\n" +
        "• MySQL and PostgreSQL\n" +
        "• Cloud infrastructure and AWS-related deployment\n" +
        "• Application security and automation\n\n" +
        "The exact technology stack is selected according to each project's requirements.",
      showLead: true,
      action: getQuoteAction(),
    };
  }

  // 11. Configured knowledge base
  const knowledgeAnswer = findKnowledgeAnswer(
    query,
    knowledgeBase,
  );

  if (knowledgeAnswer) {
    return {
      text: knowledgeAnswer,
    };
  }

  // 12. Default response
  return {
    text:
      "Thank you for your question.\n\n" +
      "I couldn't find a specific answer in ADYANTA's currently configured knowledge base.\n\n" +
      "I can help you explore our services, portfolio, technologies, business contact information and project quotation process.\n\n" +
      "For a detailed answer, you can connect directly with our team.",
    action: getWhatsAppAction(),
    showLead: true,
  };
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export const AiChatbot = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    createWelcomeMessage(),
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const [isSubmittingLead, setIsSubmittingLead] =
    useState(false);

  const [leadFormState, setLeadFormState] =
    useState<LeadFormState>(INITIAL_LEAD_FORM);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const isTypingRef = useRef(false);

  const isSubmittingLeadRef = useRef(false);

  const mountedRef = useRef(false);

  const responseTimerRef = useRef<number | null>(null);

  const openPromptTimerRef = useRef<number | null>(null);

  /* =======================================================
     MOUNT AND CLEANUP
  ======================================================= */

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (responseTimerRef.current !== null) {
        window.clearTimeout(responseTimerRef.current);
        responseTimerRef.current = null;
      }

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
        openPromptTimerRef.current = null;
      }

      isTypingRef.current = false;
      isSubmittingLeadRef.current = false;
    };
  }, []);

  /* =======================================================
     TRANSCRIPT PERSISTENCE
  ======================================================= */

  useEffect(() => {
    try {
      storageService.saveChatTranscript(
        messages.slice(-MAX_MESSAGES),
      );
    } catch (error) {
      console.error(
        "Unable to save chat transcript:",
        error,
      );
    }
  }, [messages]);

  /* =======================================================
     APPEND MESSAGES
  ======================================================= */

  const appendMessages = useCallback(
    (newMessages: Message[]) => {
      if (!mountedRef.current) return;

      setMessages((previous) =>
        [...previous, ...newMessages].slice(-MAX_MESSAGES),
      );
    },
    [],
  );

  /* =======================================================
     SEND MESSAGE
  ======================================================= */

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

      responseTimerRef.current = window.setTimeout(
        () => {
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
            console.error(
              "Chatbot response error:",
              error,
            );

            appendMessages([
              {
                id: createMessageId("bot-error"),
                sender: "bot",
                text:
                  "Sorry, I couldn't process your request right now.\n\n" +
                  "Please try again or contact our team directly.",
                timestamp: getTimestamp(),
                suggestedAction: getWhatsAppAction(),
              },
            ]);
          } finally {
            isTypingRef.current = false;

            if (mountedRef.current) {
              setIsTyping(false);
            }

            responseTimerRef.current = null;
          }
        },
        RESPONSE_DELAY_MS,
      );
    },
    [appendMessages, input],
  );

  /* =======================================================
     CUSTOM OPEN CHAT EVENT
     
     Usage:
     window.dispatchEvent(
       new CustomEvent("open-ai-chatbot", {
         detail: {
           prompt: "I need a website quotation"
         }
       })
     );
  ======================================================= */

  useEffect(() => {
    const handleCustomOpen = (event: Event) => {
      const customEvent =
        event as CustomEvent<OpenChatEventDetail>;

      setIsOpen(true);

      const prompt = customEvent.detail?.prompt
        ?.trim()
        .slice(0, MAX_MESSAGE_LENGTH);

      if (!prompt) return;

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
      }

      openPromptTimerRef.current = window.setTimeout(
        () => {
          if (mountedRef.current) {
            handleSend(prompt);
          }

          openPromptTimerRef.current = null;
        },
        OPEN_PROMPT_DELAY_MS,
      );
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

      if (openPromptTimerRef.current !== null) {
        window.clearTimeout(openPromptTimerRef.current);
        openPromptTimerRef.current = null;
      }
    };
  }, [handleSend]);

  /* =======================================================
     INPUT FOCUS
  ======================================================= */

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  /* =======================================================
     AUTO SCROLL
  ======================================================= */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, isTyping]);

  /* =======================================================
     ESCAPE KEY
  ======================================================= */

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape,
      );
    };
  }, [isOpen]);

  /* =======================================================
     SUGGESTED ACTION HANDLER
  ======================================================= */

  const handleSuggestedAction = useCallback(
    (action?: SuggestedAction) => {
      if (!action?.url) {
        toast.error("This action is not available.");
        return;
      }

      const externalUrl = getExternalHttpUrl(
        action.url,
      );

      if (externalUrl) {
        const destination = new URL(externalUrl);

        if (
          action.type === "whatsapp" &&
          ![
            "wa.me",
            "api.whatsapp.com",
            "web.whatsapp.com",
          ].includes(destination.hostname)
        ) {
          toast.error("Invalid WhatsApp destination.");
          return;
        }

        window.open(
          externalUrl,
          "_blank",
          "noopener,noreferrer",
        );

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

  /* =======================================================
     LEAD FORM SUBMISSION
  ======================================================= */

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

      const mobile = normalizeMobile(
        leadFormState.mobile,
      );

      if (name.length < 2 || name.length > 100) {
        toast.error("Please enter a valid name.");
        return;
      }

      if (!isValidEmail(email)) {
        toast.error(
          "Please enter a valid email address.",
        );
        return;
      }

      if (!isValidMobile(mobile)) {
        toast.error(
          "Please enter a valid phone number with 10–15 digits.",
        );
        return;
      }

      if (!leadFormState.consent) {
        toast.error(
          "Please provide consent before submitting.",
        );
        return;
      }

      isSubmittingLeadRef.current = true;

      setIsSubmittingLead(true);

      const lastUserMessage = [...messages]
        .reverse()
        .find((message) => message.sender === "user");

      try {
        /*
         * Preserves the existing storageService API.
         *
         * Verify that createLead actually sends the lead
         * to your backend. Local storage alone is not
         * equivalent to server-side lead submission.
         */

        const result = await Promise.resolve(
          storageService.createLead({
            name,
            email,
            mobile,
            requirement:
              `[AI Chatbot Lead] Last query: ${
                lastUserMessage?.text ||
                "General enquiry"
              }`,
            source: "AI Chatbot",
            pageUrl: window.location.pathname,
            status: "New",
            priority: "High",
          }),
        );

        if (!mountedRef.current) return;

        // Do not interpret an explicit unsuccessful
        // API response as a successful submission.
        if (
          result &&
          typeof result === "object" &&
          "success" in result &&
          result.success === false
        ) {
          throw new Error("Lead submission was rejected.");
        }

        setLeadFormState((previous) => ({
          ...previous,
          submitted: true,
        }));

        toast.success(
          "Your contact details have been submitted.",
        );

        appendMessages([
          {
            id: createMessageId("ack"),
            sender: "bot",
            text:
              `Thank you, ${name}!\n\n` +
              "Your contact details have been submitted through this form.\n\n" +
              "You can also connect directly with the ADYANTA team on WhatsApp.",
            timestamp: getTimestamp(),
            suggestedAction: {
              type: "whatsapp",
              label: "Continue on WhatsApp",
              url: COMPANY_INFO.whatsappUrl,
            },
          },
        ]);
      } catch (error) {
        console.error(
          "Chatbot lead submission failed:",
          error,
        );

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
    [
      appendMessages,
      leadFormState,
      messages,
    ],
  );

  /* =======================================================
     CHAT FORM SUBMISSION
  ======================================================= */

  const handleChatSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    handleSend();
  };

  /* =======================================================
     RESET CONVERSATION
  ======================================================= */

  const resetConversation = useCallback(() => {
    if (
      isTypingRef.current ||
      isSubmittingLeadRef.current
    ) {
      return;
    }

    const welcome = createWelcomeMessage();

    setMessages([welcome]);

    setInput("");

    setLeadFormState(INITIAL_LEAD_FORM);

    toast.success("New conversation started.");
  }, []);

  /* =======================================================
     QUICK PROMPT HANDLER
  ======================================================= */

  const handleQuickPrompt = useCallback(
    (prompt: string) => {
      if (isTypingRef.current) return;

      handleSend(prompt);
    },
    [handleSend],
  );

  /* =======================================================
     UI
  ======================================================= */

  return (
    <>
      {/* Floating Chat Button */}

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ADYANTA AI Assistant"
          title="Open AI Assistant"
          className="
            group fixed bottom-6 right-6 z-40
            inline-flex items-center gap-2
            rounded-full
            border border-amber-500/40
            bg-amber-500
            p-3.5
            text-[#071A3D]
            shadow-2xl
            transition-all duration-200
            hover:scale-105 hover:bg-amber-600
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-amber-500
            focus-visible:ring-offset-2
          "
        >
          <span className="relative">
            <Bot
              className="h-6 w-6"
              aria-hidden="true"
            />

            <span
              className="
                absolute -right-1 -top-1
                h-2.5 w-2.5 rounded-full
                bg-emerald-500
                ring-2 ring-amber-500
              "
              aria-hidden="true"
            />
          </span>

          <span className="hidden pr-1.5 text-xs font-bold sm:inline">
            AI Assistant
          </span>
        </button>
      )}

      {/* Chat Window */}

      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="adyanta-ai-chat-title"
          className="
            fixed bottom-3 right-3 z-50
            flex
            h-[min(680px,calc(100dvh-1.5rem))]
            w-[calc(100vw-1.5rem)]
            flex-col
            overflow-hidden
            rounded-2xl
            border border-border
            bg-card
            shadow-2xl
            sm:bottom-6 sm:right-6 sm:w-[400px]
          "
        >
          {/* Header */}

          <header
            className="
              flex shrink-0 items-center justify-between
              border-b border-border
              bg-[#071A3D]
              px-4 py-3.5
              text-white
            "
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-amber-500/40
                  bg-amber-500/15
                  text-amber-400
                "
              >
                <Bot
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <h2
                  id="adyanta-ai-chat-title"
                  className="
                    flex flex-wrap items-center gap-1.5
                    text-xs font-bold
                  "
                >
                  ADYANTA AI Assistant

                  <span
                    className="
                      inline-flex items-center gap-1
                      rounded-full
                      bg-amber-500/15
                      px-1.5 py-0.5
                      text-[9px] font-semibold
                      text-amber-400
                    "
                  >
                    <Sparkles
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    />
                    Knowledge Based
                  </span>
                </h2>

                <p className="mt-1 truncate text-[10px] text-white/65">
                  {COMPANY_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <a
                href={
                  getExternalHttpUrl(
                    COMPANY_INFO.whatsappUrl,
                  ) ?? undefined
                }
                target="_blank"
                rel="noopener noreferrer"
                title="Contact us on WhatsApp"
                aria-label="Contact us on WhatsApp"
                className="
                  rounded-lg p-2
                  text-emerald-400
                  transition-colors
                  hover:bg-white/10
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-amber-500
                "
              >
                <MessageSquare
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={resetConversation}
                disabled={
                  isTyping || isSubmittingLead
                }
                title="Start a new conversation"
                aria-label="Start a new conversation"
                className="
                  rounded-lg p-2
                  text-white/75
                  transition-colors
                  hover:bg-white/10 hover:text-white
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-amber-500
                  disabled:opacity-40
                "
              >
                <RotateCcw
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                title="Close chat"
                className="
                  rounded-lg p-2
                  text-white/75
                  transition-colors
                  hover:bg-white/10 hover:text-white
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-amber-500
                "
              >
                <X
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            </div>
          </header>

          {/* Quick Prompts */}

          <div
            className="
              flex shrink-0 items-center gap-1.5
              overflow-x-auto
              border-b border-border/50
              bg-muted/40
              px-3 py-2
            "
            aria-label="Suggested questions"
          >
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleQuickPrompt(prompt)}
                disabled={isTyping}
                className="
                  shrink-0 rounded-full
                  border border-border
                  bg-background
                  px-2.5 py-1.5
                  text-[11px] text-foreground
                  transition-colors
                  hover:border-amber-500
                  hover:bg-amber-500/10
                  hover:text-amber-600
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-amber-500
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                  dark:hover:text-amber-400
                "
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Conversation */}

          <div
            className="
              flex-1 space-y-4
              overflow-y-auto
              p-4
              text-xs
            "
            role="log"
            aria-label="ADYANTA Assistant conversation"
            aria-live="polite"
            aria-relevant="additions text"
            aria-atomic="false"
          >
            {messages.map((message) => {
              const isUser =
                message.sender === "user";

              return (
                <div
                  key={message.id}
                  className={`
                    flex flex-col
                    ${
                      isUser
                        ? "items-end"
                        : "items-start"
                    }
                  `}
                >
                  <div
                    className={`
                      max-w-[90%]
                      rounded-2xl
                      px-3.5 py-3
                      ${
                        isUser
                          ? "rounded-br-md bg-amber-500 text-[#071A3D]"
                          : "rounded-bl-md border border-border/60 bg-muted/70 text-foreground"
                      }
                    `}
                  >
                    {/* Message Identity */}

                    <div className="mb-1.5 flex items-center gap-1.5">
                      {isUser ? (
                        <span
                          className="
                            text-[9px]
                            font-bold uppercase
                            tracking-wider opacity-70
                          "
                        >
                          You
                        </span>
                      ) : (
                        <>
                          <Bot
                            className="h-3 w-3 text-amber-500"
                            aria-hidden="true"
                          />

                          <span
                            className="
                              text-[9px]
                              font-bold uppercase
                              tracking-wider
                              text-amber-600
                              dark:text-amber-400
                            "
                          >
                            ADYANTA ASSISTANT
                          </span>
                        </>
                      )}
                    </div>

                    {/* Message Content */}

                    <p
                      className="
                        whitespace-pre-wrap
                        break-words
                        leading-relaxed
                      "
                    >
                      {message.text}
                    </p>

                    {/* Suggested Action */}

                    {message.suggestedAction && (
                      <div className="pt-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleSuggestedAction(
                              message.suggestedAction,
                            )
                          }
                          className="
                            inline-flex items-center gap-2
                            rounded-lg
                            border border-amber-500
                            bg-amber-500
                            px-3 py-2
                            text-[11px] font-semibold
                            text-[#071A3D]
                            transition-colors
                            hover:bg-amber-600
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-amber-500
                            focus-visible:ring-offset-2
                          "
                        >
                          <span>
                            {message.suggestedAction.label}
                          </span>

                          {getExternalHttpUrl(
                            message.suggestedAction.url,
                          ) ? (
                            <ExternalLink
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          ) : (
                            <span aria-hidden="true">
                              →
                            </span>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Lead Form */}

                    {message.isLeadForm &&
                      !leadFormState.submitted && (
                        <form
                          onSubmit={handleLeadSubmit}
                          className="
                            mt-4 space-y-2.5
                            border-t border-border/50
                            pt-3
                          "
                        >
                          <div className="flex items-center gap-1.5">
                            <ShieldCheck
                              className="h-4 w-4 text-amber-500"
                              aria-hidden="true"
                            />

                            <span
                              className="
                                text-[10px]
                                font-bold uppercase
                                tracking-wider
                                text-amber-600
                                dark:text-amber-400
                              "
                            >
                              Request a Callback
                            </span>
                          </div>

                          {/* Name */}

                          <Input
                            id="chat-lead-name"
                            name="name"
                            type="text"
                            placeholder="Your full name"
                            value={leadFormState.name}
                            onChange={(event) =>
                              setLeadFormState(
                                (previous) => ({
                                  ...previous,
                                  name: event.target.value,
                                }),
                              )
                            }
                            autoComplete="name"
                            minLength={2}
                            maxLength={100}
                            disabled={isSubmittingLead}
                            className="h-9 bg-card text-xs"
                            required
                          />

                          {/* Email */}

                          <Input
                            id="chat-lead-email"
                            name="email"
                            type="email"
                            placeholder="Email address"
                            value={leadFormState.email}
                            onChange={(event) =>
                              setLeadFormState(
                                (previous) => ({
                                  ...previous,
                                  email: event.target.value,
                                }),
                              )
                            }
                            autoComplete="email"
                            maxLength={150}
                            disabled={isSubmittingLead}
                            className="h-9 bg-card text-xs"
                            required
                          />

                          {/* Mobile */}

                          <Input
                            id="chat-lead-mobile"
                            name="mobile"
                            type="tel"
                            inputMode="tel"
                            placeholder="Mobile / WhatsApp number"
                            value={leadFormState.mobile}
                            onChange={(event) =>
                              setLeadFormState(
                                (previous) => ({
                                  ...previous,
                                  mobile: event.target.value,
                                }),
                              )
                            }
                            autoComplete="tel"
                            maxLength={25}
                            disabled={isSubmittingLead}
                            className="h-9 bg-card text-xs"
                            required
                          />

                          {/* Consent */}

                          <label
                            htmlFor="chat-lead-consent"
                            className="
                              flex cursor-pointer
                              items-start gap-2
                              text-[10px]
                              leading-relaxed
                              text-muted-foreground
                            "
                          >
                            <input
                              id="chat-lead-consent"
                              name="consent"
                              type="checkbox"
                              checked={leadFormState.consent}
                              onChange={(event) =>
                                setLeadFormState(
                                  (previous) => ({
                                    ...previous,
                                    consent:
                                      event.target.checked,
                                  }),
                                )
                              }
                              disabled={isSubmittingLead}
                              required
                              className="
                                mt-0.5
                                h-3.5 w-3.5
                                shrink-0
                                accent-amber-500
                              "
                            />

                            <span>
                              I agree that ADYANTA Technologies
                              may contact me regarding this
                              enquiry.
                            </span>
                          </label>

                          {/* Submit */}

                          <Button
                            type="submit"
                            disabled={isSubmittingLead}
                            className="
                              h-9 w-full
                              bg-amber-500
                              text-xs font-semibold
                              text-[#071A3D]
                              hover:bg-amber-600
                              focus-visible:ring-2
                              focus-visible:ring-amber-500
                              focus-visible:ring-offset-2
                            "
                          >
                            {isSubmittingLead ? (
                              <>
                                <LoaderCircle
                                  className="
                                    mr-2 h-4 w-4
                                    animate-spin
                                  "
                                  aria-hidden="true"
                                />

                                Submitting...
                              </>
                            ) : (
                              <>
                                <Send
                                  className="mr-2 h-3.5 w-3.5"
                                  aria-hidden="true"
                                />

                                Submit Enquiry
                              </>
                            )}
                          </Button>
                        </form>
                      )}
                  </div>

                  {/* Timestamp */}

                  <time
                    className="
                      mt-1.5 px-1
                      text-[9px]
                      text-muted-foreground
                    "
                  >
                    {message.timestamp}
                  </time>
                </div>
              );
            })}

            {/* Typing Indicator */}

            {isTyping && (
              <div
                className="
                  flex items-center gap-2
                  px-2 py-2
                  text-xs text-muted-foreground
                "
                role="status"
                aria-live="polite"
              >
                <LoaderCircle
                  className="
                    h-4 w-4
                    animate-spin
                    text-amber-500
                  "
                  aria-hidden="true"
                />

                <span>
                  Checking configured knowledge...
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}

          <form
            onSubmit={handleChatSubmit}
            className="
              flex shrink-0 items-center gap-2
              border-t border-border
              bg-card p-3
            "
          >
            <label
              htmlFor="adyanta-ai-input"
              className="sr-only"
            >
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
                setInput(
                  event.target.value.slice(
                    0,
                    MAX_MESSAGE_LENGTH,
                  ),
                )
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
              className="
                h-10 w-10 shrink-0
                bg-amber-500 p-0
                text-[#071A3D]
                hover:bg-amber-600
                focus-visible:ring-2
                focus-visible:ring-amber-500
                focus-visible:ring-offset-2
              "
            >
              <Send
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Button>
          </form>

          {/* Footer */}

          <div
            className="
              flex shrink-0 items-center
              justify-center gap-1.5
              border-t border-border/50
              bg-muted/30
              px-3 py-2
              text-[9px]
              text-muted-foreground
            "
          >
            <CheckCircle2
              className="h-3 w-3 text-emerald-600"
              aria-hidden="true"
            />

            <span>
              Configured Knowledge
            </span>

            <span aria-hidden="true">•</span>

            <Headphones
              className="h-3 w-3"
              aria-hidden="true"
            />

            <span>
              Contact Handoff Available
            </span>
          </div>
        </section>
      )}
    </>
  );
};

export default AiChatbot;
