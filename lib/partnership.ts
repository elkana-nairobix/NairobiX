import { normalizeWebsite } from "@/lib/engagement";

export const applicants = ["Individual", "Organization"] as const;
export const pathways = {
  referrals: {
    label: "Business referrals",
    question: "What businesses do you have relationships with, and how could you introduce them to NairobiX?",
  },
  projects: {
    label: "Existing client projects",
    question: "What types of clients do you currently serve, and where could NairobiX support you?",
  },
  both: {
    label: "Both",
    question: "Briefly describe your business relationships and potential client opportunities.",
  },
} as const;
export type Pathway = keyof typeof pathways;
export const interests = Object.keys(pathways) as Pathway[];
export const opportunities = [
  "I have an active client opportunity.",
  "I have potential opportunities under development.",
  "I have established business relationships but no immediate opportunity.",
  "I am still developing business relationships.",
] as const;

export const limits = { name: 120, organization: 200, email: 100, activity: 240, profile: 255, context: 800 };
export type TextField = keyof typeof limits;
export type Field = TextField | "applicant" | "interest" | "status" | "acknowledged";
export type Errors = Partial<Record<Field, string>>;

export function validateApplication(input: Record<string, unknown>) {
  const errors: Errors = {};
  function choice<T extends string>(key: Field, options: readonly T[], message: string) {
    const match = options.find(option => option === input[key]);
    if (!match) errors[key] = message;
    return match;
  }
  function text(key: TextField, message?: string) {
    const raw = input[key] ?? "";
    const value = typeof raw === "string" ? raw.trim() : "";
    if (typeof raw !== "string" || raw.length > limits[key]) errors[key] = `Use up to ${limits[key]} characters.`;
    else if (message && !value) errors[key] = message;
    return value;
  }

  const applicant = choice("applicant", applicants, "Choose who is applying.");
  const name = text("name", "Enter your full name.");
  const organization = applicant === "Organization" ? text("organization", "Enter your organization’s name.") : "";
  const email = text("email", "Enter your email address.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email ??= "Enter a valid email address.";
  const activity = text("activity", "Briefly describe your work.");
  const link = text("profile");
  const profile = normalizeWebsite(link);
  if (link && !profile) errors.profile ??= "Enter a public website or profile URL.";
  const interest = choice("interest", interests, "Choose a partnership pathway.");
  const context = text("context", "Describe your business relationships in two or three sentences.");
  const status = choice("status", opportunities, "Choose the statement that best describes your situation.");
  if (input.acknowledged !== true) errors.acknowledged = "Confirm the accuracy of your application and acknowledge the Privacy Policy.";
  return { errors, values: { applicant, name, organization, email, activity, profile, interest, context, status } };
}
