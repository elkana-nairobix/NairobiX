export function solutionSlug(id: string) {
  if (id === "crm-sales") return "crm-business-systems";
  if (id === "ai-solutions" || id === "business-automation") return "ai-automation";
  return id;
}

export function solutionPath(id: string) {
  return `/solutions/${solutionSlug(id)}`;
}
