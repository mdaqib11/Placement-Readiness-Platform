# Edge Case Verification Guide

## ✅ Test 1: Short JD Validation

**Steps:**
1. Go to Dashboard → Analyze JD
2. Enter only 50 characters in JD field
3. Try to submit

**Expected:**
- ⚠️ Warning appears: "This JD is too short to analyze deeply. Paste full JD for better output."
- Submit button disabled
- Character count shows: "50 characters"

**Steps:**
4. Add more text to reach 150 characters
5. Warning still shows
6. Add more to reach 200+ characters

**Expected:**
- Warning disappears
- Submit button enabled
- Can submit successfully

---

## ✅ Test 2: Empty Skills Detection

**Steps:**
1. Create analysis with JD containing NO technical keywords
2. Use generic text like: "We are hiring. Good communication needed. Team player. Fast learner."

**Expected:**
- Analysis completes successfully
- Skills extracted shows:
  * General: Communication, Problem Solving, Basic Coding, Projects
- Plan/checklist/questions adapted for general skills
- No errors or crashes

---

## ✅ Test 3: Score Stability

**Steps:**
1. Create new analysis
2. Note the initial score (e.g., 75)
3. Mark 3 skills as "I know this" (+6 points)
4. Score should be 81
5. Go to History
6. Create another analysis
7. Go back to first analysis from History

**Expected:**
- First analysis still shows score 81
- Second analysis has its own independent score
- baseScore never changes
- Only finalScore updates with skill toggles

---

## ✅ Test 4: Corrupted Entry Handling

**Steps:**
1. Open browser DevTools → Application → Local Storage
2. Find `placement_analysis_history`
3. Manually corrupt one entry:
   ```json
   [
     {"id": "123", "jdText": null},  // Corrupted
     {"id": "456", "jdText": "valid text", ...}  // Valid
   ]
   ```
4. Refresh the page
5. Go to History

**Expected:**
- Corrupted entry skipped silently
- Valid entries still display
- Console shows: "Skipping corrupted entry"
- No app crash

---

## ✅ Test 5: Missing Optional Fields

**Steps:**
1. Create analysis WITHOUT company name
2. Create analysis WITHOUT role
3. Create analysis with ONLY JD text

**Expected:**
- All analyses save successfully
- Company Intel section hidden (no company)
- Round Mapping hidden (no company)
- Other sections work normally
- Schema has empty strings for missing fields:
  ```json
  {
    "company": "",
    "role": "",
    "jdText": "actual text"
  }
  ```

---

## ✅ Test 6: updatedAt Tracking

**Steps:**
1. Create analysis
2. Note createdAt timestamp
3. Toggle a skill
4. Check localStorage

**Expected:**
- createdAt never changes
- updatedAt updates to current time
- updatedAt > createdAt

---

## ✅ Test 7: Schema Consistency

**Steps:**
1. Create 3 different analyses:
   - One with company name
   - One without company
   - One with minimal JD
2. Check localStorage data

**Expected:**
Every entry has ALL these fields (even if empty/null):
```json
{
  "id": "string",
  "createdAt": "ISO string",
  "company": "string or empty",
  "role": "string or empty",
  "jdText": "string",
  "extractedSkills": {},
  "checklist": {},
  "plan": {},
  "questions": [],
  "readinessScore": number,
  "baseScore": number,
  "finalScore": number,
  "skillConfidenceMap": {},
  "companyIntel": null or object,
  "updatedAt": "ISO string"
}
```

---

## ✅ Test 8: Minimum Character Enforcement

**Steps:**
1. Try to paste 199 characters
2. Try to submit

**Expected:**
- Warning shows
- Button disabled
- HTML5 validation prevents submit

**Steps:**
3. Add 1 more character (now 200)
4. Submit

**Expected:**
- Warning disappears
- Submits successfully

---

## ✅ Test 9: Score Bounds

**Steps:**
1. Create analysis with many skills (20+)
2. Mark ALL as "Need practice"
3. Check score

**Expected:**
- Score never goes below 0

**Steps:**
4. Mark ALL as "I know this"
5. Check score

**Expected:**
- Score never exceeds 100
- Capped at 100 even with +40 adjustment

---

## ✅ Test 10: History Persistence After Corruption

**Steps:**
1. Create 5 analyses
2. Manually corrupt entry #3 in localStorage
3. Refresh page
4. Go to History

**Expected:**
- Shows 4 entries (corrupted one skipped)
- Can still create new analyses
- Can still view/edit other entries
- No data loss for valid entries

---

## 📊 Schema Validation Checklist

For each saved entry, verify:
- [ ] id is string
- [ ] createdAt is ISO string
- [ ] company is string (can be empty)
- [ ] role is string (can be empty)
- [ ] jdText is string (never empty)
- [ ] extractedSkills is object
- [ ] checklist is object
- [ ] plan is object
- [ ] questions is array
- [ ] readinessScore is number
- [ ] baseScore is number
- [ ] finalScore is number
- [ ] skillConfidenceMap is object
- [ ] companyIntel is null or object
- [ ] updatedAt is ISO string

---

## 🎯 Quick Verification Commands

Open browser console and run:

```javascript
// Check schema consistency
const history = JSON.parse(localStorage.getItem('placement_analysis_history'));
console.log('Total entries:', history.length);
history.forEach((entry, i) => {
  console.log(`Entry ${i}:`, {
    hasId: !!entry.id,
    hasJD: !!entry.jdText,
    jdLength: entry.jdText?.length,
    baseScore: entry.baseScore,
    finalScore: entry.finalScore,
    hasUpdatedAt: !!entry.updatedAt
  });
});

// Test corruption handling
const corrupted = [...history, {id: 'bad', jdText: null}];
localStorage.setItem('placement_analysis_history', JSON.stringify(corrupted));
// Refresh page - should skip corrupted entry
```

---

## ✅ Expected Behavior Summary

**Validation:**
- JD must be ≥200 characters
- Warning shows for <200 characters
- Submit disabled until valid

**Schema:**
- All entries have consistent structure
- Missing fields default to empty string/0/null
- No undefined values

**Scores:**
- baseScore: computed once, never changes
- finalScore: updates with skill toggles
- Bounded 0-100
- updatedAt tracks changes

**Robustness:**
- Corrupted entries skipped
- No crashes on bad data
- Valid entries always accessible
- Empty skills → default to General category
