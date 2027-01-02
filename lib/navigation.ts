export const engagement = { label: "Get started", href: "/get-started" };

export const pillars = [
  {
    title: "Marketing",
    links: [{ label: "Digital Marketing", href: "/solutions/digital-marketing" }],
  },
  {
    title: "Technology",
    links: [
      { label: "Web & Digital Solutions", href: "/solutions/web-digital-solutions" },
      { label: "AI & Automation", href: "/solutions/ai-automation" },
      { label: "CRM & Business Systems", href: "/solutions/crm-business-systems" },
    ],
  },
];

export const footerLinks = {
  Solutions: pillars.flatMap(({ links }) => links),
  Company: [
    { label: "About NairobiX", href: "/about" },
    { label: "How We Work", href: "/#how-we-work" },
    { label: "In Practice", href: "/#in-practice" },
    { label: "Insights", href: "/insights" },
    { label: "Opportunity Network", href: "/partnership" },
  ],
  Resources: [
    { label: "Workspace", href: "https://portal.nairobix.com" },
    { label: "FAQs", href: "/#faq" },
    { label: "Enquiries", href: "/#enquiries" },
  ],
};
