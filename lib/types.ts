export type ConfidenceLevel = "confirmed" | "claimed_by_founder" | "estimated" | "unknown";

export type TagType =
  | "category"
  | "distribution"
  | "revenue"
  | "product_pattern"
  | "founder_pattern"
  | "market"
  | "risk";

export type Founder = {
  name: string;
  twitter_url: string | null;
  linkedin_url: string | null;
  personal_site_url: string | null;
};

export type Tag = {
  name: string;
  type: TagType;
};

export type Source = {
  title: string;
  url: string;
  source_type: string;
  publication: string | null;
  published_at: string | null;
  notes: string;
  confidence_level: ConfidenceLevel;
};

export type CaseStudy = {
  customer_pain: string;
  killer_feature: string;
  why_now: string;
  how_it_got_users: string;
  distribution_strategy: string;
  revenue_model_detail: string;
  timeline: string;
  what_made_it_spread: string;
  what_builders_can_copy: string;
  what_to_avoid: string;
  buildable_idea: string;
  suggested_mvp: string;
  four_week_launch_plan: string;
  confidence_notes: string;
};

export type Product = {
  slug: string;
  name: string;
  one_line_description: string;
  website_url: string | null;
  logo_url: string | null;
  category: string;
  is_ai_product: boolean;
  business_model: string;
  revenue_model: string;
  pricing_summary: string;
  founder_count: number | null;
  founded_year: number | null;
  time_to_mvp: string;
  traction_summary: string;
  confidence_score: number;
  founders: Founder[];
  tags: Tag[];
  case_study: CaseStudy;
  sources: Source[];
};

export type SavedProduct = {
  slug: string;
  notes: string;
  savedAt: string;
};

export type ViewedProduct = {
  slug: string;
  viewedAt: string;
};

export type GeneratedIdea = {
  product_name: string;
  one_line_pitch: string;
  inspired_by: string[];
  target_user: string;
  painful_problem: string;
  killer_feature: string;
  why_now: string;
  mvp_features: string[];
  what_to_build_first: string;
  pricing: string;
  distribution_plan: string;
  first_7_days: string;
  first_30_days: string;
  biggest_risks: string[];
  validation_test: string;
};
