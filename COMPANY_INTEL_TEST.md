# Company Intel & Round Mapping Test Scenarios

## ✅ Test Scenario 1: Enterprise Company (Amazon)

**Input:**
- Company: Amazon
- Role: Software Development Engineer
- JD: Include keywords like "DSA", "algorithms", "system design", "Java", "distributed systems"

**Expected Output:**

**Company Intel:**
- Company Size: Enterprise (2000+ employees)
- Industry: Technology Services
- Hiring Focus: Structured DSA + Core Fundamentals

**Round Mapping:**
1. Round 1: Online Assessment (DSA + Aptitude + MCQs)
   - Why: Filters candidates at scale
   - Duration: 60-90 minutes

2. Round 2: Technical Interview I (Live DSA + Core CS)
   - Why: Evaluates coding under pressure
   - Duration: 45-60 minutes

3. Round 3: Technical Interview II (System design + Projects)
   - Why: Assesses architectural thinking
   - Duration: 45-60 minutes

4. Round 4: Managerial/HR (Behavioral + Leadership)
   - Why: Evaluates cultural fit
   - Duration: 30-45 minutes

---

## ✅ Test Scenario 2: Mid-size Company (Zomato)

**Input:**
- Company: Zomato
- Role: Full Stack Developer
- JD: Include "React", "Node.js", "MongoDB", "REST APIs", "microservices"

**Expected Output:**

**Company Intel:**
- Company Size: Mid-size (200-2000 employees)
- Industry: Technology Services (or E-commerce if "food delivery" mentioned)
- Hiring Focus: Balanced Technical + Practical Skills

**Round Mapping:**
1. Round 1: Coding Assessment (DSA + Practical challenges)
   - Why: Tests algorithmic and implementation skills
   - Duration: 60 minutes

2. Round 2: Technical Discussion (React, Node.js deep-dive + Projects)
   - Why: Evaluates hands-on experience
   - Duration: 45-60 minutes

3. Round 3: Team Fit (Collaboration + Culture)
   - Why: Ensures effective teamwork
   - Duration: 30-45 minutes

---

## ✅ Test Scenario 3: Startup (Unknown Company)

**Input:**
- Company: TechStartup Inc
- Role: Frontend Developer
- JD: Include "React", "TypeScript", "Next.js", "fast-paced", "startup"

**Expected Output:**

**Company Intel:**
- Company Size: Startup (<200 employees)
- Industry: Technology Services
- Hiring Focus: Practical Problem Solving + Stack Depth

**Round Mapping:**
1. Round 1: Practical Coding (Build feature using React)
   - Why: Tests ability to ship code quickly
   - Duration: 60-90 minutes

2. Round 2: System Discussion (Architecture + Trade-offs)
   - Why: Evaluates technical decision-making
   - Duration: 45 minutes

3. Round 3: Culture Fit (Startup mindset + Ownership)
   - Why: Ensures thriving in ambiguity
   - Duration: 30 minutes

---

## ✅ Test Scenario 4: Financial Services (Goldman Sachs)

**Input:**
- Company: Goldman Sachs
- Role: Technology Analyst
- JD: Include "Java", "C++", "financial systems", "low latency", "algorithms"

**Expected Output:**

**Company Intel:**
- Company Size: Enterprise (2000+ employees)
- Industry: Financial Services
- Hiring Focus: Structured DSA + Core Fundamentals

**Round Mapping:**
- Same as Enterprise (4 rounds with DSA focus)

---

## ✅ Test Scenario 5: No Company Name

**Input:**
- Company: (empty)
- Role: Software Engineer
- JD: Generic JD with "Python", "Django", "PostgreSQL"

**Expected Output:**

**Company Intel:**
- Should NOT display (conditional rendering)
- No company intel block shown

**Round Mapping:**
- Should NOT display
- Falls back to standard checklist

---

## 🧪 Verification Steps

### Step 1: Test Enterprise Company
1. Go to Dashboard → Analyze JD
2. Enter:
   - Company: Amazon
   - Role: SDE
   - JD: (paste sample with DSA, Java, system design)
3. Submit and verify:
   - ✅ Company Size shows "Enterprise"
   - ✅ Hiring Focus shows "Structured DSA + Core Fundamentals"
   - ✅ 4 rounds displayed in timeline
   - ✅ Each round has "Why this matters" explanation
   - ✅ Demo mode note visible

### Step 2: Test Mid-size Company
1. Analyze with Company: Zomato
2. Verify:
   - ✅ Company Size shows "Mid-size"
   - ✅ 3 rounds displayed
   - ✅ Round 2 mentions detected tech stack (React, Node.js)

### Step 3: Test Startup
1. Analyze with Company: RandomStartup
2. Verify:
   - ✅ Company Size shows "Startup"
   - ✅ Hiring Focus shows "Practical Problem Solving"
   - ✅ 3 rounds with startup-focused descriptions

### Step 4: Test Without Company Name
1. Analyze with empty company field
2. Verify:
   - ✅ Company Intel block NOT shown
   - ✅ Round Mapping block NOT shown
   - ✅ Other sections work normally

### Step 5: Test Persistence
1. Create analysis with company name
2. Go to History
3. Refresh browser
4. Click on entry
5. Verify:
   - ✅ Company Intel still displays
   - ✅ Round Mapping still displays
   - ✅ All data persisted in localStorage

---

## 📊 Expected Behavior

**Company Size Detection:**
- Checks against known enterprise list (Amazon, Google, TCS, etc.)
- Checks against mid-size list (Zomato, Swiggy, etc.)
- Defaults to Startup for unknown companies

**Industry Detection:**
- Scans JD text for keywords
- Financial: bank, financial, fintech
- E-commerce: ecommerce, retail, shopping
- Healthcare: health, medical, pharma
- Education: education, edtech, learning
- Default: Technology Services

**Round Mapping Logic:**
- Enterprise + DSA → 4 rounds with heavy DSA focus
- Mid-size + Web stack → 3 rounds balanced
- Startup + any stack → 3 rounds practical focus
- Mentions detected skills in round descriptions

**Persistence:**
- `companyIntel` object saved in history entry
- Contains: companySize, industry, hiringFocus, roundMapping
- Survives page refresh
- Each history entry maintains its own intel
