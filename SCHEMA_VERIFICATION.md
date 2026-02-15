# Schema Verification Guide

## Complete Schema Structure

Every saved history entry MUST contain ALL these fields:

```javascript
{
  // Identity & Timestamps
  id: string,                    // Unique identifier
  createdAt: string,             // ISO timestamp (never changes)
  updatedAt: string,             // ISO timestamp (updates on changes)
  
  // Input Data
  company: string,               // Can be empty ""
  role: string,                  // Can be empty ""
  jdText: string,                // Never empty (validated)
  
  // Analysis Results
  extractedSkills: object,       // { category: [skills] }
  roundMapping: array,           // [{ round, description, why, duration }]
  checklist: object,             // { roundTitle: [items] }
  plan7Days: object,             // { dayTitle: [tasks] }
  questions: array,              // [question strings]
  
  // Scoring
  baseScore: number,             // Initial score (never changes)
  finalScore: number,            // Current score (updates with toggles)
  readinessScore: number,        // Alias for baseScore (backward compat)
  
  // User State
  skillConfidenceMap: object,    // { skill: "know" | "practice" }
  
  // Company Intelligence
  companyIntel: object | null    // { companySize, industry, hiringFocus, roundMapping }
}
```

---

## Verification Steps

### Step 1: Create New Analysis

1. Go to Dashboard → Analyze JD
2. Enter:
   - Company: "Amazon"
   - Role: "SDE"
   - JD: (paste 300+ character JD with React, Node.js, SQL)
3. Submit

### Step 2: Inspect localStorage

Open browser console and run:

```javascript
// Get all entries
const history = JSON.parse(localStorage.getItem('placement_analysis_history'));
const latest = history[0];

// Verify ALL fields exist
const requiredFields = [
  'id',
  'createdAt',
  'updatedAt',
  'company',
  'role',
  'jdText',
  'extractedSkills',
  'roundMapping',
  'checklist',
  'plan7Days',
  'questions',
  'baseScore',
  'finalScore',
  'readinessScore',
  'skillConfidenceMap',
  'companyIntel'
];

console.log('Schema Verification:');
requiredFields.forEach(field => {
  const exists = field in latest;
  const type = typeof latest[field];
  const value = latest[field];
  console.log(`${exists ? '✓' : '✗'} ${field}: ${type}`, 
    Array.isArray(value) ? `[${value.length} items]` : 
    type === 'object' && value !== null ? `{${Object.keys(value).length} keys}` : 
    value);
});
```

**Expected Output:**
```
✓ id: string "1234567890"
✓ createdAt: string "2026-02-15T..."
✓ updatedAt: string "2026-02-15T..."
✓ company: string "Amazon"
✓ role: string "SDE"
✓ jdText: string (300+ chars)
✓ extractedSkills: object {5 keys}
✓ roundMapping: object [4 items]
✓ checklist: object {4 keys}
✓ plan7Days: object {5 keys}
✓ questions: object [10 items]
✓ baseScore: number 85
✓ finalScore: number 85
✓ readinessScore: number 85
✓ skillConfidenceMap: object {0 keys}
✓ companyIntel: object {4 keys}
```

### Step 3: Verify Field Types

```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];

// Type checks
console.assert(typeof latest.id === 'string', 'id must be string');
console.assert(typeof latest.createdAt === 'string', 'createdAt must be string');
console.assert(typeof latest.updatedAt === 'string', 'updatedAt must be string');
console.assert(typeof latest.company === 'string', 'company must be string');
console.assert(typeof latest.role === 'string', 'role must be string');
console.assert(typeof latest.jdText === 'string', 'jdText must be string');
console.assert(typeof latest.extractedSkills === 'object', 'extractedSkills must be object');
console.assert(Array.isArray(latest.roundMapping), 'roundMapping must be array');
console.assert(typeof latest.checklist === 'object', 'checklist must be object');
console.assert(typeof latest.plan7Days === 'object', 'plan7Days must be object');
console.assert(Array.isArray(latest.questions), 'questions must be array');
console.assert(typeof latest.baseScore === 'number', 'baseScore must be number');
console.assert(typeof latest.finalScore === 'number', 'finalScore must be number');
console.assert(typeof latest.readinessScore === 'number', 'readinessScore must be number');
console.assert(typeof latest.skillConfidenceMap === 'object', 'skillConfidenceMap must be object');

console.log('✓ All type checks passed!');
```

### Step 4: Verify Score Stability

```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];

console.log('Score Verification:');
console.log('baseScore:', latest.baseScore, '(should never change)');
console.log('finalScore:', latest.finalScore, '(updates with skill toggles)');
console.log('readinessScore:', latest.readinessScore, '(alias for baseScore)');

// They should start equal
console.assert(latest.baseScore === latest.readinessScore, 'baseScore should equal readinessScore initially');
```

### Step 5: Verify Timestamps

```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];

const created = new Date(latest.createdAt);
const updated = new Date(latest.updatedAt);

console.log('Timestamp Verification:');
console.log('createdAt:', latest.createdAt);
console.log('updatedAt:', latest.updatedAt);
console.log('updatedAt >= createdAt:', updated >= created);

console.assert(updated >= created, 'updatedAt must be >= createdAt');
```

### Step 6: Verify Empty Fields Handling

Create analysis WITHOUT company name:

```javascript
// After creating analysis without company
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];

console.log('Empty Field Verification:');
console.log('company:', latest.company, '(should be empty string "")');
console.log('role:', latest.role, '(should be empty string "")');
console.log('roundMapping:', latest.roundMapping, '(should be empty array [])');
console.log('companyIntel:', latest.companyIntel, '(should be null)');

console.assert(latest.company === '', 'Empty company should be ""');
console.assert(latest.role === '', 'Empty role should be ""');
console.assert(Array.isArray(latest.roundMapping), 'roundMapping should be array');
```

---

## Automated Verification Function

Copy and paste this into browser console:

```javascript
function verifySchema() {
  const history = JSON.parse(localStorage.getItem('placement_analysis_history') || '[]');
  
  if (history.length === 0) {
    console.log('❌ No entries found. Create an analysis first.');
    return;
  }
  
  const requiredFields = {
    id: 'string',
    createdAt: 'string',
    updatedAt: 'string',
    company: 'string',
    role: 'string',
    jdText: 'string',
    extractedSkills: 'object',
    roundMapping: 'array',
    checklist: 'object',
    plan7Days: 'object',
    questions: 'array',
    baseScore: 'number',
    finalScore: 'number',
    readinessScore: 'number',
    skillConfidenceMap: 'object',
    companyIntel: 'object-or-null'
  };
  
  console.log(`\n📊 Verifying ${history.length} entries...\n`);
  
  let allValid = true;
  
  history.forEach((entry, index) => {
    console.log(`Entry ${index + 1} (ID: ${entry.id}):`);
    
    Object.entries(requiredFields).forEach(([field, expectedType]) => {
      const exists = field in entry;
      const value = entry[field];
      let typeMatch = false;
      
      if (expectedType === 'array') {
        typeMatch = Array.isArray(value);
      } else if (expectedType === 'object-or-null') {
        typeMatch = value === null || (typeof value === 'object' && !Array.isArray(value));
      } else {
        typeMatch = typeof value === expectedType;
      }
      
      const status = exists && typeMatch ? '✓' : '✗';
      if (!exists || !typeMatch) allValid = false;
      
      console.log(`  ${status} ${field}: ${exists ? typeof value : 'MISSING'}`);
    });
    
    console.log('');
  });
  
  if (allValid) {
    console.log('✅ All entries have valid schema!');
  } else {
    console.log('❌ Some entries have schema issues!');
  }
}

// Run verification
verifySchema();
```

---

## Expected Results

After running `verifySchema()`:

```
📊 Verifying 3 entries...

Entry 1 (ID: 1739635200000):
  ✓ id: string
  ✓ createdAt: string
  ✓ updatedAt: string
  ✓ company: string
  ✓ role: string
  ✓ jdText: string
  ✓ extractedSkills: object
  ✓ roundMapping: object
  ✓ checklist: object
  ✓ plan7Days: object
  ✓ questions: object
  ✓ baseScore: number
  ✓ finalScore: number
  ✓ readinessScore: number
  ✓ skillConfidenceMap: object
  ✓ companyIntel: object

Entry 2 (ID: 1739635100000):
  ✓ id: string
  ✓ createdAt: string
  ✓ updatedAt: string
  ✓ company: string
  ✓ role: string
  ✓ jdText: string
  ✓ extractedSkills: object
  ✓ roundMapping: object
  ✓ checklist: object
  ✓ plan7Days: object
  ✓ questions: object
  ✓ baseScore: number
  ✓ finalScore: number
  ✓ readinessScore: number
  ✓ skillConfidenceMap: object
  ✓ companyIntel: object

✅ All entries have valid schema!
```

---

## Common Issues & Fixes

### Issue: Missing `plan7Days`
**Symptom:** Entry has `plan` but not `plan7Days`
**Fix:** Already handled with backward compatibility in Results.jsx

### Issue: Missing `roundMapping`
**Symptom:** Entry has no `roundMapping` field
**Fix:** Now defaults to empty array `[]`

### Issue: `companyIntel` is undefined
**Symptom:** Field doesn't exist
**Fix:** Now defaults to `null`

### Issue: Scores are strings
**Symptom:** `baseScore: "85"` instead of `baseScore: 85`
**Fix:** Storage now ensures `|| 0` for all score fields

---

## ✅ Confirmation Checklist

- [ ] All 16 required fields present in every entry
- [ ] Correct types for all fields
- [ ] Empty strings for missing company/role (not null/undefined)
- [ ] Empty arrays for missing roundMapping/questions
- [ ] baseScore never changes after creation
- [ ] finalScore updates with skill toggles
- [ ] updatedAt updates on changes
- [ ] createdAt never changes
- [ ] Corrupted entries skipped gracefully
- [ ] No undefined values in schema
