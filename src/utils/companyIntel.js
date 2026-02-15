// Company intelligence and round mapping utilities

const ENTERPRISE_COMPANIES = [
  'amazon', 'google', 'microsoft', 'apple', 'meta', 'facebook',
  'infosys', 'tcs', 'wipro', 'cognizant', 'accenture', 'capgemini',
  'ibm', 'oracle', 'salesforce', 'adobe', 'intel', 'nvidia',
  'deloitte', 'pwc', 'ey', 'kpmg', 'jpmorgan', 'goldman sachs',
  'morgan stanley', 'citigroup', 'wells fargo', 'bank of america'
];

const MID_SIZE_COMPANIES = [
  'zomato', 'swiggy', 'paytm', 'phonepe', 'razorpay', 'cred',
  'freshworks', 'zoho', 'postman', 'browserstack', 'clevertap'
];

export function inferCompanySize(companyName) {
  if (!companyName) return 'Startup';
  
  const normalized = companyName.toLowerCase().trim();
  
  if (ENTERPRISE_COMPANIES.some(c => normalized.includes(c))) {
    return 'Enterprise';
  }
  
  if (MID_SIZE_COMPANIES.some(c => normalized.includes(c))) {
    return 'Mid-size';
  }
  
  return 'Startup';
}

export function inferIndustry(companyName, jdText) {
  if (!companyName && !jdText) return 'Technology Services';
  
  const text = `${companyName} ${jdText}`.toLowerCase();
  
  if (text.includes('bank') || text.includes('financial') || text.includes('fintech')) {
    return 'Financial Services';
  }
  if (text.includes('ecommerce') || text.includes('retail') || text.includes('shopping')) {
    return 'E-commerce';
  }
  if (text.includes('health') || text.includes('medical') || text.includes('pharma')) {
    return 'Healthcare';
  }
  if (text.includes('education') || text.includes('edtech') || text.includes('learning')) {
    return 'Education Technology';
  }
  if (text.includes('consulting') || text.includes('advisory')) {
    return 'Consulting';
  }
  
  return 'Technology Services';
}

export function getHiringFocus(companySize) {
  const focuses = {
    'Enterprise': {
      title: 'Structured DSA + Core Fundamentals',
      points: [
        'Strong emphasis on data structures and algorithms',
        'Deep understanding of core CS concepts (OS, DBMS, Networks)',
        'System design for scalability',
        'Multiple rounds with increasing difficulty',
        'Behavioral and leadership principles'
      ]
    },
    'Mid-size': {
      title: 'Balanced Technical + Practical Skills',
      points: [
        'Mix of DSA and practical coding',
        'Technology stack proficiency',
        'Problem-solving with real-world scenarios',
        'Team collaboration and communication',
        'Growth mindset and adaptability'
      ]
    },
    'Startup': {
      title: 'Practical Problem Solving + Stack Depth',
      points: [
        'Hands-on coding with relevant tech stack',
        'Ability to ship features quickly',
        'Full-stack awareness',
        'Ownership and initiative',
        'Cultural fit and flexibility'
      ]
    }
  };
  
  return focuses[companySize] || focuses['Startup'];
}

export function generateRoundMapping(companySize, skills) {
  const hasSkill = (category) => skills[category] && skills[category].length > 0;
  const hasDSA = hasSkill('Core CS') && skills['Core CS'].some(s => 
    s.toLowerCase().includes('dsa') || s.toLowerCase().includes('algorithm')
  );
  const hasWeb = hasSkill('Web');
  
  if (companySize === 'Enterprise') {
    return [
      {
        round: 'Round 1: Online Assessment',
        description: 'DSA coding problems + Aptitude + Technical MCQs',
        why: 'Filters candidates at scale. Tests fundamental problem-solving and CS knowledge.',
        duration: '60-90 minutes'
      },
      {
        round: 'Round 2: Technical Interview I',
        description: hasDSA 
          ? 'Live DSA coding + Core CS concepts (OS, DBMS, Networks)'
          : 'Problem solving + Core CS fundamentals',
        why: 'Evaluates coding ability under pressure and depth of CS knowledge.',
        duration: '45-60 minutes'
      },
      {
        round: 'Round 3: Technical Interview II',
        description: hasWeb
          ? 'System design + Project discussion + Technology stack'
          : 'Advanced DSA + System design basics',
        why: 'Assesses architectural thinking and real-world project experience.',
        duration: '45-60 minutes'
      },
      {
        round: 'Round 4: Managerial/HR',
        description: 'Behavioral questions + Leadership principles + Salary discussion',
        why: 'Evaluates cultural fit, communication skills, and alignment with company values.',
        duration: '30-45 minutes'
      }
    ];
  }
  
  if (companySize === 'Mid-size') {
    return [
      {
        round: 'Round 1: Coding Assessment',
        description: hasDSA
          ? 'DSA problems + Practical coding challenges'
          : 'Practical coding with relevant tech stack',
        why: 'Tests both algorithmic thinking and practical implementation skills.',
        duration: '60 minutes'
      },
      {
        round: 'Round 2: Technical Discussion',
        description: hasWeb
          ? `Technology deep-dive (${skills['Web']?.slice(0, 2).join(', ')}) + Project walkthrough`
          : 'Technical problem solving + Core concepts',
        why: 'Evaluates hands-on experience and ability to explain technical decisions.',
        duration: '45-60 minutes'
      },
      {
        round: 'Round 3: Team Fit',
        description: 'Collaboration scenarios + Cultural alignment + Growth mindset',
        why: 'Ensures you can work effectively in a fast-paced, collaborative environment.',
        duration: '30-45 minutes'
      }
    ];
  }
  
  // Startup
  return [
    {
      round: 'Round 1: Practical Coding',
      description: hasWeb
        ? `Build a feature using ${skills['Web']?.[0] || 'your preferred stack'}`
        : 'Solve real-world coding problems',
      why: 'Tests ability to ship working code quickly with minimal guidance.',
      duration: '60-90 minutes'
    },
    {
      round: 'Round 2: System Discussion',
      description: 'Architecture choices + Scalability + Trade-offs',
      why: 'Evaluates technical decision-making and understanding of system design.',
      duration: '45 minutes'
    },
    {
      round: 'Round 3: Culture Fit',
      description: 'Startup mindset + Ownership + Flexibility + Vision alignment',
      why: 'Ensures you thrive in ambiguity and can wear multiple hats.',
      duration: '30 minutes'
    }
  ];
}

export function generateCompanyIntel(company, jdText, skills) {
  const companySize = inferCompanySize(company);
  const industry = inferIndustry(company, jdText);
  const hiringFocus = getHiringFocus(companySize);
  const roundMapping = generateRoundMapping(companySize, skills);
  
  return {
    companySize,
    industry,
    hiringFocus,
    roundMapping
  };
}
