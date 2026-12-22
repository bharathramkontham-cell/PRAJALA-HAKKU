import { NextRequest, NextResponse } from 'next/server';
import { matchSchemes, calculateTotalImpact } from '@/lib/matcher';
import type { UserProfile } from '@/lib/matcher';
import { enrichSchemesWithGroq } from '@/lib/groq';
import { DISTRICTS } from '@/lib/districts';

const OCCUPATIONS = new Set([
  'farmer',
  'daily_wage',
  'student',
  'unemployed',
  'small_business',
  'gov_employee',
  'homemaker',
  'other',
]);
const INCOME_BRACKETS = ['<10k', '10k-25k', '25k-50k', '>50k'] as const;
const SPECIAL_CATEGORIES = new Set([
  'none',
  'widow',
  'senior_citizen',
  'disabled',
  'sc_st',
  'minority',
  'single_woman',
]);
const EDUCATION_LEVELS = new Set(['none', 'school', 'intermediate', 'degree']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isIncomeBracket(value: unknown): value is UserProfile['incomeBracket'] {
  return typeof value === 'string' && INCOME_BRACKETS.some((bracket) => bracket === value);
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON request body' },
      { status: 400 }
    );
  }

  if (!isRecord(body)) {
    return NextResponse.json({ success: false, error: 'Invalid profile' }, { status: 400 });
  }

  const district = DISTRICTS.find((item) => item.id === body.districtId);
  const age = body.age;
  if (
    !district ||
    district.state !== body.state ||
    typeof body.occupation !== 'string' ||
    !OCCUPATIONS.has(body.occupation) ||
    !isIncomeBracket(body.incomeBracket) ||
    typeof age !== 'number' ||
    !Number.isInteger(age) ||
    age < 0 ||
    age > 120 ||
    typeof body.specialCategory !== 'string' ||
    !SPECIAL_CATEGORIES.has(body.specialCategory) ||
    typeof body.education !== 'string' ||
    !EDUCATION_LEVELS.has(body.education) ||
    (body.language !== 'en' && body.language !== 'te')
  ) {
    return NextResponse.json({ success: false, error: 'Invalid profile' }, { status: 400 });
  }

  try {
    const profile: UserProfile = {
      districtId: district.id,
      state: district.state,
      occupation: body.occupation,
      incomeBracket: body.incomeBracket,
      age,
      specialCategory: body.specialCategory,
      education: body.education,
      language: body.language,
    };

    // 1. Deterministic rule-based matching
    const baseMatches = matchSchemes(profile);

    if (baseMatches.length === 0) {
      return NextResponse.json({
        success: true,
        schemes: [],
        totalEstimatedValue: 0,
        formattedTotalValue: '₹0',
        matchedCount: 0,
        isAiEnriched: false,
        userProfile: profile,
      });
    }

    // 2. Groq AI Enrichment (Dignity-first framing & warm plain language translation)
    let finalSchemes = baseMatches;
    let isAiEnriched = false;

    try {
      const enriched = await enrichSchemesWithGroq(profile, baseMatches);
      if (enriched && enriched.length > 0) {
        finalSchemes = enriched;
        isAiEnriched = true;
      }
    } catch {
      console.warn('Groq LLM enrichment failed; using deterministic matches.');
      // Graceful fallback to deterministic base matches
    }

    // 3. Calculate measurable financial impact
    const { total, formatted } = calculateTotalImpact(finalSchemes);

    return NextResponse.json({
      success: true,
      schemes: finalSchemes,
      totalEstimatedValue: total,
      formattedTotalValue: formatted,
      matchedCount: finalSchemes.length,
      isAiEnriched,
      userProfile: profile,
    });
  } catch {
    console.error('Error processing welfare matching request');
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process welfare matching request',
      },
      { status: 500 }
    );
  }
}
