import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory, deleteAnalysis } from '../utils/storage';
import { Trash2, Eye } from 'lucide-react';

function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    setHistory(getHistory());
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this analysis?')) {
      deleteAnalysis(id);
      loadHistory();
    }
  };

  const handleView = (id) => {
    navigate(`/dashboard/results?id=${id}`);
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No Analysis History</h2>
        <p className="text-gray-600 mb-6">Start by analyzing a job description</p>
        <button
          onClick={() => navigate('/dashboard/analyze')}
          className="bg-primary hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          Analyze Job Description
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Analysis History</h2>

      <div className="space-y-4">
        {history.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {item.company || 'Company'} - {item.role || 'Role'}
                  </h3>
                  <span className="px-3 py-1 bg-indigo-50 text-primary rounded-full text-sm font-medium">
                    Score: {item.readinessScore}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Analyzed on {new Date(item.createdAt).toLocaleDateString()} at{' '}
                  {new Date(item.createdAt).toLocaleTimeString()}
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(item.extractedSkills).slice(0, 3).map(category => (
                    <span
                      key={category}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {category}: {item.extractedSkills[category].length} skills
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                <button
                  onClick={() => handleView(item.id)}
                  className="p-2 text-primary hover:bg-indigo-50 rounded-lg transition-colors"
                  title="View Details"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
