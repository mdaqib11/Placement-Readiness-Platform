// Proof and submission system

const SUBMISSION_KEY = 'prp_final_submission';
const STEPS_KEY = 'prp_steps_completion';

export const PROJECT_STEPS = [
  { id: 'step1', label: 'Landing page with hero + features' },
  { id: 'step2', label: 'Dashboard with sidebar navigation' },
  { id: 'step3', label: 'JD analysis with skill extraction' },
  { id: 'step4', label: 'Results page with scoring + plans' },
  { id: 'step5', label: 'Interactive skill toggles + live score' },
  { id: 'step6', label: 'Company intel + round mapping' },
  { id: 'step7', label: 'History persistence + export tools' },
  { id: 'step8', label: 'Test checklist + ship lock' }
];

export function getSubmission() {
  try {
    const data = localStorage.getItem(SUBMISSION_KEY);
    return data ? JSON.parse(data) : {
      lovableLink: '',
      githubLink: '',
      deployedLink: ''
    };
  } catch (error) {
    console.error('Error reading submission:', error);
    return { lovableLink: '', githubLink: '', deployedLink: '' };
  }
}

export function saveSubmission(submission) {
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(submission));
}

export function getStepsCompletion() {
  try {
    const data = localStorage.getItem(STEPS_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading steps:', error);
    return {};
  }
}

export function updateStepCompletion(stepId, completed) {
  const steps = getStepsCompletion();
  steps[stepId] = completed;
  localStorage.setItem(STEPS_KEY, JSON.stringify(steps));
  return steps;
}

export function getStepsProgress() {
  const steps = getStepsCompletion();
  const total = PROJECT_STEPS.length;
  const completed = PROJECT_STEPS.filter(step => steps[step.id]).length;
  return { completed, total, allComplete: completed === total };
}

export function validateURL(url) {
  if (!url || url.trim() === '') return false;
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}

export function areAllLinksProvided() {
  const submission = getSubmission();
  return (
    validateURL(submission.lovableLink) &&
    validateURL(submission.githubLink) &&
    validateURL(submission.deployedLink)
  );
}

export function generateSubmissionText() {
  const submission = getSubmission();
  return `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployedLink}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
}

export function copySubmissionText() {
  const text = generateSubmissionText();
  navigator.clipboard.writeText(text).then(
    () => true,
    () => false
  );
}
