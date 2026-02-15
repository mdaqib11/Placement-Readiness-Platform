// Test checklist management

const CHECKLIST_KEY = 'prp_test_checklist';

export const TEST_ITEMS = [
  {
    id: 'jd-validation',
    label: 'JD required validation works',
    hint: 'Go to Analyze JD, try submitting without JD text. Should be blocked.'
  },
  {
    id: 'short-jd-warning',
    label: 'Short JD warning shows for <200 chars',
    hint: 'Enter 150 characters in JD field. Orange warning should appear.'
  },
  {
    id: 'skills-extraction',
    label: 'Skills extraction groups correctly',
    hint: 'Analyze JD with React, Python, SQL. Should group into Web, Languages, Data categories.'
  },
  {
    id: 'round-mapping',
    label: 'Round mapping changes based on company + skills',
    hint: 'Test with "Amazon" (4 rounds) vs "Unknown Startup" (3 rounds).'
  },
  {
    id: 'score-calculation',
    label: 'Score calculation is deterministic',
    hint: 'Same JD + company + role should always give same baseScore.'
  },
  {
    id: 'skill-toggles',
    label: 'Skill toggles update score live',
    hint: 'Click skill tags. Green (+2) and orange (-2) should update score immediately.'
  },
  {
    id: 'persist-refresh',
    label: 'Changes persist after refresh',
    hint: 'Toggle skills, refresh browser (F5), check History. Changes should remain.'
  },
  {
    id: 'history-saves',
    label: 'History saves and loads correctly',
    hint: 'Create 3 analyses, go to History, click each. All should load correctly.'
  },
  {
    id: 'export-buttons',
    label: 'Export buttons copy the correct content',
    hint: 'Click "Copy Plan", paste in notepad. Should show formatted 7-day plan.'
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on core pages',
    hint: 'Open DevTools Console (F12). Navigate all pages. Should see no red errors.'
  }
];

export function getChecklist() {
  try {
    const data = localStorage.getItem(CHECKLIST_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading checklist:', error);
    return {};
  }
}

export function updateChecklistItem(itemId, checked) {
  const checklist = getChecklist();
  checklist[itemId] = checked;
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklist));
  return checklist;
}

export function resetChecklist() {
  localStorage.removeItem(CHECKLIST_KEY);
  return {};
}

export function getChecklistProgress() {
  const checklist = getChecklist();
  const total = TEST_ITEMS.length;
  const passed = TEST_ITEMS.filter(item => checklist[item.id]).length;
  return { passed, total, isComplete: passed === total };
}

export function isShipUnlocked() {
  const { isComplete } = getChecklistProgress();
  return isComplete;
}
