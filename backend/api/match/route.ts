import { NextRequest, NextResponse } from 'next/server';
import { UserProfile, matchSchemes, calculateTotalImpact } from '../../../services/matcher.service';
import { enrichSchemesWithGroq } from '../../../services/groq.service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const profile: UserProfile = {
      districtId: body.districtId || 'ts-hyderabad',
      state: body.state || 'Telangana',
      occupation: body.occupation || 'farmer',
      incomeBracket: body.incomeBracket || '<10k',
      age: Number(body.age) || 35,
      specialCategory: body.specialCategory || 'none',
      education: body.education || 'none',
      language: (body.language === 'te' ? 'te' : 'en'),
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
    } catch (llmErr) {
      console.warn('Groq LLM enrichment bypassed due to network/key error:', llmErr);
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
  } catch (err: any) {
    console.error('Error in /api/match:', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process welfare matching request',
        details: err?.message || String(err),
      },
      { status: 500 }
    );
  }
}
