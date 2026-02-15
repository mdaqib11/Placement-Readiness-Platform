import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, AlertTriangle, Info, RotateCcw } from 'lucide-react';
import { TEST_ITEMS, getChecklist, updateChecklistItem, resetChecklist, getChecklistProgress } from '../utils/testChecklist';

function TestChecklist() {
  const navigate = useNavigate();
  const [checklist, setChecklist] = useState({});
  const [progress, setProgress] = useState({ passed: 0, total: 10, isComplete: false });

  useEffect(() => {
    loadChecklist();
  }, []);

  const loadChecklist = () => {
    const data = getChecklist();
    setChecklist(data);
    setProgress(getChecklistProgress());
  };

  const handleToggle = (itemId) => {
    const newChecklist = updateChecklistItem(itemId, !checklist[itemId]);
    setChecklist(newChecklist);
    setProgress(getChecklistProgress());
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the checklist? This will uncheck all items.')) {
      resetChecklist();
      loadChecklist();
    }
  };

  const handleProceedToShip = () => {
    if (progress.isComplete) {
      navigate('/prp/08-ship');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Test Checklist</h2>
      <p className="text-gray-600 mb-8">Verify all features before shipping</p>

      {/* Progress Summary */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Tests Passed: {progress.passed} / {progress.total}
            </h3>
            {!progress.isComplete && (
              <div className="flex items-center gap-2 mt-2 text-orange-600">
                <AlertTriangle className="w-5 h-5" />
                <p className="font-medium">Fix issues before shipping.</p>
              </div>
            )}
            {progress.isComplete && (
              <div className="flex items-center gap-2 mt-2 text-green-600">
                <CheckCircle2 className="w-5 h-5" />
                <p className="font-medium">All tests passed! Ready to ship.</p>
              </div>
            )}
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Checklist
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              progress.isComplete ? 'bg-green-600' : 'bg-primary'
            }`}
            style={{ width: `${(progress.passed / progress.total) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Test Items */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Test Items</h3>
        <div className="space-y-4">
          {TEST_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`p-4 border-2 rounded-lg transition-all ${
                checklist[item.id]
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleToggle(item.id)}
                  className="mt-1 flex-shrink-0"
                >
                  {checklist[item.id] ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <div className="w-6 h-6 border-2 border-gray-300 rounded hover:border-primary transition-colors"></div>
                  )}
                </button>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-500">
                      Test {index + 1}
                    </span>
                  </div>
                  <p
                    className={`font-medium mb-2 ${
                      checklist[item.id] ? 'text-green-900 line-through' : 'text-gray-900'
                    }`}
                  >
                    {item.label}
                  </p>
                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                    <p>{item.hint}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">
              {progress.isComplete
                ? 'All tests passed! You can proceed to ship.'
                : `Complete ${progress.total - progress.passed} more test${progress.total - progress.passed !== 1 ? 's' : ''} to unlock shipping.`}
            </p>
          </div>
          <button
            onClick={handleProceedToShip}
            disabled={!progress.isComplete}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              progress.isComplete
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {progress.isComplete ? 'Proceed to Ship →' : '🔒 Locked - Complete Tests'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TestChecklist;
