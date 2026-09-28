<?php

namespace App\Services;

use Illuminate\Support\Str;

class AiChatbotService
{
    /**
     * Verified company knowledge used by the rule-based assistant.
     *
     * Keep this data factual. Do not add fabricated awards,
     * certifications, statistics, customers or performance claims.
     */
    protected array $knowledgeBase = [
        'company' => 'ADYANTA Technologies Pvt. Ltd.',
        'tagline' => 'FROM ORIGIN TO INFINITY',
        'message' => 'BUILD SMARTER. GROW FASTER.',
        'address' => 'Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India',
        'phone' => '+91 90047 63926',
        'email' => 'adyantatechnologiespvtltd@gmail.com',
        'hours' => 'Monday to Saturday, 09:00 AM to 07:00 PM IST',
        'whatsapp' => 'https://wa.me/919004763926',
        'website' => 'https://adyanta.shivshaktiequipments.com/',
        'services' => [
            'Custom Software Development',
            'Laravel & PHP Enterprise Systems',
            'React & TypeScript Applications',
            'Web Development',
            'Mobile App Development',
            'ERP & CRM',
            'HRMS',
            'SaaS Platforms',
            'AI & Machine Learning',
            'AI Automation',
            'Workflow & Business Automation',
            'API Integrations',
            'Cloud Infrastructure',
            'DevOps',
            'Cybersecurity',
            'E-commerce',
            'Technical SEO',
            'Digital Transformation',
            'Legacy Modernization',
        ],
        'technologies' => [
            'Laravel',
            'PHP',
            'React',
            'TypeScript',
            'JavaScript',
            'MySQL',
            'SQLite',
            'Linux',
            'AWS',
            'REST APIs',
            'AI / ML',
        ],
        'deployments' => [
            'Panvel Municipal Corporation (PMC) Fire NOC Portal',
            'Panvel Municipal Corporation (PMC) Citizen Grievance Platform',
            'Ulhasnagar Municipal Corporation (UMC) Vendor Registration Portal',
            'Shiv Shakkti Process Equipments Pvt. Ltd. Engineering Platform',
            'Jett4 Infrastructure Data Center Construction Monitoring Portal',
            'Bhairaav Group ERP',
            'Damian Interior Procurement Portal',
        ],
        'governance_rule' => 'Use verified information only. Never fabricate statistics, awards, certifications, customers, capabilities or guarantees.',
    ];

    /**
     * Generate a grounded chatbot response.
     *
     * The public response structure is intentionally kept compatible
     * with the existing frontend/API contract.
     */
    public function generateResponse(
        string $message,
        array $history = []
    ): array {
        $message = $this->normalizeMessage($message);

        if ($message === '') {
            return $this->response(
                'Please tell me what you would like to know about ADYANTA Technologies.',
                [
                    'What services do you provide?',
                    'How can I contact ADYANTA?',
                    'Can I request a project proposal?',
                ],
                false,
                'general',
            );
        }

        /*
         * Greeting / conversational intent.
         */
        if ($this->matches($message, [
            'hello',
            'hi',
            'hey',
            'namaste',
            'good morning',
            'good afternoon',
            'good evening',
        ])) {
            return $this->response(
                'Namaste! Welcome to ADYANTA Technologies. I can help you with our services, technology capabilities, verified project information, contact details and project enquiries.',
                [
                    'What services do you provide?',
                    'What technologies do you use?',
                    'How can I request a quote?',
                ],
                false,
                'greeting',
            );
        }

        /*
         * Contact / communication intent.
         */
        if ($this->matches($message, [
            'contact',
            'phone',
            'mobile',
            'call',
            'reach',
            'email',
            'mail',
            'whatsapp',
            'talk to',
            'speak to',
        ])) {
            return $this->response(
                sprintf(
                    'You can reach %s at %s. Phone/WhatsApp: %s. Email: %s. Office hours: %s.',
                    $this->knowledgeBase['company'],
                    $this->knowledgeBase['address'],
                    $this->knowledgeBase['phone'],
                    $this->knowledgeBase['email'],
                    $this->knowledgeBase['hours'],
                ),
                [
                    'What are your office hours?',
                    'How can I request a quote?',
                    'Can I speak with an engineer?',
                ],
                false,
                'contact',
            );
        }

        /*
         * Office hours intent.
         */
        if ($this->matches($message, [
            'office hours',
            'working hours',
            'business hours',
            'timing',
            'open',
            'available time',
        ])) {
            return $this->response(
                'Our office hours are Monday to Saturday, 09:00 AM to 07:00 PM IST.',
                [
                    'How can I contact you?',
                    'Can I request a project consultation?',
                ],
                false,
                'hours',
            );
        }

        /*
         * Location intent.
         */
        if ($this->matches($message, [
            'location',
            'located',
            'address',
            'office',
            'where are you',
            'navi mumbai',
            'kamothe',
        ])) {
            return $this->response(
                sprintf(
                    '%s is based at %s.',
                    $this->knowledgeBase['company'],
                    $this->knowledgeBase['address'],
                ),
                [
                    'How can I contact you?',
                    'What are your office hours?',
                    'How can I request directions?',
                ],
                false,
                'location',
            );
        }

        /*
         * Service intent.
         */
        if ($this->matches($message, [
            'service',
            'services',
            'what do you do',
            'what do you provide',
            'development',
            'software development',
            'web development',
            'app development',
            'mobile app',
            'custom software',
        ])) {
            return $this->response(
                'ADYANTA Technologies works on custom software and enterprise technology systems. Core capabilities include Laravel & PHP, React & TypeScript, web and mobile applications, ERP/CRM/HRMS, SaaS platforms, AI automation, API integrations, cloud/DevOps, cybersecurity, technical SEO and digital transformation.',
                [
                    'Do you develop custom ERP systems?',
                    'What technologies do you use?',
                    'Can you build a custom business application?',
                ],
                false,
                'services',
            );
        }

        /*
         * Technology / engineering stack intent.
         */
        if ($this->matches($message, [
            'stack',
            'technology',
            'technologies',
            'tech stack',
            'laravel',
            'php',
            'react',
            'typescript',
            'mysql',
            'sqlite',
            'aws',
            'linux',
            'devops',
            'api',
        ])) {
            return $this->response(
                'Our engineering stack includes Laravel and PHP, React and TypeScript, JavaScript, MySQL/SQLite, Linux, AWS-oriented cloud infrastructure, REST APIs and AI/ML technologies. The exact stack depends on the project architecture and requirements.',
                [
                    'Do you develop custom ERPs?',
                    'How do you handle data security?',
                    'Can you integrate third-party APIs?',
                ],
                false,
                'technology',
            );
        }

        /*
         * ERP / CRM / HRMS intent.
         */
        if ($this->matches($message, [
            'erp',
            'crm',
            'hrms',
            'business software',
            'business management',
            'inventory',
            'employee management',
            'sales system',
        ])) {
            return $this->response(
                'Yes. ADYANTA Technologies works on custom ERP, CRM and HRMS systems, including workflow-driven business applications, reporting, data management and system integrations.',
                [
                    'Can you build an ERP from scratch?',
                    'Do you support existing business software?',
                    'How can I discuss my requirements?',
                ],
                false,
                'erp_crm_hrms',
            );
        }

        /*
         * AI / automation intent.
         */
        if ($this->matches($message, [
            'ai',
            'artificial intelligence',
            'machine learning',
            'automation',
            'ai automation',
            'rag',
            'chatbot',
            'copilot',
            'workflow automation',
        ])) {
            return $this->response(
                'Our AI capabilities include grounded knowledge retrieval, enterprise knowledge systems, workflow automation, conversational interfaces, RAG-oriented retrieval pipelines and AI-assisted business processes. Solutions should be based on verified business data and appropriate access controls.',
                [
                    'Can you build an AI chatbot?',
                    'Can AI automate our business workflow?',
                    'How do you handle AI data security?',
                ],
                false,
                'ai',
            );
        }

        /*
         * Security intent.
         */
        if ($this->matches($message, [
            'security',
            'cybersecurity',
            'cyber security',
            'owasp',
            'authentication',
            'authorization',
            'data protection',
            'secure',
            'security audit',
        ])) {
            return $this->response(
                'Security work can include application hardening, authentication and authorization controls, data protection, infrastructure hardening, OWASP-focused risk mitigation, logging and security review support. Specific controls are selected according to the application and infrastructure requirements.',
                [
                    'Can you audit an existing application?',
                    'How do you protect business data?',
                    'Can you secure a Laravel application?',
                ],
                false,
                'security',
            );
        }

        /*
         * Portfolio / project intent.
         */
        if ($this->matches($message, [
            'project',
            'projects',
            'portfolio',
            'case study',
            'case studies',
            'client project',
            'municipal',
            'pmc',
            'umc',
        ])) {
            $deployments = implode(
                '; ',
                $this->knowledgeBase['deployments']
            );

            return $this->response(
                'Our documented project/deployment references include: ' . $deployments . '. For detailed project scope, modules and implementation specifics, please use the relevant case-study page or contact our team.',
                [
                    'Tell me about the PMC Fire NOC system.',
                    'What technology capabilities do you offer?',
                    'Can I request an enterprise proposal?',
                ],
                false,
                'portfolio',
            );
        }

        /*
         * Pricing / proposal / quotation intent.
         */
        if ($this->matches($message, [
            'price',
            'pricing',
            'cost',
            'budget',
            'quote',
            'quotation',
            'proposal',
            'estimate',
            'how much',
            'charges',
        ])) {
            return $this->response(
                'Project pricing depends on scope, modules, integrations, user roles, infrastructure, security requirements and delivery expectations. I can help start a project enquiry, but a final commercial estimate requires requirement scoping.',
                [
                    'Request a project quote',
                    'Connect with an engineering consultant',
                    'Discuss my requirements',
                ],
                true,
                'quote',
            );
        }

        /*
         * Human / sales handoff intent.
         */
        if ($this->matches($message, [
            'human',
            'person',
            'agent',
            'consultant',
            'engineer',
            'sales team',
            'call me',
            'callback',
            'talk with someone',
            'schedule a call',
            'book a call',
        ])) {
            return $this->response(
                'Certainly. A team member can assist with your requirement. Please share your name, email/phone and a brief project requirement through the enquiry form or contact channel.',
                [
                    'Open project enquiry',
                    'Contact ADYANTA',
                    'Request enterprise proposal',
                ],
                true,
                'human_handoff',
            );
        }

        /*
         * Website / company identity intent.
         */
        if ($this->matches($message, [
            'adyanta',
            'about company',
            'about adyanta',
            'who are you',
            'company information',
            'company',
        ])) {
            return $this->response(
                sprintf(
                    '%s is a technology company based in Navi Mumbai. Our positioning is "%s" and our message is "%s". We focus on custom software, enterprise applications, automation and digital technology solutions.',
                    $this->knowledgeBase['company'],
                    $this->knowledgeBase['tagline'],
                    $this->knowledgeBase['message'],
                ),
                [
                    'What services do you provide?',
                    'Where is ADYANTA located?',
                    'How can I contact you?',
                ],
                false,
                'company',
            );
        }

        /*
         * Default grounded response.
         */
        return $this->response(
            'I can help with ADYANTA Technologies services, technology stack, verified project information, AI and automation, ERP/CRM/HRMS, cybersecurity, contact details and project enquiries. For information that is not present in the verified knowledge base, please connect with our team.',
            [
                'Explore your services',
                'View verified case studies',
                'Request a project proposal',
            ],
            true,
            'general',
        );
    }

    /**
     * Build a consistent API response.
     */
    protected function response(
        string $text,
        array $suggestedQuestions = [],
        bool $requiresHuman = false,
        string $intent = 'general',
    ): array {
        return [
            'text' => $text,
            'suggested_questions' => array_values(
                array_unique(
                    array_filter($suggestedQuestions)
                )
            ),
            'requires_human' => $requiresHuman,
            'intent' => $intent,
            'source' => 'verified_adyanta_knowledge_base',
        ];
    }

    /**
     * Normalize incoming chatbot text safely.
     */
    protected function normalizeMessage(string $message): string
    {
        $message = trim(strip_tags($message));

        if ($message === '') {
            return '';
        }

        /*
         * Prevent unnecessarily large chatbot inputs.
         */
        if (mb_strlen($message) > 2000) {
            $message = mb_substr($message, 0, 2000);
        }

        return Str::lower(
            preg_replace('/\s+/u', ' ', $message) ?? $message
        );
    }

    /**
     * Determine whether a message contains one of the supplied terms.
     */
    protected function matches(
        string $message,
        array $terms
    ): bool {
        foreach ($terms as $term) {
            $term = Str::lower(trim($term));

            if ($term === '') {
                continue;
            }

            if (Str::contains($message, $term)) {
                return true;
            }
        }

        return false;
    }
}