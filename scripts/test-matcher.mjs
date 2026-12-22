import fs from 'fs';
import assert from 'node:assert/strict';
import path from 'path';

const schemes = JSON.parse(
  fs.readFileSync(new URL('../data/schemes.json', import.meta.url), 'utf-8')
);

const INCOME_MAP = {
  '<10k': 10000,
  '10k-25k': 25000,
  '25k-50k': 50000,
  '>50k': 100000,
};

function matchSchemes(profile) {
  const userIncomeMax = INCOME_MAP[profile.incomeBracket] || 25000;
  const numericAge = Number(profile.age);
  const userAge = Number.isFinite(numericAge) ? numericAge : 30;
  const isTelugu = profile.language === 'te';

  const matches = [];

  for (const scheme of schemes) {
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

    let score = 50 + specialCatScore;
    if (el.occupations.includes(profile.occupation)) score += 25;
    if (scheme.state === profile.state) score += 15;
    if (userIncomeMax <= 10000) score += 10;

    matches.push({
      id: scheme.id,
      name: isTelugu ? scheme.name_te : scheme.name_en,
      benefit: isTelugu ? scheme.benefit_te : scheme.benefit_en,
      estimated_annual_value: scheme.estimated_annual_value,
      why_qualify: isTelugu ? scheme.why_qualify_te : scheme.why_qualify_en,
      score,
    });
  }

  matches.sort((a, b) => b.score - a.score);
  return matches;
}

// Test Case 1: Telangana Farmer, Age 45, <10k income
const profile1 = {
  districtId: 'ts-karimnagar',
  state: 'Telangana',
  occupation: 'farmer',
  incomeBracket: '<10k',
  age: 45,
  specialCategory: 'none',
  education: 'school',
  language: 'en',
};

// Test Case 2: Andhra Pradesh Senior Widow, Age 62, <10k income
const profile2 = {
  districtId: 'ap-guntur',
  state: 'Andhra Pradesh',
  occupation: 'homemaker',
  incomeBracket: '<10k',
  age: 62,
  specialCategory: 'widow',
  education: 'none',
  language: 'te',
};

// Test Case 3: Young Student in Telangana, Age 16, 10k-25k income
const profile3 = {
  districtId: 'ts-hyderabad',
  state: 'Telangana',
  occupation: 'student',
  incomeBracket: '10k-25k',
  age: 16,
  specialCategory: 'none',
  education: 'school',
  language: 'en',
};

console.log('=== TEST 1: Telangana Farmer (Age 45, <10k) ===');
const res1 = matchSchemes(profile1);
console.log(`Matched ${res1.length} schemes:`);
res1.forEach((s) => console.log(` - ${s.name} (Value: ₹${s.estimated_annual_value})`));
const total1 = res1.reduce((sum, s) => sum + s.estimated_annual_value, 0);
console.log(`Total Estimated Impact: ₹${total1.toLocaleString('en-IN')}\n`);

console.log('=== TEST 2: AP Senior Widow (Age 62, <10k, Telugu) ===');
const res2 = matchSchemes(profile2);
console.log(`Matched ${res2.length} schemes:`);
res2.forEach((s) => console.log(` - ${s.name} (Value: ₹${s.estimated_annual_value})`));
const total2 = res2.reduce((sum, s) => sum + s.estimated_annual_value, 0);
console.log(`Total Estimated Impact: ₹${total2.toLocaleString('en-IN')}\n`);

console.log('=== TEST 3: Young Student (Age 16, 10k-25k) ===');
const res3 = matchSchemes(profile3);
console.log(`Matched ${res3.length} schemes:`);
res3.forEach((s) => console.log(` - ${s.name} (Value: ₹${s.estimated_annual_value})`));
const total3 = res3.reduce((sum, s) => sum + s.estimated_annual_value, 0);
console.log(`Total Estimated Impact: ₹${total3.toLocaleString('en-IN')}\n`);

assert.ok(res1.some((scheme) => scheme.id === 'rythu-bandhu'));
assert.ok(res1.some((scheme) => scheme.id === 'pm-kisan'));
assert.ok(res1.every((scheme) => Number.isFinite(scheme.estimated_annual_value)));
assert.ok(!res1.some((scheme) => scheme.id === 'ysr-cheyutha'));
assert.ok(res2.some((scheme) => scheme.id === 'sukanya-samriddhi'));
assert.ok(res2.some((scheme) => /[\u0C00-\u0C7F]/u.test(scheme.name)));
assert.ok(res3.some((scheme) => scheme.id === 'nmms-scholarship'));
assert.ok(!matchSchemes({ ...profile3, age: 0 }).some((scheme) => scheme.id === 'nmms-scholarship'));
console.log('Matcher assertions passed.');
