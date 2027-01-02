export const choices = [
  { id: "digital-marketing", pillar: "Marketing", title: "Digital Marketing", detail: "Reach the right customers." },
  { id: "web-digital-solutions", pillar: "Technology", title: "Web & Digital Solutions", detail: "Build better digital experiences." },
  { id: "ai-automation", pillar: "Technology", title: "AI & Automation", detail: "Make everyday work smarter." },
  { id: "crm-business-systems", pillar: "Technology", title: "CRM & Business Systems", detail: "Connect your business operations." },
  { id: "guidance", pillar: "", title: "I'm not sure yet", detail: "I'd like some guidance." },
];

export function initialSolutions(value: unknown): string[] {
  const id = value === "ai-solutions" ? "ai-automation" : value === "crm-sales" ? "crm-business-systems" : value;
  return typeof id === "string" && choices.some(choice => choice.id === id) ? [id] : [];
}

export const limits = { company: 100, website: 255, objectives: 4000, name: 121, email: 100, phone: 30 };
export type TextField = keyof typeof limits;
export type RequestFields = Record<TextField, string> & { solutions: string[] };
export type Errors = Partial<Record<keyof RequestFields, string>>;

export function normalizeWebsite(value: string) {
  if (!value || /[\s\\]/.test(value) || /^[a-z][\w+.-]*:(?!\/\/)/i.test(value)) return "";
  try {
    const url = new URL(value.includes("://") ? value : "https://" + value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password ||
        !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]+$/i.test(url.hostname)) return "";
    return url.href.length <= limits.website ? url.href : "";
  } catch {
    return "";
  }
}

export function splitFullName(raw: unknown) {
  if (typeof raw !== "string") return null;
  const parts = raw.trim().split(/\s+/u);
  if (parts.some(part => !/\p{L}/u.test(part) || !/^[\p{L}\p{M}\p{Pd}'’ʼ.·\u200c\u200d]+$/u.test(part))) return null;
  const last = parts.pop()!;
  const first = parts.join(" ");
  if ([...first].length > 40 || [...last].length > 80) return null;
  return { first, last };
}

export const nameError = "Enter a valid name with up to 40 characters before the final name and 80 in the final name.";

export function validateRequest(raw: Record<string, unknown>) {
  const errors: Errors = {};
  function field(key: TextField) {
    const value = raw[key] ?? "";
    if (typeof value !== "string" || value.length > limits[key]) {
      errors[key] = `Use up to ${limits[key]} characters.`;
      return "";
    }
    return value.trim();
  }
  const solutions = Array.isArray(raw.solutions) ? raw.solutions : [];
  if (!solutions.length || solutions.length > 4 || solutions.some(id => !choices.some(choice => choice.id === id)) ||
      new Set(solutions).size !== solutions.length || (solutions.includes("guidance") && solutions.length !== 1)) {
    errors.solutions = "Select one or more solutions or ask for guidance.";
  }
  const company = field("company");
  if (!company) errors.company ??= "Enter your business name.";
  const link = field("website");
  const website = normalizeWebsite(link);
  if (link && !website) errors.website = "Enter a website or social link, for example https://example.com.";
  const objectives = field("objectives");
  if (!objectives) errors.objectives ??= "Tell us what you would like to achieve.";
  const name = typeof raw.name === "string" ? raw.name.trim().replace(/\s+/gu, " ") : "";
  if (!splitFullName(name)) errors.name = name ? nameError : "Enter your full name.";
  const email = field("email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email ??= "Enter a valid email address.";
  const number = field("phone");
  const phone = number.replace(/[\s().-]/g, "");
  if (number && !/^\+?\d{7,15}$/.test(phone)) errors.phone = "Enter a valid phone number, including the country code if needed.";
  const values: RequestFields = { solutions, company, website, objectives, name, email, phone };
  return { errors, values };
}
