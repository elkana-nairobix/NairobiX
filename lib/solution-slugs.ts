import { ALL_SOLUTIONS } from "./site-data";
import { solutionSlug } from "./solution-path";

// Keep legacy IDs for integrations, publish each canonical route once.
export const solutionSlugs = Array.from(
  new Set(ALL_SOLUTIONS.map(({ id }) => solutionSlug(id))),
);
