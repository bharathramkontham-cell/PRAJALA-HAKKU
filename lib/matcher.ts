import schemesData from '../data/schemes.json';
import { Language } from './i18n';

export interface UserProfile {
  districtId: string;
  state: 'Telangana' | 'Andhra Pradesh';
  occupation: string;
  incomeBracket: '<10k' | '10k-25k' | '25k-50k' | '>50k';
  age: number;
  specialCategory: string;
  education: string;
  language: Language;
}

export interface Scheme {
  id: string;
  name_en: string;
  name_te: string;
  category: string;
  state: string;
  eligibility: {
    occupations: string[];
    states: string[];
    income_max: number | null;
    age_min: number;
    age_max: number;
    special_categories: string[];
    education_levels: string[];
  };
  benefit_en: string;
  benefit_te: string;
  estimated_annual_value: number;
  documents_en: string[];
  documents_te: string[];
  apply_via_en: string;
  apply_via_te: string;
  why_qualify_en: string;
  why_qualify_te: string;
}

export interface MatchedScheme {
  id: string;
  name: string;
  name_en: string;
  name_te: string;
  category: string;
  state: string;
  summary: string;
  benefit: string;
  estimated_annual_value: number;
  documents: string[];
  apply_via: string;
  why_qualify: string;
  match_score: number;
  is_ai_enriched?: boolean;
}

export interface MatchResult {
  schemes: MatchedScheme[];
  totalEstimatedValue: number;
  formattedTotalValue: string;
  matchedCount: number;
  userProfile: UserProfile;
}

const INCOME_MAP: Record<string, number> = {
  '<10k': 10000,
  '10k-25k': 25000,
  '25k-50k': 50000,
  '>50k': 100000,
};

export function matchSchemes(profile: UserProfile): MatchedScheme[] {
  const allSchemes = schemesData as Scheme[];
  const userIncomeMax = INCOME_MAP[profile.incomeBracket] || 25000;
  const numericAge = Number(profile.age);
  const userAge = Number.isFinite(numericAge) ? numericAge : 30;
  const isTelugu = profile.language === 'te';

  const matches: { scheme: Scheme; score: number }[] = [];

  for (const scheme of allSchemes) {
    const el = scheme.eligibility;

    // 1. State Check
    const stateMatch =
      el.states.includes('All') ||
      el.states.includes(profile.state);
    if (!stateMatch) continue;

    // 2. Occupation Check
    const occMatch =
      el.occupations.includes('any') ||
      el.occupations.includes(profile.occupation);
    if (!occMatch) continue;

    // 3. Income Check
    if (el.income_max !== null && userIncomeMax > el.income_max) {
      continue;
    }

    // 4. Age Check
    if (userAge < el.age_min || userAge > el.age_max) {
      continue;
    }

    // 5. Special Category Check
    let specialCatScore = 0;
    if (el.special_categories && el.special_categories.length > 0) {
      const isSeniorAge = userAge >= 57;
      const isEligibleSenior = isSeniorAge && el.special_categories.includes('senior_citizen');
      const matchesSpecialCat =
        el.special_categories.includes(profile.specialCategory) ||
        isEligibleSenior;

      const allowsGeneral = el.special_categories.includes('none');

      if (!allowsGeneral && !matchesSpecialCat) {
        continue;
      }

      if (profile.specialCategory !== 'none' && el.special_categories.includes(profile.specialCategory)) {
        specialCatScore += 30;
      } else if (isEligibleSenior) {
        specialCatScore += 30;
      }
    }

    // 6. Education Check
    if (el.education_levels && !el.education_levels.includes('any')) {
      const eduMatch = el.education_levels.includes(profile.education);
      if (!eduMatch) continue;
    }

    // Calculate relevance score
    let score = 50 + specialCatScore;
    if (el.occupations.includes(profile.occupation)) score += 25;
    if (scheme.state === profile.state) score += 15;
    if (userIncomeMax <= 10000) score += 10;

    matches.push({ scheme, score });
  }

  // Sort by score descending
  matches.sort((a, b) => b.score - a.score);

  // Return mapped schemes
  return matches.map(({ scheme, score }) => ({
    id: scheme.id,
    name: isTelugu ? scheme.name_te : scheme.name_en,
    name_en: scheme.name_en,
    name_te: scheme.name_te,
    category: scheme.category,
    state: scheme.state,
    summary: isTelugu ? scheme.benefit_te : scheme.benefit_en,
    benefit: isTelugu ? scheme.benefit_te : scheme.benefit_en,
    estimated_annual_value: scheme.estimated_annual_value,
    documents: isTelugu ? scheme.documents_te : scheme.documents_en,
    apply_via: isTelugu ? scheme.apply_via_te : scheme.apply_via_en,
    why_qualify: isTelugu ? scheme.why_qualify_te : scheme.why_qualify_en,
    match_score: score,
    is_ai_enriched: false,
  }));
}

export function calculateTotalImpact(schemes: MatchedScheme[]): { total: number; formatted: string } {
  const total = schemes.reduce((acc, s) => acc + (s.estimated_annual_value || 0), 0);
  return {
    total,
    formatted: new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(total),
  };
}
