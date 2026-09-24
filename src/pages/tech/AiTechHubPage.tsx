import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ShieldCheck, CheckCircle2, ArrowRight, MessageSquare, Bot, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';

export const AiTechHubPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="AI Development & Enterprise Chatbots Hub"
        description="Grounded AI chatbots, retrieval-augmented generation (RAG), and workflow automation systems built by ADYANTA Technologies with zero hallucination."
        canonicalPath="/ai"
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent">
              Technology Practice
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Enterprise Artificial Intelligence & Automation
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We engineer retrieval-backed AI conversational agents and automation pipelines strictly bounded to approved enterprise knowledge bases. No hallucinations, no false pricing, and seamless CRM lead conversion.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl border border-border bg-card space-y-3">
              <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">Grounded Knowledge Retrieval</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Chatbots index approved FAQs, technical specifications, and service scopes. Responses cite factual company data and politely decline unverified claims.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card space-y-3">
              <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">Automated CRM Lead Pipeline</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                When visitors show commercial intent, the assistant captures contact details, budget ranges, and project scopes, synchronizing them directly into your CRM.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card space-y-3">
              <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">Direct WhatsApp & Human Handoff</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Complex technical inquiries or enterprise RFQ requests transition seamlessly to real sales engineers via WhatsApp with full conversation context preserved.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-xl border border-border bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">Try the Live AI Assistant</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Click the chat widget icon in the bottom-right corner to test our grounded retrieval in real time.
              </p>
            </div>
            <Button asChild className="bg-primary text-primary-foreground shrink-0">
              <Link to="/get-a-quote">Request AI Solution Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
