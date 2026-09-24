import React from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { COMPANY_INFO } from '@/data/mockData';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'refund' | 'cookie';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const contentMap = {
    privacy: {
      title: 'Privacy Policy',
      path: '/privacy-policy',
      date: 'Effective Date: September 2026',
      body: [
        'ADYANTA Technologies Pvt. Ltd. (referred to as "ADYANTA", "we", "us", or "our") respects the privacy of our visitors, municipal clients, and enterprise partners.',
        'Information We Collect: We collect information submitted through our contact forms, quote wizards, career portal, and customer support chatbot, including names, corporate emails, phone numbers, and technical project scopes.',
        'Use of Information: Information collected is utilized strictly for technical project evaluation, commercial quotations, candidate screening, and customer support. We do not sell or rent personal information to commercial data brokers.',
        'Data Security: We implement TLS 1.3 encryption, firewalls, and strict role-based access to safeguard all submitted project dossiers.',
        'Contact: For privacy inquiries, please contact adyantatechnologiespvtltd@gmail.com.',
      ],
    },
    terms: {
      title: 'Terms of Service',
      path: '/terms',
      date: 'Effective Date: September 2026',
      body: [
        'By accessing the ADYANTA Technologies corporate website or contracting our software engineering services, you agree to these Terms of Service.',
        'Intellectual Property: All source code, design assets, and case study documentation published on this portal are the intellectual property of ADYANTA Technologies Pvt. Ltd. and our respective municipal and corporate clients.',
        'Verifiable Case Studies: Case study descriptions reflect verified operational systems. Reproduction or misattribution of our client work is strictly prohibited.',
        'Governing Law: Any dispute arising out of or related to our website or technical engagements shall be governed by the laws of India and subject to the exclusive jurisdiction of the courts of Navi Mumbai / Mumbai.',
      ],
    },
    refund: {
      title: 'Refund & Commercial Policy',
      path: '/refund-policy',
      date: 'Effective Date: September 2026',
      body: [
        'Software Engineering Milestone Billing: ADYANTA Technologies contracts software development, e-governance systems, and architectural consulting based on mutually approved Statements of Work (SOW) and defined milestone deliverables.',
        'Advance Retainers: Retainers paid for initial discovery, architectural design, and server provisioning are non-refundable once engineering work has commenced.',
        'Dispute Resolution: In the event of a milestone delivery query, our executive committee coordinates formal code audits and remediation within 14 business days.',
      ],
    },
    cookie: {
      title: 'Cookie & Tracking Policy',
      path: '/cookie-policy',
      date: 'Effective Date: September 2026',
      body: [
        'ADYANTA Technologies utilizes privacy-first, first-party visitor telemetry to monitor site performance, page popularity, and form completion rates.',
        'No Third-Party Ad Trackers: We do not deploy intrusive third-party cross-site advertising cookies or behavioral ad tracking pixels.',
        'Functional Storage: Essential browser local storage is utilized to maintain user session preferences, dark mode states, and chatbot conversation continuity.',
      ],
    },
  };

  const item = contentMap[type];

  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title={`${item.title} | ADYANTA Technologies`}
        description={`Read the official ${item.title} for ADYANTA Technologies Pvt. Ltd.`}
        canonicalPath={item.path}
      />

      <section className="py-16 md:py-20 bg-muted/40 border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-accent">
            Legal & Compliance
          </span>
          <h1 className="font-display text-4xl font-bold text-foreground">{item.title}</h1>
          <p className="text-xs text-muted-foreground">{item.date}</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 text-sm text-muted-foreground leading-relaxed">
          {item.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}

          <div className="pt-8 border-t border-border text-xs text-foreground/80 space-y-1">
            <p><strong>Corporate Entity:</strong> ADYANTA Technologies Pvt. Ltd.</p>
            <p><strong>Location:</strong> {COMPANY_INFO.location}</p>
            <p><strong>Email:</strong> {COMPANY_INFO.email}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
