import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Rocket, CheckCircle2, AlertTriangle, Award } from 'lucide-react';
import { isShipUnlocked, getChecklistProgress } from '../utils/testChecklist';
import { getStepsProgress, areAllLinksProvided } from '../utils/proofSystem';

function Ship() {
  const navigate = useNavigate();
  const [checklistUnlocked, setChecklistUnlocked] = useState(false);
  const [checklistProgress, setChecklistProgress] = useState({ passed: 0, total: 10 });
  const [stepsProgress, setStepsProgress] = useState({ completed: 0, total: 8, allComplete: false });
  const [linksProvided, setLinksProvided] = useState(false);
  const [isShipped, setIsShipped] = useState(false);

  useEffect(() => {
    const checklistDone = isShipUnlocked();
    const stepsDone = getStepsProgress();
    const linksDone = areAllLinksProvided();
    
    setChecklistUnlocked(checklistDone);
    setChecklistProgress(getChecklistProgress());
    setStepsProgress(stepsDone);
    setLinksProvided(linksDone);
    setIsShipped(checklistDone && stepsDone.allComplete && linksDone);

    // Redirect to checklist if checklist not complete
    if (!checklistDone) {
      setTimeout(() => {
        navigate('/prp/07-test');
      }, 3000);
    }
  }, [navigate]);

  if (!checklistUnlocked) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="bg-white p-12 rounded-lg shadow-lg">
          <Lock className="w-20 h-20 text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shipping Locked</h2>
          <p className="text-lg text-gray-600 mb-6">
            Complete all test checklist items before shipping.
          </p>
          <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center gap-2 text-orange-700 mb-2">
              <AlertTriangle className="w-5 h-5" />
              <p className="font-semibold">Tests Passed: {checklistProgress.passed} / {checklistProgress.total}</p>
            </div>
            <p className="text-sm text-orange-600">
              {checklistProgress.total - checklistProgress.passed} test{checklistProgress.total - checklistProgress.passed !== 1 ? 's' : ''} remaining
            </p>
          </div>
          <p className="text-sm text-gray-500">Redirecting to test checklist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Status Badge */}
      <div className="mb-8">
        {isShipped ? (
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg inline-flex items-center gap-3 shadow-lg">
            <Award className="w-6 h-6" />
            <span className="text-lg font-bold">Status: SHIPPED ✓</span>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-lg inline-flex items-center gap-3 shadow-lg">
            <Rocket className="w-6 h-6" />
            <span className="text-lg font-bold">Status: In Progress</span>
          </div>
        )}
      </div>

      {/* Shipped Completion Message */}
      {isShipped && (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-12 rounded-lg shadow-lg text-center mb-8 border-2 border-green-200">
          <Award className="w-24 h-24 text-green-600 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-900 mb-6">You built a real product.</h2>
          <div className="text-xl text-gray-700 space-y-3 max-w-2xl mx-auto">
            <p>Not a tutorial. Not a clone.</p>
            <p>A structured tool that solves a real problem.</p>
            <p className="font-semibold text-green-800 mt-6">This is your proof of work.</p>
          </div>
        </div>
      )}

      {/* Ready to Ship (Checklist Complete) */}
      {!isShipped && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-12 rounded-lg shadow-lg text-center mb-8">
          <Rocket className="w-24 h-24 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Ship! 🚀</h2>
          <p className="text-xl text-gray-700 mb-6">
            Test checklist passed. Complete remaining requirements to mark as shipped.
          </p>
          <div className="flex items-center justify-center gap-2 text-green-700 mb-8">
            <CheckCircle2 className="w-6 h-6" />
            <p className="font-semibold text-lg">Tests Passed: {checklistProgress.passed} / {checklistProgress.total}</p>
          </div>
        </div>
      )}

      {/* Completion Requirements */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          {isShipped ? 'Completion Summary' : 'Requirements for Shipped Status'}
        </h3>
        <div className="space-y-3">
          <div className={`flex items-start gap-3 p-3 rounded ${
            stepsProgress.allComplete ? 'bg-green-50' : 'bg-gray-50'
          }`}>
            {stepsProgress.allComplete ? (
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-gray-900">All 8 steps marked completed</p>
              <p className="text-sm text-gray-600">
                {stepsProgress.completed} / {stepsProgress.total} steps complete
                {!stepsProgress.allComplete && (
                  <button
                    onClick={() => navigate('/prp/proof')}
                    className="ml-2 text-primary hover:underline"
                  >
                    → Go to Proof page
                  </button>
                )}
              </p>
            </div>
          </div>

          <div className={`flex items-start gap-3 p-3 rounded ${
            checklistUnlocked ? 'bg-green-50' : 'bg-gray-50'
          }`}>
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900">All 10 checklist items passed</p>
              <p className="text-sm text-gray-600">Test checklist complete</p>
            </div>
          </div>

          <div className={`flex items-start gap-3 p-3 rounded ${
            linksProvided ? 'bg-green-50' : 'bg-gray-50'
          }`}>
            {linksProvided ? (
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-gray-900">All 3 proof links provided</p>
              <p className="text-sm text-gray-600">
                Lovable, GitHub, and Deployment URLs
                {!linksProvided && (
                  <button
                    onClick={() => navigate('/prp/proof')}
                    className="ml-2 text-primary hover:underline"
                  >
                    → Go to Proof page
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Features */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Platform Features</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="p-3 bg-indigo-50 rounded">
            <p className="font-medium text-gray-900">✓ JD Analysis</p>
            <p className="text-gray-600">Skill extraction & scoring</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded">
            <p className="font-medium text-gray-900">✓ Company Intel</p>
            <p className="text-gray-600">Heuristic company insights</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded">
            <p className="font-medium text-gray-900">✓ Round Mapping</p>
            <p className="text-gray-600">Interview process timeline</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded">
            <p className="font-medium text-gray-900">✓ Interactive Skills</p>
            <p className="text-gray-600">Live score updates</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded">
            <p className="font-medium text-gray-900">✓ Export Tools</p>
            <p className="text-gray-600">Copy & download reports</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded">
            <p className="font-medium text-gray-900">✓ History Persistence</p>
            <p className="text-gray-600">localStorage integration</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center justify-between text-center">
        <button
          onClick={() => navigate('/prp/07-test')}
          className="text-primary hover:text-indigo-700 font-medium"
        >
          ← Test Checklist
        </button>
        <button
          onClick={() => navigate('/prp/proof')}
          className="text-primary hover:text-indigo-700 font-medium"
        >
          Proof Page →
        </button>
      </div>
    </div>
  );
}

export default Ship;
