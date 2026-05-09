import type { GeneratedIdea, Product } from "@/lib/types";

export type IdeaRequest = {
  skills: string;
  market: string;
  timeToBuild: string;
  distribution: string;
  selectedSlugs: string[];
};

export function buildIdeaPrompt(input: IdeaRequest, selectedProducts: Product[]) {
  return `
You are a product strategist for a solo technical founder.

Generate one product idea inspired by selected case studies and user preferences.
The idea must be buildable by one person in 1-4 weeks.
Avoid scams, spam, and unethical claims. Focus on practical software products with clear monetization.

User preferences:
${JSON.stringify(input, null, 2)}

Selected case studies:
${JSON.stringify(
  selectedProducts.map((product) => ({
    name: product.name,
    one_line_description: product.one_line_description,
    category: product.category,
    tags: product.tags.map((tag) => tag.name),
    what_builders_can_copy: product.case_study.what_builders_can_copy,
    what_to_avoid: product.case_study.what_to_avoid,
    buildable_idea: product.case_study.buildable_idea
  })),
  null,
  2
)}

Return JSON only:
{
  "product_name": "string",
  "one_line_pitch": "string",
  "inspired_by": ["string"],
  "target_user": "string",
  "painful_problem": "string",
  "killer_feature": "string",
  "why_now": "string",
  "mvp_features": ["string"],
  "what_to_build_first": "string",
  "pricing": "string",
  "distribution_plan": "string",
  "first_7_days": "string",
  "first_30_days": "string",
  "biggest_risks": ["string"],
  "validation_test": "string"
}
`;
}

export function parseIdeaJson(text: string): GeneratedIdea {
  const cleaned = text.trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("The model did not return JSON.");
  }
  return JSON.parse(cleaned.slice(start, end + 1)) as GeneratedIdea;
}
