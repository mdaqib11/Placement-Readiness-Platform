# Placement Readiness Platform

A structured tool that helps students prepare for campus placements by analyzing job descriptions, extracting skills, and generating personalized preparation plans.

## Overview

The Placement Readiness Platform is a React-based web application that transforms job descriptions into actionable preparation strategies. It uses heuristic analysis to extract technical skills, map interview rounds, and create customized study plans—helping students focus their preparation efforts effectively.

## Core Features

### 1. JD Analysis & Skill Extraction
- Paste any job description to extract technical skills automatically
- Skills categorized into 7 groups: Core CS, Languages, Web, Data, Cloud/DevOps, Testing, Other
- Deterministic scoring algorithm ensures consistent results
- Minimum 200-character validation with helpful warnings

### 2. Interactive Readiness Scoring
- Base readiness score (0-100) calculated from extracted skills
- Toggle skills between "I know this" (+2) and "Need practice" (-2)
- Live score updates as you assess your knowledge
- All changes persist in browser localStorage

### 3. Company Intelligence
- Heuristic company size detection (Enterprise/Mid-size/Startup)
- Industry inference from job description keywords
- Hiring focus insights based on company profile
- Demo mode with transparent heuristic generation

### 4. Dynamic Round Mapping
- Interview process timeline adapts to company size and detected skills
- Enterprise companies: 4 rounds (Aptitude → DSA → Technical → HR)
- Startups: 3 rounds (Practical → System Discussion → Culture Fit)
- Each round includes "Why this matters" explanations

### 5. 7-Day Preparation Plan
- Day-by-day study schedule with specific tasks
- Focuses on weak skills identified from your self-assessment
- Balanced approach covering theory, practice, and projects
- Exportable as plain text or downloadable file

### 6. Round-wise Checklist
- Detailed preparation checklist for each interview round
- Organized by focus areas (Aptitude, DSA, Technical, HR)
- Copy-friendly format for offline reference
- Adapts based on detected skills and company type

### 7. Interview Questions Generator
- 10 targeted interview questions based on extracted skills
- Mix of technical, behavioral, and company-specific questions
- Exportable for practice sessions
- Regenerated for each new analysis

### 8. History & Persistence
- All analyses saved automatically in localStorage
- View and revisit past job description analyses
- Skill confidence changes persist across sessions
- Export any historical analysis

### 9. Export Tools
- Copy 7-day plan as formatted text
- Copy round-wise checklist
- Copy interview questions
- Download complete analysis as TXT file
- One-click clipboard integration

### 10. Built-in Quality Assurance
- 10-item test checklist for platform verification
- Ship lock prevents deployment until all tests pass
- Proof of work system with artifact tracking
- Shipped status only when all requirements met

## Tech Stack

- **Frontend:** React 18 with Hooks
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Charts:** Recharts (for radar visualization)
- **Build Tool:** Vite
- **Storage:** Browser localStorage
- **Language:** JavaScript (JSX)

## Project Structure

```
placement-app/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx      # Hero + features
│   │   ├── Dashboard.jsx        # Overview with progress
│   │   ├── Analyze.jsx          # JD input form
│   │   ├── Results.jsx          # Analysis results + interactive tools
│   │   ├── History.jsx          # Past analyses
│   │   ├── TestChecklist.jsx    # QA checklist
│   │   ├── Proof.jsx            # Proof of work
│   │   └── Ship.jsx             # Deployment status
│   ├── layouts/
│   │   └── DashboardLayout.jsx  # Sidebar navigation
│   ├── utils/
│   │   ├── skillExtractor.js    # Skill detection logic
│   │   ├── companyIntel.js      # Company analysis
│   │   ├── storage.js           # localStorage management
│   │   ├── exportUtils.js       # Export functionality
│   │   ├── testChecklist.js     # QA system
│   │   └── proofSystem.js       # Submission tracking
│   ├── App.jsx                  # Route configuration
│   └── main.jsx                 # Entry point
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/placement-readiness-platform.git

# Navigate to project directory
cd placement-readiness-platform/placement-app

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Start the app:** Navigate to `http://localhost:5173`
2. **Analyze a JD:** Click "Get Started" → "Analyze JD"
3. **Paste job description:** Minimum 200 characters recommended
4. **Add company details:** Optional but improves round mapping
5. **Review results:** See extracted skills, readiness score, and plans
6. **Self-assess skills:** Toggle skills you know vs. need practice
7. **Export plans:** Copy or download your preparation materials
8. **Track history:** Access past analyses anytime

## Key Algorithms

### Skill Extraction
- Keyword-based heuristic matching across 7 categories
- 100+ technical terms mapped to skill groups
- Handles variations (React/ReactJS, Python/Py)
- Default fallback for generic job descriptions

### Readiness Score Calculation
```javascript
baseScore = 40 + (totalSkills * 5) + categoryBonus
finalScore = baseScore + (knowSkills * 2) - (practiceSkills * 2)
// Bounded: 0 ≤ finalScore ≤ 100
```

### Company Size Detection
- Enterprise: Known companies (Amazon, Google, TCS, etc.)
- Mid-size: 200-2000 employees (heuristic)
- Startup: Default for unknown companies

## Data Schema

### Analysis Entry
```javascript
{
  id: string,
  createdAt: ISO timestamp,
  company: string,
  role: string,
  jdText: string,
  extractedSkills: {
    coreCS: string[],
    languages: string[],
    web: string[],
    data: string[],
    cloud: string[],
    testing: string[],
    other: string[]
  },
  roundMapping: Array<{roundTitle, focusAreas, whyItMatters}>,
  checklist: Array<{roundTitle, items}>,
  plan7Days: Array<{day, focus, tasks}>,
  questions: string[],
  baseScore: number,
  skillConfidenceMap: {[skill]: "know" | "practice"},
  finalScore: number,
  updatedAt: ISO timestamp
}
```

## localStorage Keys
- `prp_history` - Analysis history array
- `prp_test_checklist` - QA checklist state
- `prp_steps_completion` - Project steps tracking
- `prp_final_submission` - Artifact links

## Design Philosophy

- **Calm & Intentional:** Premium design with indigo/purple color scheme
- **Deterministic:** Same input always produces same output
- **Transparent:** Demo mode badges show heuristic generation
- **Persistent:** All data saved locally, no server required
- **Exportable:** Everything can be copied or downloaded
- **Validated:** Built-in QA system ensures quality

## Browser Compatibility

- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Requires: localStorage, Clipboard API, ES6+

## Performance

- Initial load: < 1s
- Analysis processing: < 100ms
- localStorage operations: < 10ms
- No external API calls (fully offline)

## Limitations

- Skill extraction is heuristic (keyword-based)
- Company intel is inferred, not scraped
- No authentication or cloud sync
- localStorage limited to ~5-10MB
- Single-user, single-device only

## Future Enhancements

- [ ] AI-powered skill extraction
- [ ] Real company data integration
- [ ] Cloud sync with user accounts
- [ ] Mobile app version
- [ ] Collaborative study groups
- [ ] Interview scheduling integration
- [ ] Progress analytics dashboard

## Contributing

This is a personal project built as proof of work. If you'd like to fork and extend it:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for learning or as a foundation for your own tools.

## Acknowledgments

- Built with React and Tailwind CSS
- Icons by Lucide
- Charts by Recharts
- Inspired by the need for structured placement preparation

## Contact

For questions or feedback, open an issue on GitHub.

---

**This is not a tutorial. Not a clone. A structured tool that solves a real problem.**

This is proof of work.
