import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Link as LinkIcon, Copy, AlertCircle } from 'lucide-react';
import {
  PROJECT_STEPS,
  getSubmission,
  saveSubmission,
  getStepsCompletion,
  updateStepCompletion,
  getStepsProgress,
  validateURL,
  copySubmissionText
} from '../utils/proofSystem';

function Proof() {
  const [submission, setSubmission] = useState({ lovableLink: '', githubLink: '', deployedLink: '' });
  const [steps, setSteps] = useState({});
  const [progress, setProgress] = useState({ completed: 0, total: 8, allComplete: false });
  const [errors, setErrors] = useState({});
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setSubmission(getSubmission());
    setSteps(getStepsCompletion());
    setProgress(getStepsProgress());
  };

  const handleStepToggle = (stepId) => {
    const newSteps = updateStepCompletion(stepId, !steps[stepId]);
    setSteps(newSteps);
    setProgress(getStepsProgress());
  };

  const handleLinkChange = (field, value) => {
    const newSubmission = { ...submission, [field]: value };
    setSubmission(newSubmission);
    saveSubmission(newSubmission);
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: false });
    }
  };

  const handleLinkBlur = (field) => {
    const value = submission[field];
    if (value && !validateURL(value)) {
      setErrors({ ...errors, [field]: true });
    }
  };

  const handleCopySubmission = () => {
    // Validate all links before copying
    const newErrors = {};
    if (!validateURL(submission.lovableLink)) newErrors.lovableLink = true;
    if (!validateURL(submission.githubLink)) newErrors.githubLink = true;
    if (!validateURL(submission.deployedLink)) newErrors.deployedLink = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    copySubmissionText();
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const allLinksValid = 
    validateURL(submission.lovableLink) &&
    validateURL(submission.githubLink) &&
    validateURL(submission.deployedLink);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Proof of Work</h2>
      <p className="text-gray-600 mb-8">Document your completed project</p>

      {/* Step Completion Overview */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Step Completion Overview</h3>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Progress: {progress.completed} / {progress.total} steps
            </span>
            <span className="text-sm text-gray-600">
              {progress.allComplete ? '✓ All Complete' : `${progress.total - progress.completed} remaining`}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                progress.allComplete ? 'bg-green-600' : 'bg-primary'
              }`}
              style={{ width: `${(progress.completed / progress.total) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="space-y-2">
          {PROJECT_STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                steps[step.id]
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <button
                onClick={() => handleStepToggle(step.id)}
                className="flex-shrink-0"
              >
                {steps[step.id] ? (
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300 hover:text-primary transition-colors" />
                )}
              </button>
              <div className="flex-1">
                <span className="text-xs font-medium text-gray-500">Step {index + 1}</span>
                <p className={`font-medium ${steps[step.id] ? 'text-green-900 line-through' : 'text-gray-900'}`}>
                  {step.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Artifact Inputs */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Artifact Links</h3>
        <p className="text-sm text-gray-600 mb-6">
          All three links are required for final submission. URLs must be valid (http:// or https://).
        </p>

        <div className="space-y-4">
          {/* Lovable Project Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lovable Project Link <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="url"
                value={submission.lovableLink}
                onChange={(e) => handleLinkChange('lovableLink', e.target.value)}
                onBlur={() => handleLinkBlur('lovableLink')}
                placeholder="https://lovable.dev/projects/..."
                className={`w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.lovableLink ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.lovableLink && (
              <div className="flex items-center gap-2 mt-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>Please enter a valid URL starting with http:// or https://</span>
              </div>
            )}
          </div>

          {/* GitHub Repository Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub Repository Link <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="url"
                value={submission.githubLink}
                onChange={(e) => handleLinkChange('githubLink', e.target.value)}
                onBlur={() => handleLinkBlur('githubLink')}
                placeholder="https://github.com/username/repo"
                className={`w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.githubLink ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.githubLink && (
              <div className="flex items-center gap-2 mt-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>Please enter a valid URL starting with http:// or https://</span>
              </div>
            )}
          </div>

          {/* Deployed URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Live Deployment URL <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="url"
                value={submission.deployedLink}
                onChange={(e) => handleLinkChange('deployedLink', e.target.value)}
                onBlur={() => handleLinkBlur('deployedLink')}
                placeholder="https://your-app.vercel.app"
                className={`w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.deployedLink ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.deployedLink && (
              <div className="flex items-center gap-2 mt-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>Please enter a valid URL starting with http:// or https://</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Final Submission Export */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Final Submission</h3>
        <p className="text-sm text-gray-600 mb-4">
          Copy your formatted submission text to share your completed project.
        </p>

        <button
          onClick={handleCopySubmission}
          disabled={!allLinksValid}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            allLinksValid
              ? 'bg-primary hover:bg-indigo-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Copy className="w-5 h-5" />
          {copySuccess ? 'Copied!' : 'Copy Final Submission'}
        </button>

        {!allLinksValid && (
          <p className="text-sm text-orange-600 mt-3">
            Please provide all three valid links before copying submission.
          </p>
        )}

        {allLinksValid && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs font-medium text-gray-500 mb-2">Preview:</p>
            <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
              {`------------------------------------------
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
------------------------------------------`}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default Proof;
