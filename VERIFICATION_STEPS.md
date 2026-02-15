# Verification Steps for Interactive Features

## ✅ Test 1: Live Score Updates

1. Go to **Dashboard → Analyze JD**
2. Enter sample data:
   - Company: TechCorp
   - Role: Full Stack Developer
   - JD: Use the sample from SAMPLE_JD.md (contains React, Node.js, PostgreSQL, etc.)
3. Click "Analyze & Generate Plan"
4. On Results page, note the initial score (should be ~85-95)
5. **Click on any skill tag** (e.g., "React")
   - Should toggle from orange "Need practice" to green "I know this"
   - Score should increase by +2
6. **Click the same skill again**
   - Should toggle back to orange "Need practice"
   - Score should decrease by -2
7. **Mark 5 skills as "I know this"**
   - Score should increase by +10 total
8. **Verify score is capped at 100**

**Expected:** Score updates in real-time with smooth animation

---

## ✅ Test 2: Skill Confidence Persistence

1. From Test 1, mark several skills as "I know this" (green)
2. Note the current live score
3. Go to **Dashboard → History**
4. **Refresh the browser (F5 or Ctrl+R)**
5. Click on the same analysis entry
6. **Verify:**
   - Skills you marked as "I know this" are still green
   - Skills marked "Need practice" are still orange
   - Live score matches what you had before refresh

**Expected:** All changes persist after page refresh

---

## ✅ Test 3: Export Tools

### Copy 7-Day Plan
1. On Results page, click **"Copy Plan"** button
2. Button should show "Copied!" with checkmark
3. Open Notepad and paste (Ctrl+V)
4. **Verify:** Plain text format with all 7 days and tasks

### Copy Checklist
1. Click **"Copy Checklist"** button
2. Paste in Notepad
3. **Verify:** All 4 rounds with checkbox format [ ]

### Copy Questions
1. Click **"Copy Questions"** button
2. Paste in Notepad
3. **Verify:** All 10 questions numbered

### Download Full Report
1. Click **"Download Report"** button (top right)
2. **Verify:** TXT file downloads with name like "TechCorp_Full Stack Developer_Analysis.txt"
3. Open the file
4. **Verify:** Contains:
   - Header with company, role, score, date
   - All extracted skills
   - Complete checklist
   - Complete 7-day plan
   - All 10 questions

**Expected:** All export functions work without errors

---

## ✅ Test 4: Action Next Box

1. On Results page, ensure some skills are marked "Need practice" (orange)
2. Scroll to bottom
3. **Verify "Action Next" box shows:**
   - Top 3 skills marked as "Need practice"
   - Suggested next steps
   - "Start Day 1 plan now" message
4. Mark all skills as "I know this"
5. **Verify:** Action Next box disappears (no weak skills)

**Expected:** Action box dynamically shows weak areas

---

## ✅ Test 5: Multiple History Entries

1. Create **3 different analyses** with different JDs
2. For each analysis:
   - Mark different skills as "I know this"
   - Note the different live scores
3. Go to **History** page
4. **Verify:** All 3 entries show different scores
5. Click on **first entry** → verify its skill states
6. Go back to History
7. Click on **second entry** → verify its different skill states
8. **Refresh browser**
9. Click on **third entry** → verify persistence

**Expected:** Each history entry maintains its own skill confidence state

---

## ✅ Test 6: Score Boundaries

1. On Results page with many skills
2. Mark ALL skills as "Need practice" (orange)
3. **Verify:** Score doesn't go below 0
4. Mark ALL skills as "I know this" (green)
5. **Verify:** Score doesn't exceed 100

**Expected:** Score stays within 0-100 bounds

---

## 🎯 Quick Verification Checklist

- [ ] Skill tags toggle between green/orange on click
- [ ] Live score updates immediately (+2 for know, -2 for practice)
- [ ] Score animation is smooth
- [ ] Changes persist after browser refresh
- [ ] Copy buttons work and show "Copied!" feedback
- [ ] Download button creates TXT file with full report
- [ ] Action Next box shows top 3 weak skills
- [ ] Action Next box disappears when no weak skills
- [ ] Multiple history entries maintain separate states
- [ ] Score stays within 0-100 bounds
- [ ] All existing features still work (routes, navigation, etc.)

---

## 📊 Expected Behavior Summary

**Skill Confidence:**
- Default: "Need practice" (orange, -2 to score)
- Toggled: "I know this" (green, +2 to score)
- Stored in: `skillConfidenceMap[skill] = "know" | "practice"`

**Live Score Calculation:**
```
newScore = baseScore + (knowCount * 2) - (practiceCount * 2)
Bounded: Math.max(0, Math.min(100, newScore))
```

**Persistence:**
- Saved to localStorage on every toggle
- Loaded from localStorage on page load
- Each history entry has independent state

**Export Formats:**
- Copy: Plain text to clipboard
- Download: Single TXT file with all sections
