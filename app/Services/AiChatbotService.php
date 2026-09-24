<?php

namespace App\Services;

class AiChatbotService
{
    protected array $knowledgeBase = [
        "company" => "ADYANTA Technologies Pvt. Ltd., headquartered in Kamothe, Navi Mumbai.",
        "motto" => "FROM ORIGIN TO INFINITY",
        "phone" => "+91 90047 63926",
        "email" => "adyantatechnologiespvtltd@gmail.com",
        "deployments" => "Panvel Municipal Corporation (Fire NOC Portal, Citizen Grievance Portal), Ulhasnagar Municipal Corporation (Vendor Registration Portal), Shiv Shakkti Process Equipments Pvt. Ltd. (Engineering Platform), Jett4 Infrastructure (Data Center Construction Monitoring Portal), Bhairaav Group (ERP), Damian (Interior Procurement Portal).",
        "governance_rule" => "Strictly adhere to verified information. Never fabricate statistics, awards, clients, or certifications.",
    ];

    public function generateResponse(string $message, array $history = []): array
    {
        $lower = strtolower($message);

        // Grounded responses based on verified company data
        if (str_contains($lower, "contact") || str_contains($lower, "phone") || str_contains($lower, "reach") || str_contains($lower, "email")) {
            return [
                "text" => "You can reach our corporate headquarters at Kamothe, Sector-34, Navi Mumbai via phone/WhatsApp at +91 90047 63926 or email adyantatechnologiespvtltd@gmail.com.",
                "suggested_questions" => ["What are your office hours?", "How can I request a quote?"],
                "requires_human" => false,
            ];
        }

        if (str_contains($lower, "project") || str_contains($lower, "portfolio") || str_contains($lower, "municipal") || str_contains($lower, "pmc")) {
            return [
                "text" => "ADYANTA Technologies has architected and deployed sovereign e-governance systems including the Panvel Municipal Corporation (PMC) Fire NOC Portal and Citizen Grievance Platform, Ulhasnagar Municipal Corporation (UMC) Vendor Portal, and industrial platforms for Shiv Shakkti Process Equipments and Jett4 Infrastructure.",
                "suggested_questions" => ["Tell me about the PMC Fire NOC system", "What technology stack do you use?"],
                "requires_human" => false,
            ];
        }

        if (str_contains($lower, "service") || str_contains($lower, "stack") || str_contains($lower, "laravel") || str_contains($lower, "react")) {
            return [
                "text" => "Our core engineering capabilities include Custom Software Architecture, Laravel & PHP Enterprise Systems, Modern React & TypeScript frontends, Cloud Infrastructure & DevOps on Linux/AWS, ERP/CRM implementations, and Grounded AI Automation.",
                "suggested_questions" => ["Do you develop custom ERPs?", "How do you handle data security?"],
                "requires_human" => false,
            ];
        }

        return [
            "text" => "Thank you for inquiring with ADYANTA Technologies. We specialize in mission-critical public and enterprise software systems. Would you like to connect directly with a senior engineering consultant or schedule a scoping call?",
            "suggested_questions" => ["Connect with Senior Engineer", "Request Enterprise Proposal", "Explore Verified Case Studies"],
            "requires_human" => true,
        ];
    }
}
