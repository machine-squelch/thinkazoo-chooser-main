/**
 * questions.js - Manages assessment questions for Thinkazoo
 * © 2025 Adam Gurley. All Rights Reserved.
 */

// User type question (first question for all users)
const userTypeQuestion = {
    id: 0,
    text: "Are you using this assessment as an individual or for a business?",
    options: [
        "Individual with no AI experience",
        "Small to medium business",
        "Large enterprise"
    ]
};

// Business-oriented questions
const businessQuestions = [
    {
        id: 1,
        text: "What specific problem or opportunity is your business trying to address with AI?",
        options: [
            "Automate repetitive tasks",
            "Enhance customer experience",
            "Improve decision-making",
            "Generate creative content",
            "Analyze large datasets",
            "Other (please specify)"
        ],
        explanation: "Different AI solutions excel at different tasks. Your primary goal helps us narrow down the most effective options."
    },
    {
        id: 2,
        text: "What is your primary business goal for implementing AI?",
        options: [
            "Increase revenue",
            "Reduce costs",
            "Improve efficiency",
            "Enhance product/service quality",
            "Gain competitive advantage",
            "Other (please specify)"
        ],
        explanation: "Your business objectives determine which AI solutions will deliver the most value for your specific situation."
    },
    {
        id: 3,
        text: "What is your budget range for AI implementation?",
        options: [
            "Under $10,000",
            "$10,000-$50,000",
            "$50,000-$100,000",
            "$100,000-$500,000",
            "Over $500,000"
        ],
        explanation: "AI solutions range from affordable no-code platforms to enterprise-grade custom systems. Your budget helps us recommend realistic options."
    },
    {
        id: 4,
        text: "How would you describe your organization's technical expertise?",
        options: [
            "No technical staff",
            "Basic technical knowledge",
            "Dedicated IT team",
            "Experienced data scientists",
            "AI specialists on staff"
        ],
        explanation: "Your team's technical capabilities affect which solutions you can implement and maintain effectively without additional hiring."
    },
    {
        id: 5,
        text: "What data does your business currently have available for AI implementation?",
        options: [
            "Extensive structured data",
            "Limited structured data",
            "Unstructured data (text, images, etc.)",
            "Very little data",
            "Not sure"
        ],
        explanation: "Different AI solutions have different data requirements. This helps us match you with solutions compatible with your existing data assets."
    },
    {
        id: 6,
        text: "How important is explainability in your AI solution?",
        options: [
            "Critical (must understand all decisions)",
            "Very important",
            "Somewhat important",
            "Not important"
        ],
        explanation: "Some AI models are more transparent than others. In regulated industries, explainable AI may be a requirement rather than a preference."
    },
    {
        id: 7,
        text: "What regulatory requirements must your AI solution comply with?",
        options: [
            "Healthcare (HIPAA)",
            "Financial (GDPR, CCPA)",
            "None",
            "Not sure",
            "Other (please specify)"
        ],
        explanation: "Regulatory compliance affects which AI solutions are viable for your industry and use case."
    },
    {
        id: 8,
        text: "What is your preferred timeline for implementing an AI solution?",
        options: [
            "Immediate (1-3 months)",
            "Short-term (3-6 months)",
            "Medium-term (6-12 months)",
            "Long-term (1+ years)"
        ],
        explanation: "Implementation timelines vary widely between AI solutions. This helps us recommend options that align with your schedule."
    },
    {
        id: 9,
        text: "How would you describe your organization's culture regarding new technology adoption?",
        options: [
            "Early adopter/innovative",
            "Cautious but open",
            "Traditional/resistant to change",
            "Mixed (varies by department)"
        ],
        explanation: "Organizational culture significantly impacts AI adoption success. This helps us recommend solutions with the right change management approach."
    },
    {
        id: 10,
        text: "Who are the primary users or beneficiaries of your AI solution?",
        options: [
            "Internal employees",
            "Customers/clients",
            "Business partners",
            "General public",
            "Other (please specify)"
        ],
        explanation: "The intended users affect interface requirements, training needs, and overall solution design."
    }
];

// Individual-oriented questions
const individualQuestions = [
    {
        id: 1,
        text: "What type of AI application are you most interested in creating?",
        options: [
            "Chatbot or virtual assistant",
            "Content creation tool (text, images, video)",
            "Personal productivity app",
            "Educational or learning tool",
            "Entertainment application",
            "Other (please specify)"
        ],
        explanation: "Different AI applications require different technologies and approaches. This helps us recommend the right starting point."
    },
    {
        id: 2,
        text: "What is your main motivation for creating an AI application?",
        options: [
            "Generate income through app sales",
            "Create a subscription service",
            "Solve a personal problem",
            "Learn about AI technology",
            "Build a portfolio project",
            "Other (please specify)"
        ],
        explanation: "Your goals determine which AI solutions and business models will be most appropriate for your project."
    },
    {
        id: 3,
        text: "What is your budget for developing and launching your AI application?",
        options: [
            "Under $1,000",
            "$1,000-$5,000",
            "$5,000-$10,000",
            "$10,000-$25,000",
            "Over $25,000"
        ],
        explanation: "AI development costs vary widely. Your budget helps us recommend feasible approaches without unnecessary expenses."
    },
    {
        id: 4,
        text: "How would you describe your technical skills?",
        options: [
            "No coding experience",
            "Basic understanding of programming",
            "Comfortable with coding but new to AI",
            "Experienced developer",
            "AI/ML background"
        ],
        explanation: "Your technical skills determine which development approaches and tools will be most accessible to you."
    },
    {
        id: 5,
        text: "What resources do you have available to help build your AI application?",
        options: [
            "Just myself",
            "Friends or family with technical skills",
            "Online tutorials and communities",
            "Willing to hire freelancers",
            "Planning to work with a development company"
        ],
        explanation: "Available resources affect the feasibility of different development approaches and timelines."
    },
    {
        id: 6,
        text: "How important is it that you understand how the AI makes decisions in your application?",
        options: [
            "Very important - I need to understand everything",
            "Important for major features only",
            "Somewhat important",
            "Not important as long as it works"
        ],
        explanation: "Some AI models are more transparent than others. This helps us recommend solutions that match your explainability requirements."
    },
    {
        id: 7,
        text: "What platform would you like to launch your AI application on?",
        options: [
            "Web application",
            "Mobile app (iOS/Android)",
            "Desktop software",
            "Multiple platforms",
            "Not sure yet"
        ],
        explanation: "Different platforms have different development requirements, costs, and user expectations."
    },
    {
        id: 8,
        text: "What is your timeline for creating and launching your AI application?",
        options: [
            "As soon as possible (1-2 months)",
            "Short-term (3-6 months)",
            "Medium-term (6-12 months)",
            "Long-term project (1+ years)"
        ],
        explanation: "Development timelines vary based on complexity, platform, and approach. This helps us recommend realistic options."
    },
    {
        id: 9,
        text: "How comfortable are you with learning new technologies?",
        options: [
            "Very comfortable - I enjoy learning new tech",
            "Moderately comfortable",
            "Somewhat uncomfortable but willing to learn",
            "Prefer to avoid learning complex technologies"
        ],
        explanation: "Some AI development approaches require more technical learning than others. This helps us match solutions to your learning preferences."
    },
    {
        id: 10,
        text: "Who is the target audience for your AI application?",
        options: [
            "General consumers",
            "Professionals in a specific field",
            "Students or educators",
            "Hobbyists or enthusiasts",
            "Other (please specify)"
        ],
        explanation: "Your target audience affects design requirements, marketing approach, and overall product strategy."
    }
];

// Store user responses
let userResponses = [];
let userType = null; // 0 = Individual, 1 = Small/Medium Business, 2 = Large Enterprise

// Initialize all questions with empty responses
function initializeResponses() {
    userResponses = [];
    // +1 for the user type question
    for (let i = 0; i < 11; i++) {
        userResponses.push(null);
    }
}

// Get the appropriate questions based on user type
function getQuestions() {
    // First question is always the user type question
    if (userType === null) {
        // Return the user type question along with default questions (using individual questions as default)
        // This ensures all questions are loaded from the beginning
        return [userTypeQuestion].concat(individualQuestions);
    }
    
    // Return questions based on user type
    if (userType === 0) { // Individual
        return [userTypeQuestion].concat(individualQuestions);
    } else { // Business (small/medium or large)
        return [userTypeQuestion].concat(businessQuestions);
    }
}

// Export functions and variables
window.questionModule = {
    userTypeQuestion,
    businessQuestions,
    individualQuestions,
    userResponses,
    userType,
    initializeResponses,
    getQuestions
};
