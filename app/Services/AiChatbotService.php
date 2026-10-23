<?php

namespace App\Services;

use Illuminate\Support\Str;

class AiChatbotService
{
    /**
     * Verified company knowledge base.
     *
     * Keep company details accurate and up to date.
     * Do not add unsupported claims, awards, certifications,
     * statistics, customers, or guarantees.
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
     * Generate a grounded rule-based chatbot response.
     *
     * The response structure remains compatible with the
     * existing frontend/API contract.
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

        // Greeting intent.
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
                'Namaste! Welcome to ADYANTA Technologies. I can help you with our services, technology capabilities, project references, contact details and project enquiries.',
                [
                    'What services do you provide?',
                    'What technologies do you use?',
                    'How can I request a quote?',
                ],
                false,
                'greeting',
            );
        }

        // Office hours intent before generic contact intent.
        if ($this->matches($message, [
            'office hours',
            'working hours',
            'business hours',
            'opening hours',
            'timing',
            'what time do you open',
            'when do you close',
            'are you open',
        ])) {
            return $this->response(
                'Our listed office hours are Monday to Saturday, 09:00 AM to 07:00 PM IST.',
                [
                    'How can I contact you?',
                    'Can I request a project consultation?',
                ],
                false,
                'hours',
            );
        }

        // Contact intent.
        if ($this->matches($message, [
            'contact',
            'phone',
            'mobile number',
            'call',
            'reach',
            'email',
            'mail',
            'whatsapp',
            'talk to',
            'speak to',
            'contact details',
        ])) {
            return $this->response(
                sprintf(
                    "You can contact %s at %s.\nPhone: %s\nWhatsApp: %s\nEmail: %s\nOffice hours: %s\nWebsite: %s",
                    $this->knowledgeBase['company'],
                    $this->knowledgeBase['address'],
                    $this->knowledgeBase['phone'],
                    $this->knowledgeBase['whatsapp'],
                    $this->knowledgeBase['email'],
                    $this->knowledgeBase['hours'],
                    $this->knowledgeBase['website'],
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

        // Location intent.
        if ($this->matches($message, [
            'location',
            'located',
            'address',
            'office address',
            'where are you',
            'where is your office',
            'navi mumbai',
            'kamothe',
            'directions',
        ])) {
            return $this->response(
                sprintf(
                    "%s is based at %s.\nPhone: %s\nWebsite: %s",
                    $this->knowledgeBase['company'],
                    $this->knowledgeBase['address'],
                    $this->knowledgeBase['phone'],
                    $this->knowledgeBase['website'],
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

        // Service intent.
        if ($this->matches($message, [
            'service',
            'services',
            'what do you do',
            'what do you provide',
            'what services do you offer',
            'software development',
            'web development',
            'app development',
            'mobile app',
            'custom software',
            'digital transformation',
        ])) {
            return $this->response(
                'ADYANTA Technologies works on custom software and enterprise technology systems. Listed capabilities include Laravel and PHP systems, React and TypeScript applications, web and mobile development, ERP/CRM/HRMS, SaaS platforms, AI automation, API integrations, cloud infrastructure, DevOps, cybersecurity, technical SEO and digital transformation.',
                [
                    'Do you develop custom ERP systems?',
                    'What technologies do you use?',
                    'Can you build a custom business application?',
                ],
                false,
                'services',
            );
        }

        // Technology intent.
        if ($this->matches($message, [
            'technology',
            'technologies',
            'tech stack',
            'technology stack',
            'which framework',
            'laravel',
            'php',
            'react',
            'typescript',
            'mysql',
            'sqlite',
            'aws',
            'linux',
            'devops',
            'rest api',
            'api integration',
        ])) {
            return $this->response(
                'Our listed engineering technologies include Laravel, PHP, React, TypeScript, JavaScript, MySQL, SQLite, Linux, AWS-oriented infrastructure, REST APIs and AI/ML. The exact stack depends on the project requirements and architecture.',
                [
                    'Can you integrate third-party APIs?',
                    'Do you develop custom ERP systems?',
                    'How do you approach application security?',
                ],
                false,
                'technology',
            );
        }

        // ERP, CRM and HRMS intent.
        if ($this->matches($message, [
            'erp',
            'crm',
            'hrms',
            'business software',
            'business management',
            'inventory management',
            'employee management',
            'sales system',
            'enterprise resource planning',
            'customer relationship management',
        ])) {
            return $this->response(
                'ADYANTA Technologies lists ERP, CRM and HRMS among its capabilities. Business systems can be scoped around workflows, reporting, data management, user roles and required integrations. The exact scope depends on your requirements.',
                [
                    'Can you build an ERP from scratch?',
                    'Can you integrate existing business software?',
                    'How can I discuss my requirements?',
                ],
                false,
                'erp_crm_hrms',
            );
        }

        // AI and automation intent.
        if ($this->matches($message, [
            'artificial intelligence',
            'machine learning',
            'ai automation',
            'workflow automation',
            'business automation',
            'rag',
            'chatbot',
            'copilot',
            'ai solution',
            'ai solutions',
        ]) || $this->matchesExactWord($message, 'ai')) {
            return $this->response(
                'Our listed AI-related capabilities include AI/ML, automation and conversational interfaces. An AI solution should be scoped around verified business data, appropriate access controls, privacy requirements and the intended workflow.',
                [
                    'Can you build an AI chatbot?',
                    'Can AI automate our business workflow?',
                    'How should AI data access be controlled?',
                ],
                false,
                'ai',
            );
        }

        // Security intent.
        if ($this->matches($message, [
            'security',
            'cybersecurity',
            'cyber security',
            'owasp',
            'authentication',
            'authorization',
            'data protection',
            'secure application',
            'security audit',
            'application security',
        ])) {
            return $this->response(
                'Security requirements can include authentication and authorization controls, application hardening, data protection, infrastructure hardening, OWASP-focused risk mitigation, logging and security reviews. The specific controls depend on the application and infrastructure. A security outcome cannot be guaranteed without appropriate assessment and testing.',
                [
                    'Can you review an existing application?',
                    'How can I protect business data?',
                    'Can you secure a Laravel application?',
                ],
                false,
                'security',
            );
        }

        // Pricing and quotation intent.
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
            'project cost',
        ])) {
            return $this->response(
                'Project pricing depends on scope, modules, integrations, user roles, infrastructure, security requirements and delivery expectations. I can help start a project enquiry, but a reliable commercial estimate requires requirement scoping.',
                [
                    'Request a project quote',
                    'Connect with an engineering consultant',
                    'Discuss my requirements',
                ],
                true,
                'quote',
            );
        }

        // Human handoff intent.
        if ($this->matches($message, [
            'human',
            'real person',
            'live agent',
            'consultant',
            'engineer',
            'sales team',
            'call me',
            'callback',
            'call back',
            'talk with someone',
            'schedule a call',
            'book a call',
            'speak to someone',
        ])) {
            return $this->response(
                'A team member can help discuss your requirement. Please share your name, contact details and a brief project description through the enquiry form, or contact us directly at ' .
                    $this->knowledgeBase['phone'] . ' or ' .
                    $this->knowledgeBase['email'] . '.',
                [
                    'Open project enquiry',
                    'Contact ADYANTA',
                    'Request an enterprise proposal',
                ],
                true,
                'human_handoff',
            );
        }

        // Portfolio and project references.
        if ($this->matches($message, [
            'project',
            'projects',
            'portfolio',
            'case study',
            'case studies',
            'client project',
            'municipal corporation',
            'fire noc',
            'citizen grievance',
            'vendor registration',
        ]) || $this->matchesExactWord($message, 'pmc')
            || $this->matchesExactWord($message, 'umc')) {
            $deployments = implode(
                '; ',
                $this->knowledgeBase['deployments']
            );

            return $this->response(
                'Documented project/deployment references in our current knowledge base include: ' .
                    $deployments .
                    '. For detailed scope and implementation information, please consult the relevant case-study page or contact our team.',
                [
                    'Tell me about the PMC Fire NOC project',
                    'What technology capabilities do you offer?',
                    'Can I request an enterprise proposal?',
                ],
                false,
                'portfolio',
            );
        }

        // Company identity intent.
        if ($this->matches($message, [
            'about company',
            'about adyanta',
            'who are you',
            'company information',
            'company profile',
            'tell me about your company',
        ]) || $this->matchesExactWord($message, 'adyanta')) {
            return $this->response(
                sprintf(
                    "%s is a technology company based in Navi Mumbai.\nTagline: %s\nMessage: %s\nWebsite: %s\nWe list custom software, enterprise applications, automation and digital technology solutions among our capabilities.",
                    $this->knowledgeBase['company'],
                    $this->knowledgeBase['tagline'],
                    $this->knowledgeBase['message'],
                    $this->knowledgeBase['website'],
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

        // Default grounded response.
        return $this->response(
            'I can help with ADYANTA Technologies services, technology stack, documented project references, AI and automation, ERP/CRM/HRMS, cybersecurity, contact details and project enquiries. For information not covered by the current knowledge base, please contact our team.',
            [
                'Explore your services',
                'View documented project references',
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
     * Normalize incoming chatbot text.
     */
    protected function normalizeMessage(string $message): string
    {
        $message = trim(strip_tags($message));

        if ($message === '') {
            return '';
        }

        // Limit input length to reduce unnecessary processing.
        if (mb_strlen($message, 'UTF-8') > 2000) {
            $message = mb_substr($message, 0, 2000, 'UTF-8');
        }

        // Normalize repeated whitespace safely.
        $message = preg_replace('/\s+/u', ' ', $message) ?? $message;

        return Str::lower(trim($message));
    }

    /**
     * Match configured terms.
     *
     * Multi-word phrases use substring matching.
     * Single words use word boundaries to reduce false matches.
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

            if (str_contains($term, ' ')) {
                if (Str::contains($message, $term)) {
                    return true;
                }

                continue;
            }

            if ($this->matchesExactWord($message, $term)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Match a complete word, not part of another word.
     */
    protected function matchesExactWord(
        string $message,
        string $word
    ): bool {
        $pattern = '/(?<![\p{L}\p{N}_])' .
            preg_quote($word, '/') .
            '(?![\p{L}\p{N}_])/u';

        return preg_match($pattern, $message) === 1;
    }
}