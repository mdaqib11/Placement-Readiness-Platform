// Skill extraction and analysis utilities

export const SKILL_CATEGORIES = {
  'Core CS': ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'Data Structures', 'Algorithms', 'Operating System', 'Database'],
  'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'C'],
  'Web': ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'Angular', 'Vue', 'HTML', 'CSS'],
  'Data': ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'NoSQL'],
  'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins', 'Git'],
  'Testing': ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Testing']
};

export function extractSkills(jdText) {
  const text = jdText.toLowerCase();
  const extracted = {};
  
  Object.keys(SKILL_CATEGORIES).forEach(category => {
    const found = SKILL_CATEGORIES[category].filter(skill => 
      text.includes(skill.toLowerCase())
    );
    if (found.length > 0) {
      extracted[category] = found;
    }
  });
  
  // If nothing found, return default general skills
  if (Object.keys(extracted).length === 0) {
    return { 
      'General': ['Communication', 'Problem Solving', 'Basic Coding', 'Projects']
    };
  }
  
  return extracted;
}

export function generateChecklist(skills) {
  const hasSkill = (category) => skills[category] && skills[category].length > 0;
  
  return {
    'Round 1: Aptitude & Basics': [
      'Practice quantitative aptitude questions',
      'Review logical reasoning patterns',
      'Brush up verbal ability',
      'Practice time management',
      'Review basic mathematics',
      'Practice mock aptitude tests'
    ],
    'Round 2: DSA & Core CS': [
      hasSkill('Core CS') ? `Review ${skills['Core CS'].join(', ')} concepts` : 'Review core CS fundamentals',
      'Practice array and string problems',
      'Master sorting and searching algorithms',
      'Understand time and space complexity',
      'Practice tree and graph problems',
      'Review dynamic programming basics',
      'Solve 20+ coding problems'
    ],
    'Round 3: Technical Interview': [
      hasSkill('Languages') ? `Prepare ${skills['Languages'][0]} projects` : 'Prepare coding projects',
      hasSkill('Web') ? `Review ${skills['Web'].join(', ')} concepts` : 'Review web development basics',
      hasSkill('Data') ? `Practice ${skills['Data'].join(', ')} queries` : 'Review database concepts',
      'Explain your projects in detail',
      'Prepare system design basics',
      hasSkill('Cloud/DevOps') ? `Review ${skills['Cloud/DevOps'].join(', ')}` : 'Understand deployment basics',
      'Practice coding on whiteboard'
    ],
    'Round 4: HR & Managerial': [
      'Prepare "Tell me about yourself"',
      'List your strengths and weaknesses',
      'Prepare situational questions',
      'Research company culture',
      'Prepare questions for interviewer',
      'Practice salary negotiation',
      'Review your resume thoroughly'
    ]
  };
}

export function generate7DayPlan(skills) {
  const hasSkill = (category) => skills[category] && skills[category].length > 0;
  
  return {
    'Day 1-2: Basics & Core CS': [
      'Review fundamental CS concepts',
      hasSkill('Core CS') ? `Deep dive into ${skills['Core CS'].slice(0, 2).join(' and ')}` : 'Study OOP and DBMS',
      'Practice basic coding problems',
      'Review time complexity analysis'
    ],
    'Day 3-4: DSA & Coding': [
      'Solve 10 array/string problems',
      'Practice tree and graph traversals',
      'Review sorting algorithms',
      hasSkill('Languages') ? `Code in ${skills['Languages'][0]}` : 'Practice in your preferred language',
      'Solve medium difficulty problems'
    ],
    'Day 5: Projects & Stack': [
      hasSkill('Web') ? `Review ${skills['Web'].join(', ')} projects` : 'Review your projects',
      hasSkill('Data') ? `Practice ${skills['Data'][0]} queries` : 'Review database queries',
      'Update resume with achievements',
      'Prepare project explanations'
    ],
    'Day 6: Mock Interviews': [
      'Practice common interview questions',
      hasSkill('Web') ? 'Prepare frontend/backend questions' : 'Prepare technical questions',
      'Do mock coding interviews',
      'Practice explaining solutions clearly'
    ],
    'Day 7: Revision & Weak Areas': [
      'Review all notes',
      'Revisit difficult problems',
      'Practice HR questions',
      'Get good rest before interview'
    ]
  };
}

export function generateQuestions(skills) {
  const questions = [];
  
  // Core CS questions
  if (skills['Core CS']) {
    if (skills['Core CS'].some(s => s.toLowerCase().includes('dsa') || s.toLowerCase().includes('algorithm'))) {
      questions.push('Explain the difference between BFS and DFS. When would you use each?');
      questions.push('How would you optimize search in sorted data?');
    }
    if (skills['Core CS'].some(s => s.toLowerCase().includes('oop'))) {
      questions.push('Explain polymorphism with a real-world example.');
    }
    if (skills['Core CS'].some(s => s.toLowerCase().includes('dbms') || s.toLowerCase().includes('database'))) {
      questions.push('What is database normalization and why is it important?');
    }
    if (skills['Core CS'].some(s => s.toLowerCase().includes('os'))) {
      questions.push('Explain the difference between process and thread.');
    }
  }
  
  // Language questions
  if (skills['Languages']) {
    const lang = skills['Languages'][0];
    questions.push(`What are the key features of ${lang}?`);
    if (lang.toLowerCase() === 'javascript' || lang.toLowerCase() === 'typescript') {
      questions.push('Explain closures and their use cases.');
    }
    if (lang.toLowerCase() === 'python') {
      questions.push('What are decorators in Python?');
    }
    if (lang.toLowerCase() === 'java') {
      questions.push('Explain the difference between abstract class and interface.');
    }
  }
  
  // Web questions
  if (skills['Web']) {
    if (skills['Web'].some(s => s.toLowerCase().includes('react'))) {
      questions.push('Explain state management options in React.');
      questions.push('What are React hooks and why are they useful?');
    }
    if (skills['Web'].some(s => s.toLowerCase().includes('node'))) {
      questions.push('How does Node.js handle asynchronous operations?');
    }
    if (skills['Web'].some(s => s.toLowerCase().includes('rest'))) {
      questions.push('What are RESTful API best practices?');
    }
  }
  
  // Data questions
  if (skills['Data']) {
    if (skills['Data'].some(s => s.toLowerCase().includes('sql'))) {
      questions.push('Explain indexing and when it helps performance.');
      questions.push('What is the difference between INNER JOIN and LEFT JOIN?');
    }
    if (skills['Data'].some(s => s.toLowerCase().includes('mongo'))) {
      questions.push('When would you choose MongoDB over SQL databases?');
    }
  }
  
  // Cloud/DevOps questions
  if (skills['Cloud/DevOps']) {
    if (skills['Cloud/DevOps'].some(s => s.toLowerCase().includes('docker'))) {
      questions.push('What is containerization and its benefits?');
    }
    if (skills['Cloud/DevOps'].some(s => s.toLowerCase().includes('aws') || s.toLowerCase().includes('cloud'))) {
      questions.push('Explain the difference between IaaS, PaaS, and SaaS.');
    }
  }
  
  // Generic questions if we don't have 10 yet
  while (questions.length < 10) {
    const generic = [
      'Describe a challenging project you worked on.',
      'How do you approach debugging a complex issue?',
      'Explain your development workflow.',
      'How do you stay updated with new technologies?',
      'Describe a time you optimized code performance.',
      'How do you handle tight deadlines?',
      'What is your approach to code reviews?',
      'Explain a technical concept to a non-technical person.'
    ];
    const remaining = generic.filter(q => !questions.includes(q));
    if (remaining.length > 0) {
      questions.push(remaining[0]);
    } else {
      break;
    }
  }
  
  return questions.slice(0, 10);
}

export function calculateReadinessScore(jdText, company, role, skills) {
  let score = 35; // Base score
  
  // +5 per category (max 30)
  const categoryCount = Object.keys(skills).length;
  score += Math.min(categoryCount * 5, 30);
  
  // +10 if company provided
  if (company && company.trim().length > 0) {
    score += 10;
  }
  
  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10;
  }
  
  // +10 if JD length > 800 chars
  if (jdText.length > 800) {
    score += 10;
  }
  
  // Cap at 100
  return Math.min(score, 100);
}
