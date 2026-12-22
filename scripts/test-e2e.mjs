import assert from 'node:assert/strict';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

async function runE2ETests() {
  console.log(`Running Prajala Hakku HTTP tests against ${BASE_URL}...\n`);

  // Test 1: GET / (Landing Page)
  try {
    const res = await fetch(`${BASE_URL}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('Prajala Hakku') && html.includes('ప్రజల హక్కు'));
    console.log(`PASS GET /: HTTP ${res.status}`);
  } catch (err) {
    console.error('   ✗ Failed GET /:', err.message);
    process.exitCode = 1;
  }

  // Test 2: GET /form (Conversational Wizard)
  try {
    const res = await fetch(`${BASE_URL}/form`);
    const html = await res.text();
    assert.equal(res.status, 200);
    assert.ok(html.includes('Prajala Hakku'));
    console.log(`PASS GET /form: HTTP ${res.status}`);
  } catch (err) {
    console.error('   ✗ Failed GET /form:', err.message);
    process.exitCode = 1;
  }

  // Test 3: GET /results (Results Page)
  try {
    const res = await fetch(`${BASE_URL}/results`);
    const html = await res.text();
    assert.equal(res.status, 200);
    assert.ok(html.includes('Prajala Hakku'));
    console.log(`PASS GET /results: HTTP ${res.status}`);
  } catch (err) {
    console.error('   ✗ Failed GET /results:', err.message);
    process.exitCode = 1;
  }

  // Test 4: POST /api/match (Test Profile 1: Telangana Farmer, 45 yrs, <10k)
  try {
    const payload1 = {
      districtId: 'ts-karimnagar',
      state: 'Telangana',
      occupation: 'farmer',
      incomeBracket: '<10k',
      age: 45,
      specialCategory: 'none',
      education: 'school',
      language: 'en',
    };

    const res = await fetch(`${BASE_URL}/api/match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload1),
    });

    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.success, true);
    assert.ok(Array.isArray(data.schemes));
    assert.equal(data.matchedCount, data.schemes.length);
    assert.ok(data.schemes.some((scheme) => scheme.id === 'rythu-bandhu'));
    if (!process.env.GROQ_API_KEY) assert.equal(data.isAiEnriched, false);
    console.log(`PASS POST /api/match (Telangana Farmer): ${data.matchedCount} schemes`);
  } catch (err) {
    console.error('   ✗ Failed POST /api/match Test 1:', err.message);
    process.exitCode = 1;
  }

  // Test 5: POST /api/match (Test Profile 2: AP Senior Widow in Telugu, 62 yrs)
  try {
    const payload2 = {
      districtId: 'ap-guntur',
      state: 'Andhra Pradesh',
      occupation: 'homemaker',
      incomeBracket: '<10k',
      age: 62,
      specialCategory: 'widow',
      education: 'none',
      language: 'te',
    };

    const res = await fetch(`${BASE_URL}/api/match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload2),
    });

    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.success, true);
    assert.ok(Array.isArray(data.schemes));
    assert.ok(data.schemes.some((scheme) => /[\u0C00-\u0C7F]/u.test(scheme.name)));
    console.log(`PASS POST /api/match (AP Senior Widow - Telugu): ${data.matchedCount} schemes`);
  } catch (err) {
    console.error('   ✗ Failed POST /api/match Test 2:', err.message);
    process.exitCode = 1;
  }

  try {
    const invalidProfile = await fetch(`${BASE_URL}/api/match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        districtId: 'ts-karimnagar',
        state: 'Andhra Pradesh',
        occupation: 'farmer',
        incomeBracket: '<10k',
        age: 45,
        specialCategory: 'none',
        education: 'school',
        language: 'en',
      }),
    });
    const data = await invalidProfile.json();
    assert.equal(invalidProfile.status, 400);
    assert.equal(data.success, false);
    assert.ok(!('details' in data));
    console.log('PASS POST /api/match rejects an invalid profile');
  } catch (err) {
    console.error('   ✗ Failed invalid-profile test:', err.message);
    process.exitCode = 1;
  }

  try {
    const malformedJson = await fetch(`${BASE_URL}/api/match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{',
    });
    const data = await malformedJson.json();
    assert.equal(malformedJson.status, 400);
    assert.equal(data.error, 'Invalid JSON request body');
    console.log('PASS POST /api/match rejects malformed JSON');
  } catch (err) {
    console.error('   ✗ Failed malformed-JSON test:', err.message);
    process.exitCode = 1;
  }

  if (process.exitCode !== 1) console.log('\nAll end-to-end tests passed.\n');
}

runE2ETests();
