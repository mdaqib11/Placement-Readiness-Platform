// Export utilities for analysis results

export function formatPlanAsText(plan) {
  let text = '7-DAY PREPARATION PLAN\n';
  text += '='.repeat(50) + '\n\n';
  
  Object.keys(plan).forEach(day => {
    text += `${day}\n`;
    text += '-'.repeat(day.length) + '\n';
    plan[day].forEach(task => {
      text += `• ${task}\n`;
    });
    text += '\n';
  });
  
  return text;
}

export function formatChecklistAsText(checklist) {
  let text = 'ROUND-WISE PREPARATION CHECKLIST\n';
  text += '='.repeat(50) + '\n\n';
  
  Object.keys(checklist).forEach(round => {
    text += `${round}\n`;
    text += '-'.repeat(round.length) + '\n';
    checklist[round].forEach((item, idx) => {
      text += `${idx + 1}. [ ] ${item}\n`;
    });
    text += '\n';
  });
  
  return text;
}

export function formatQuestionsAsText(questions) {
  let text = '10 LIKELY INTERVIEW QUESTIONS\n';
  text += '='.repeat(50) + '\n\n';
  
  questions.forEach((question, idx) => {
    text += `${idx + 1}. ${question}\n\n`;
  });
  
  return text;
}

export function formatFullReport(analysis) {
  const { company, role, extractedSkills, checklist, plan, questions, readinessScore, createdAt } = analysis;
  
  let report = 'PLACEMENT PREPARATION ANALYSIS REPORT\n';
  report += '='.repeat(50) + '\n\n';
  
  report += `Company: ${company || 'N/A'}\n`;
  report += `Role: ${role || 'N/A'}\n`;
  report += `Readiness Score: ${readinessScore}/100\n`;
  report += `Generated: ${new Date(createdAt).toLocaleString()}\n\n`;
  
  report += '='.repeat(50) + '\n\n';
  
  // Skills
  report += 'KEY SKILLS EXTRACTED\n';
  report += '-'.repeat(50) + '\n';
  Object.keys(extractedSkills).forEach(category => {
    report += `\n${category}:\n`;
    report += extractedSkills[category].join(', ') + '\n';
  });
  report += '\n' + '='.repeat(50) + '\n\n';
  
  // Checklist
  report += formatChecklistAsText(checklist);
  report += '='.repeat(50) + '\n\n';
  
  // Plan
  report += formatPlanAsText(plan);
  report += '='.repeat(50) + '\n\n';
  
  // Questions
  report += formatQuestionsAsText(questions);
  
  return report;
}

export function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    return true;
  }).catch(err => {
    console.error('Failed to copy:', err);
    return false;
  });
}

export function downloadAsFile(content, filename) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
