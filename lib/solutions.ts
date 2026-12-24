/** Public solution vocabulary. Provider-facing values and legacy identifiers live separately. */
export type Solution = {
  id: string;
  title: string;
  pillar: "Marketing" | "Technology";
  heading: string;
  description: string;
  challenge: string;
  capabilities: string[];
  applications: { title: string; description: string }[];
  outcomes: string[];
  approach: string;
  technology?: string;
  faqs: { question: string; answer: string }[];
};

export const SOLUTIONS: Solution[] = [
  {
    id: "digital-marketing", title: "Digital Marketing", pillar: "Marketing",
    heading: "Make every marketing effort work with a purpose.",
    description: "Connect strategy, content and channels to reach the right people and turn interest into meaningful business opportunities.",
    challenge: "Activity is not the same as progress. When channels, messages and follow-up operate separately, it becomes difficult to understand what is working or decide where to invest next.",
    capabilities: ["Marketing strategy and planning", "Social media marketing", "Paid advertising", "Search engine optimization", "Content marketing", "Email marketing", "Lead generation and conversion", "Marketing analytics and optimization"],
    applications: [
      { title: "Find the right audience", description: "Develop a clear proposition and channel plan around the people you want to reach." },
      { title: "Turn attention into enquiries", description: "Connect campaigns and useful content to landing pages and a clear next step." },
      { title: "Learn and improve", description: "Use meaningful reporting to understand the journey and guide future decisions." },
    ],
    outcomes: ["Clearer priorities and a more consistent message", "More useful insight into marketing activity", "A joined-up journey from discovery to enquiry"],
    approach: "We begin with your objectives, audience and existing activity. Together we choose the channels and measures that fit, put the plan into practice, and refine it as we learn.",
    faqs: [
      { question: "Can you work with our existing marketing team?", answer: "Yes. The scope can support an in-house team, complement specialist partners, or cover a defined piece of work." },
      { question: "Do we need every channel?", answer: "No. We recommend a mix based on your audience, objectives, resources and what can be measured sensibly." },
      { question: "How does marketing connect to sales?", answer: "We can help connect campaigns and enquiry journeys with your CRM and follow-up process, so useful context is not lost between teams." },
    ],
  },
  {
    id: "web-digital-solutions", title: "Web & Digital Solutions", pillar: "Technology",
    technology: "This website uses Next.js and React. Technology choices for each project depend on its requirements and existing systems.",
    heading: "Digital experiences built around real needs.",
    description: "Create and improve websites, commerce experiences and digital platforms that help people find information and get things done.",
    challenge: "A digital experience can look polished yet make a simple task difficult. Fragmented content, slow journeys and disconnected systems create friction for customers and teams alike.",
    capabilities: ["Website design and development", "E-commerce solutions", "Web applications", "Digital platforms and portals", "Website maintenance and optimization"],
    applications: [
      { title: "A clearer public presence", description: "Give visitors useful information, accessible navigation and a straightforward route to contact." },
      { title: "A better way to transact", description: "Design commerce journeys around products, fulfilment and customer support." },
      { title: "Tools for daily work", description: "Develop web applications or portals that bring a specific process into one coherent experience." },
    ],
    outcomes: ["More understandable customer journeys", "Digital tools aligned with operational needs", "A foundation that can be maintained and improved"],
    approach: "We map the people, content and tasks involved before design and development. We test the experience, connect the systems it needs and plan for ongoing improvement.",
    faqs: [
      { question: "Can you improve an existing website?", answer: "Yes. We can review the current experience and agree whether focused improvements or a larger rebuild are appropriate." },
      { question: "Do you build more than websites?", answer: "Yes. Depending on the requirement, the work can include e-commerce, web applications or digital platforms and portals." },
      { question: "What happens after launch?", answer: "Maintenance and optimization can be included in the scope, with responsibilities agreed before launch." },
    ],
  },
  {
    id: "ai-automation", title: "AI & Automation", pillar: "Technology",
    heading: "Give people more room for the work that matters.",
    description: "Apply AI and automation to practical workflows, from answering routine questions to moving information between systems.",
    challenge: "Repeated handoffs and manual tasks can slow a team down. AI and automation are most useful when they address a specific need, with clear oversight and a sensible place for people in the process.",
    capabilities: ["AI assistants and agents", "Intelligent chatbots", "Business process automation", "Marketing and sales automation", "AI-powered workflows", "AI integration and implementation"],
    applications: [
      { title: "Support a conversation", description: "Help visitors find relevant information and identify the next step through an assistant or chatbot." },
      { title: "Reduce repetitive handoffs", description: "Move routine information between tools and notify the right person when attention is needed." },
      { title: "Assist a team", description: "Bring useful context into a workflow while retaining human review for consequential decisions." },
    ],
    outcomes: ["Less repetitive administration", "More consistent handling of routine steps", "Clearer visibility into where human attention is needed"],
    approach: "We examine the workflow first, identify a bounded use case and agree on controls. We then implement, test and review the solution with the people who will use it.",
    faqs: [
      { question: "Does automation replace our team?", answer: "The aim is to support people by reducing repetitive work. Human oversight remains important, especially for sensitive or consequential actions." },
      { question: "Where should we start with AI?", answer: "Start with a well-defined problem and information you can use responsibly. We can help assess whether AI, conventional automation or a simpler change is the better fit." },
      { question: "Can this connect to our existing systems?", answer: "Often, yes. Feasibility depends on the systems, available interfaces, permissions and the quality of the information involved." },
    ],
  },
  {
    id: "crm-business-systems", title: "CRM & Business Systems", pillar: "Technology",
    technology: "This website includes a Zoho CRM integration. The right platform and integrations depend on your existing systems and requirements.",
    heading: "Bring customer information and business processes together.",
    description: "Make customer relationships easier to manage with systems designed around your sales, onboarding and reporting needs.",
    challenge: "When customer information is spread across inboxes, spreadsheets and individual tools, follow-up depends on memory and teams lack a shared view of what happens next.",
    capabilities: ["CRM implementation and customization", "Lead and sales management systems", "Business management solutions", "Customer onboarding systems", "Systems and API integrations", "Data migration and reporting"],
    applications: [
      { title: "Manage the pipeline", description: "Give enquiries, opportunities and follow-up a shared structure that reflects your sales process." },
      { title: "Make onboarding coherent", description: "Coordinate the information and handoffs needed when a new customer comes on board." },
      { title: "Connect the picture", description: "Bring relevant data together from existing systems and build reporting around useful questions." },
    ],
    outcomes: ["A clearer view of customer relationships", "More consistent follow-up and handoffs", "Reporting based on an agreed process"],
    approach: "We start by understanding your current process and data, then configure the system, plan any migration and integrations, and support adoption with the people using it.",
    faqs: [
      { question: "Can you work with our current CRM?", answer: "We can assess your existing setup and recommend improvements where the platform and available access support them." },
      { question: "Can existing customer data be migrated?", answer: "Migration can be included after reviewing data quality, source formats, permissions and the destination system." },
      { question: "Will a CRM work on its own?", answer: "A CRM is most useful when the process and responsibilities around it are clear. We consider those alongside configuration and integrations." },
    ],
  },
];

export const SOLUTION_PILLARS = [
  { id: "marketing", title: "Marketing", description: "Build understanding, reach the right people and create opportunities.", solutions: SOLUTIONS.filter((solution) => solution.pillar === "Marketing") },
  { id: "technology", title: "Technology", description: "Make experiences, information and processes work better together.", solutions: SOLUTIONS.filter((solution) => solution.pillar === "Technology") },
] as const;
