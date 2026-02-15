import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { extractSkills, generateChecklist, generate7DayPlan, generateQuestions, calculateReadinessScore } from '../utils/skillExtractor';
import { generateCompanyIntel } from '../utils/companyIntel';
import { saveAnalysis } from '../utils/storage';

function Analyze() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    jdText: ''
  });
  const [showWarning, setShowWarning] = useState(false);

  const handleJDChange = (e) => {
    const text = e.target.value;
    setFormData({ ...formData, jdText: text });
    setShowWarning(text.length > 0 && text.length < 200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.jdText.length < 200) {
      setShowWarning(true);
      return;
    }
    
    // Extract skills and generate analysis
    const extractedSkills = extractSkills(formData.jdText);
    const checklist = generateChecklist(extractedSkills);
    const plan = generate7DayPlan(extractedSkills);
    const questions = generateQuestions(extractedSkills);
    const baseScore = calculateReadinessScore(
      formData.jdText,
      formData.company,
      formData.role,
      extractedSkills
    );
    
    // Generate company intel
    const companyIntel = generateCompanyIntel(
      formData.company,
      formData.jdText,
      extractedSkills
    );

    // Save to history with standardized schema
    const analysis = {
      company: formData.company || '',
      role: formData.role || '',
      jdText: formData.jdText,
      extractedSkills,
      checklist,
      plan,
      questions,
      readinessScore: baseScore,
      baseScore: baseScore,
      finalScore: baseScore,
      companyIntel,
      skillConfidenceMap: {},
      updatedAt: new Date().toISOString()
    };
    
    const saved = saveAnalysis(analysis);
    
    // Navigate to results with the analysis ID
    navigate(`/dashboard/results?id=${saved.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Analyze Job Description</h2>
      <p className="text-gray-600 mb-8">Enter job details to get personalized preparation insights</p>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Name
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="e.g., Google, Microsoft"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Role
          </label>
          <input
            type="text"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="e.g., Software Engineer, Frontend Developer"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Description <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.jdText}
            onChange={handleJDChange}
            required
            minLength={200}
            rows={12}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Paste the complete job description here... (minimum 200 characters)"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-gray-500">
              {formData.jdText.length} characters
              {formData.jdText.length > 800 && ' ✓ Detailed JD (+10 score)'}
            </p>
            {showWarning && (
              <p className="text-sm text-orange-600 font-medium">
                ⚠️ This JD is too short to analyze deeply. Paste full JD for better output.
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={!formData.jdText.trim() || formData.jdText.length < 200}
          className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Analyze & Generate Plan
        </button>
      </form>
    </div>
  );
}

export default Analyze;
