import Groq from 'groq-sdk';
import { UserProfile, MatchedScheme } from './matcher';

// Initialize Groq client safely (handles missing API keys gracefully)
const apiKey = process.env.GROQ_API_KEY || '';

export const groq = apiKey ? new Groq({ apiKey }) : null;

export const PRIMARY_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
export const FALLBACK_MODEL = process.env.GROQ_FALLBACK_MODEL || 'openai/gpt-oss-20b';

export interface AIEnrichedScheme {
  id: string;
  name: string;
  summary: string;
  benefit: string;
  why_qualify: string;
  documents: string[];
  apply_via: string;
}

export interface AIResponsePayload {
  schemes: AIEnrichedScheme[];
}

export async function enrichSchemesWithGroq(
  profile: UserProfile,
  filteredSchemes: MatchedScheme[]
): Promise<MatchedScheme[] | null> {
  if (!groq || !apiKey || filteredSchemes.length === 0) {
    return null;
  }

  const isTelugu = profile.language === 'te';
  const targetLanguage = isTelugu ? 'Telugu (తెలుగు)' : 'English';

  const systemPrompt = `You are "Prajala Hakku" (ప్రజల హక్కు), an empathetic, high-precision AI navigator for government welfare entitlements in Telangana and Andhra Pradesh, India.

CRITICAL INSTRUCTIONS:
1. Dignity-First Framing: Frame every welfare scheme as a hard-earned citizen right and constitutional entitlement, NEVER as charity, pity, or hand-outs.
2. Tone: Warm, clear, empowering, highly accessible for citizens with low digital literacy.
3. Language: All output text (names, summaries, benefits, why_qualify, documents, apply_via) MUST be in ${targetLanguage}. Use natural, respectful, and standard colloquial ${targetLanguage}.
4. "why_qualify": Explain in one sentence how the entered details may align with the listed criteria. Never assert confirmed eligibility or an absolute right; only official authorities can confirm current eligibility.
5. Strict JSON Response: Output ONLY valid JSON matching this schema:
{
  "schemes": [
    {
      "id": "<matching scheme id>",
      "name": "<scheme name in ${targetLanguage}>",
      "summary": "<1-line simple summary in ${targetLanguage}>",
      "benefit": "<clear estimated benefit in ${targetLanguage}>",
      "why_qualify": "<1 empowering sentence on why they qualify in ${targetLanguage}>",
      "documents": ["<doc 1 in ${targetLanguage}>", "<doc 2 in ${targetLanguage}>"],
      "apply_via": "<how & where to apply in ${targetLanguage}>"
    }
  ]
}`;

  const userPrompt = `Citizen Profile:
- State: ${profile.state}
- District: ${profile.districtId}
- Occupation: ${profile.occupation}
- Monthly Income Bracket: ${profile.incomeBracket}
- Age: ${profile.age}
- Special Category: ${profile.specialCategory}
- Education: ${profile.education}
- Preferred Output Language: ${targetLanguage}

Matched Schemes to Enrich:
${JSON.stringify(
  filteredSchemes.map((s) => ({
    id: s.id,
    name_en: s.name_en,
    name_te: s.name_te,
    benefit: isTelugu ? s.benefit : s.benefit,
    documents: s.documents,
    apply_via: s.apply_via,
  })),
  null,
  2
)}

Please enrich and return the JSON array of all ${filteredSchemes.length} schemes with dignity-first explanations in ${targetLanguage}.`;

  // Attempt with primary model, fallback to secondary model on failure
  const modelsToTry = [PRIMARY_MODEL, FALLBACK_MODEL, 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];

  for (const model of modelsToTry) {
    try {
      const response = await groq.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2,
        max_tokens: 2048,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) continue;

      const parsed = JSON.parse(content) as AIResponsePayload;
      if (!parsed.schemes || !Array.isArray(parsed.schemes)) continue;

      // Merge enriched fields with original scheme data (retaining IDs, categories, scores, and values)
      return filteredSchemes.map((original) => {
        const enriched = parsed.schemes.find((e) => e.id === original.id);
        if (!enriched) return original;

        return {
          ...original,
          name: enriched.name || original.name,
          summary: enriched.summary || original.summary,
          benefit: enriched.benefit || original.benefit,
          why_qualify: enriched.why_qualify || original.why_qualify,
          documents: Array.isArray(enriched.documents) && enriched.documents.length > 0
            ? enriched.documents
            : original.documents,
          apply_via: enriched.apply_via || original.apply_via,
          is_ai_enriched: true,
        };
      });
    } catch {
      console.warn(`Groq enrichment attempt with model ${model} failed.`);
      // Proceed to next fallback model
    }
  }

  // If all models fail, return null so API route seamlessly uses deterministic matches
  return null;
}
