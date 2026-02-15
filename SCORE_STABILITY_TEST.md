# Score Stability Verification Test

## ✅ Verify baseScore vs finalScore Behavior

### Test Scenario:

**Goal:** Confirm that `baseScore` is computed only once during analysis, while `finalScore` updates only when skills are toggled.

---

## Step-by-Step Test

### Step 1: Create Analysis
1. Go to Dashboard → Analyze JD
2. Enter:
   - Company: "Google"
   - Role: "Software Engineer"
   - JD: (paste 300+ char JD with multiple skills)
3. Click "Analyze & Generate Plan"

### Step 2: Check Initial Scores
Open browser console and run:
```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];
console.log('Initial Scores:');
console.log('baseScore:', latest.baseScore);
console.log('finalScore:', latest.finalScore);
console.log('readinessScore:', latest.readinessScore);
```

**Expected:**
```
Initial Scores:
baseScore: 85
finalScore: 85
readinessScore: 85
```
All three should be equal initially.

### Step 3: Toggle Skills
1. On Results page, click on 3 skills to mark as "I know this" (green)
2. Watch the live score increase by +6 (3 skills × +2 each)

### Step 4: Verify Scores After Toggle
```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];
console.log('After Toggling 3 Skills:');
console.log('baseScore:', latest.baseScore, '(should NOT change)');
console.log('finalScore:', latest.finalScore, '(should be baseScore + 6)');
console.log('readinessScore:', latest.readinessScore, '(should NOT change)');
```

**Expected:**
```
After Toggling 3 Skills:
baseScore: 85 (should NOT change)
finalScore: 91 (should be baseScore + 6)
readinessScore: 85 (should NOT change)
```

### Step 5: Toggle More Skills
1. Mark 2 more skills as "I know this"
2. Now you have 5 skills marked as "know"

### Step 6: Verify Cumulative Changes
```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];
console.log('After Toggling 5 Skills Total:');
console.log('baseScore:', latest.baseScore, '(still unchanged)');
console.log('finalScore:', latest.finalScore, '(should be baseScore + 10)');
console.log('Difference:', latest.finalScore - latest.baseScore, '(should be +10)');
```

**Expected:**
```
After Toggling 5 Skills Total:
baseScore: 85 (still unchanged)
finalScore: 95 (should be baseScore + 10)
Difference: 10 (should be +10)
```

### Step 7: Toggle Back to "Need Practice"
1. Click on 2 skills to toggle back to "Need practice" (orange)
2. Now you have 3 "know" and 2 "practice"

### Step 8: Verify Negative Adjustment
```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[0];
const skillConf = latest.skillConfidenceMap;
const knowCount = Object.values(skillConf).filter(v => v === 'know').length;
const practiceCount = Object.values(skillConf).filter(v => v === 'practice').length;

console.log('Skill Confidence:');
console.log('Know:', knowCount);
console.log('Practice:', practiceCount);
console.log('Expected adjustment:', (knowCount * 2) - (practiceCount * 2));
console.log('Actual finalScore:', latest.finalScore);
console.log('Expected finalScore:', latest.baseScore + (knowCount * 2) - (practiceCount * 2));
```

**Expected:**
```
Skill Confidence:
Know: 3
Practice: 2
Expected adjustment: 2
Actual finalScore: 87
Expected finalScore: 87
```

### Step 9: Create Second Analysis
1. Go back to Analyze JD
2. Create a completely new analysis
3. Check its scores

```javascript
const history = JSON.parse(localStorage.getItem('placement_analysis_history'));
const first = history[1];  // First analysis
const second = history[0]; // Second analysis

console.log('First Analysis:');
console.log('  baseScore:', first.baseScore);
console.log('  finalScore:', first.finalScore);

console.log('Second Analysis:');
console.log('  baseScore:', second.baseScore);
console.log('  finalScore:', second.finalScore);
```

**Expected:**
- First analysis: baseScore unchanged, finalScore reflects toggles
- Second analysis: baseScore = finalScore (no toggles yet)
- Both analyses have independent scores

### Step 10: Refresh Browser
1. Refresh the page (F5)
2. Go to History
3. Click on the first analysis

```javascript
const latest = JSON.parse(localStorage.getItem('placement_analysis_history'))[1];
console.log('After Refresh:');
console.log('baseScore:', latest.baseScore, '(still unchanged)');
console.log('finalScore:', latest.finalScore, '(persisted)');
```

**Expected:**
- baseScore still unchanged
- finalScore persisted from before refresh
- All skill toggles retained

---

## Automated Verification Script

```javascript
function verifyScoreStability() {
  const history = JSON.parse(localStorage.getItem('placement_analysis_history') || '[]');
  
  if (history.length === 0) {
    console.log('❌ No entries found');
    return;
  }
  
  console.log(`\n📊 Verifying Score Stability for ${history.length} entries\n`);
  
  history.forEach((entry, index) => {
    const skillConf = entry.skillConfidenceMap || {};
    const knowCount = Object.values(skillConf).filter(v => v === 'know').length;
    const practiceCount = Object.values(skillConf).filter(v => v === 'practice').length;
    const expectedAdjustment = (knowCount * 2) - (practiceCount * 2);
    const expectedFinal = entry.baseScore + expectedAdjustment;
    const actualFinal = entry.finalScore;
    const isCorrect = expectedFinal === actualFinal;
    
    console.log(`Entry ${index + 1}:`);
    console.log(`  baseScore: ${entry.baseScore} (never changes)`);
    console.log(`  finalScore: ${actualFinal}`);
    console.log(`  Skills - Know: ${knowCount}, Practice: ${practiceCount}`);
    console.log(`  Expected adjustment: ${expectedAdjustment > 0 ? '+' : ''}${expectedAdjustment}`);
    console.log(`  Expected finalScore: ${expectedFinal}`);
    console.log(`  ${isCorrect ? '✓' : '✗'} Score calculation ${isCorrect ? 'correct' : 'INCORRECT'}`);
    console.log('');
  });
}

// Run verification
verifyScoreStability();
```

---

## ✅ Expected Behavior Summary

| Action | baseScore | finalScore | readinessScore |
|--------|-----------|------------|----------------|
| Initial analysis | Computed once | = baseScore | = baseScore |
| Toggle 1 skill to "know" | Unchanged | baseScore + 2 | Unchanged |
| Toggle 3 skills to "know" | Unchanged | baseScore + 6 | Unchanged |
| Toggle 1 skill to "practice" | Unchanged | baseScore - 2 | Unchanged |
| Refresh browser | Unchanged | Persisted | Unchanged |
| Create new analysis | New value | = new baseScore | = new baseScore |

**Key Rules:**
1. ✅ `baseScore` computed ONLY during analysis (Analyze.jsx)
2. ✅ `baseScore` NEVER changes after creation
3. ✅ `finalScore` starts equal to `baseScore`
4. ✅ `finalScore` updates ONLY when skills are toggled (Results.jsx)
5. ✅ `readinessScore` is an alias for `baseScore` (backward compatibility)
6. ✅ Each history entry has independent scores
7. ✅ Scores persist across browser refresh

---

## Common Issues

### Issue: finalScore changes when baseScore shouldn't
**Cause:** Code using `analysis.readinessScore` instead of `analysis.baseScore`
**Fix:** ✅ Fixed - now uses `analysis.baseScore || analysis.readinessScore`

### Issue: baseScore changes after toggles
**Cause:** Saving baseScore in updateAnalysis
**Fix:** ✅ Fixed - only finalScore is saved on toggles

### Issue: Scores don't persist
**Cause:** Not saving finalScore to localStorage
**Fix:** ✅ Fixed - updateAnalysis saves finalScore with updatedAt timestamp
