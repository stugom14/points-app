/**
 * Apollo values — update this list to add or change values.
 */
export const APOLLO_VALUES = [
  "Stronger Together",
  "Pioneering Solutions",
  "Aligned to Purpose",
  "Considerate Two-Way, Honest Feedback",
  "Empowered Decision Making",
  "Delivery Focus",
] as const;

export type ApolloValue = (typeof APOLLO_VALUES)[number];
