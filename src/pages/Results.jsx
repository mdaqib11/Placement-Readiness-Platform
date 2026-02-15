import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAnalysisById, updateAnalysis } from '../utils/storage';
import { CheckCircle2, Calendar, Target, Copy, Download, Check, AlertCircle, Building2, TrendingUp, Users } from 'lucide-react';
import { formatPlanAsText, formatChecklistAsText, formatQuestionsAsText, formatFullReport, copyToClipboard, downloadAsFile } from '../utils/exportUtils';

function Results() {
  const [searchParams] = useSearchParams();
  const [analysis, setAnalysis] = useState(null);
  const [liveScore, setLiveScore] = useState(0);
  const [skillConfidence, setSkillConfidence] = useState({});
  const [copiedItem, setCopiedItem] = useState(null);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const data = getAnalysisById(id);
      if (data) {
        setAnalysis(data);
        
        // Initialize skill confidence map if not exists
        const initialConfidence = data.skillConfidenceMap || {};
        
        // Set all skills to 'practice' by default if not already set
        if (data.extractedSkills) {
          Object.values(data.extractedSkills).flat().forEach(skill => {
            if (!initialConfidence[skill]) {
              initialConfidence[skill] = 'practice';
            }
          });
        }
        
        setSkillConfidence(initialConfidence);
        setLiveScore(data.finalScore || data.currentReadinessScore || data.readinessScore || data.baseScore || 0);
      }
    }
  }, [searchParams]);

  const scrollToPlan = () => {
    const planSection = document.getElementById('day-plan-section');
    if (planSection) {
      planSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleSkillConfidence = (skill) => {
    const currentState = skillConfidence[skill] || 'practice';
    const newState = currentState === 'practice' ? 'know' : 'practice';
    
    const updatedConfidence = { ...skillConfidence, [skill]: newState };
    setSkillConfidence(updatedConfidence);
    
    // Calculate new score starting from baseScore (never changes)
    const baseScore = analysis.baseScore || analysis.readinessScore;
    let adjustment = 0;
    
    Object.values(updatedConfidence).forEach(state => {
      if (state === 'know') adjustment += 2;
      if (state === 'practice') adjustment -= 2;
    });
    
    const newScore = Math.max(0, Math.min(100, baseScore + adjustment));
    setLiveScore(newScore);
    
    // Save to localStorage (only finalScore changes, baseScore never changes)
    updateAnalysis(analysis.id, {
      skillConfidenceMap: updatedConfidence,
      finalScore: newScore
    });
  };

  const handleCopy = async (type) => {
    let text = '';
    switch (type) {
      case 'plan':
        text = formatPlanAsText(analysis.plan);
        break;
      case 'checklist':
        text = formatChecklistAsText(analysis.checklist);
        break;
      case 'questions':
        text = formatQuestionsAsText(analysis.questions);
        break;
    }
    
    await copyToClipboard(text);
    setCopiedItem(type);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleDownload = () => {
    const content = formatFullReport(analysis);
    const filename = `${analysis.company || 'Company'}_${analysis.role || 'Role'}_Analysis.txt`;
    downloadAsFile(content, filename);
  };

  if (!analysis) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No analysis found. Please analyze a job description first.</p>
      </div>
    );
  }

  const { company, role, extractedSkills, checklist, plan7Days, questions, companyIntel } = analysis;
  
  // Fallback for backward compatibility
  const plan = plan7Days || analysis.plan || {};
  
  // Get all skills as flat array
  const allSkills = Object.values(extractedSkills).flat();
  
  // Get weak skills for action box
  const weakSkills = allSkills.filter(skill => {
    const confidence = skillConfidence[skill] || 'practice';
    return confidence === 'practice';
  }).slice(0, 3);
  
  console.log('Debug - All skills:', allSkills);
  console.log('Debug - Skill confidence:', skillConfidence);
  console.log('Debug - Weak skills:', weakSkills);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {company || 'Company'} - {role || 'Role'}
          </h2>
          <p className="text-gray-600">Analysis generated on {new Date(analysis.createdAt).toLocaleDateString()}</p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-indigo-700 text-white rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Report
        </button>
      </div>

      {/* Live Readiness Score */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Live Readiness Score</h3>
        <div className="flex items-center gap-6">
          <div className="relative w-32 h-32">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="10" fill="none" />
              <circle
                cx="64" cy="64" r="56"
                stroke="hsl(245, 58%, 51%)"
                strokeWidth="10"
                fill="none"
                strokeDasharray={2 * Math.PI * 56}
                strokeDashoffset={2 * Math.PI * 56 - (liveScore / 100) * 2 * Math.PI * 56}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-bold text-gray-900">{liveScore}</span>
            </div>
          </div>
          <div>
            <p className="text-gray-700 mb-2">
              {liveScore >= 80 && 'Excellent! You\'re well-prepared for this role.'}
              {liveScore >= 60 && liveScore < 80 && 'Good progress! Focus on the preparation plan.'}
              {liveScore < 60 && 'Keep going! Follow the plan to improve your readiness.'}
            </p>
            <p className="text-sm text-gray-500">
              Mark skills as "I know this" to increase your score
            </p>
          </div>
        </div>
      </div>

      {/* Company Intel */}
      {companyIntel && company && (
        <div className="bg-white p-8 rounded-lg shadow mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              Company Intelligence
            </h3>
            <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              Demo Mode: Heuristically Generated
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-indigo-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-gray-600">Company Size</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{companyIntel.companySize}</p>
              <p className="text-xs text-gray-600 mt-1">
                {companyIntel.companySize === 'Enterprise' && '2000+ employees'}
                {companyIntel.companySize === 'Mid-size' && '200-2000 employees'}
                {companyIntel.companySize === 'Startup' && '<200 employees'}
              </p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-gray-600">Industry</span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{companyIntel.industry}</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-gray-600">Hiring Focus</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">{companyIntel.hiringFocus.title}</p>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h4 className="font-semibold text-gray-800 mb-3">Typical Hiring Focus</h4>
            <ul className="space-y-2">
              {companyIntel.hiringFocus.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Round Mapping */}
      {companyIntel && companyIntel.roundMapping && (
        <div className="bg-white p-8 rounded-lg shadow mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Interview Round Mapping</h3>
          <p className="text-sm text-gray-600 mb-6">
            Based on {companyIntel.companySize} company profile and detected skills
          </p>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            
            <div className="space-y-6">
              {companyIntel.roundMapping.map((round, idx) => (
                <div key={idx} className="relative pl-16">
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-2 w-5 h-5 rounded-full bg-primary border-4 border-white shadow"></div>
                  
                  <div className="bg-gray-50 p-5 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{round.round}</h4>
                      <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                        {round.duration}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{round.description}</p>
                    <div className="bg-white p-3 rounded border-l-4 border-primary">
                      <p className="text-xs font-medium text-gray-600 mb-1">Why this round matters:</p>
                      <p className="text-sm text-gray-700">{round.why}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Skills */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Key Skills Extracted - Self Assessment
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Click on each skill to mark your confidence level
        </p>
        <div className="space-y-4">
          {Object.keys(extractedSkills).map(category => (
            <div key={category}>
              <h4 className="font-medium text-gray-700 mb-2">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {extractedSkills[category].map(skill => {
                  const confidence = skillConfidence[skill] || 'practice';
                  const isKnown = confidence === 'know';
                  
                  return (
                    <button
                      key={skill}
                      onClick={() => toggleSkillConfidence(skill)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border-2 ${
                        isKnown
                          ? 'bg-green-50 text-green-700 border-green-300'
                          : 'bg-orange-50 text-orange-700 border-orange-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isKnown ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        {skill}
                        <span className="text-xs opacity-75">
                          {isKnown ? 'I know this' : 'Need practice'}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Round-wise Checklist */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            Round-wise Preparation Checklist
          </h3>
          <button
            onClick={() => handleCopy('checklist')}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {copiedItem === 'checklist' ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Checklist
              </>
            )}
          </button>
        </div>
        <div className="space-y-6">
          {Object.keys(checklist).map(round => (
            <div key={round}>
              <h4 className="font-semibold text-gray-800 mb-3">{round}</h4>
              <ul className="space-y-2">
                {checklist[round].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Plan */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            7-Day Preparation Plan
          </h3>
          <button
            onClick={() => handleCopy('plan')}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {copiedItem === 'plan' ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Plan
              </>
            )}
          </button>
        </div>
        <div className="space-y-4">
          {Object.keys(plan).map(day => (
            <div key={day} className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-gray-800 mb-2">{day}</h4>
              <ul className="space-y-1">
                {plan[day].map((task, idx) => (
                  <li key={idx} className="text-gray-700 text-sm">• {task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Questions */}
      <div className="bg-white p-8 rounded-lg shadow mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">
            10 Likely Interview Questions
          </h3>
          <button
            onClick={() => handleCopy('questions')}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {copiedItem === 'questions' ? (
              <>
                <Check className="w-4 h-4 text-green-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Questions
              </>
            )}
          </button>
        </div>
        <ol className="space-y-3">
          {questions.map((question, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="font-semibold text-primary">{idx + 1}.</span>
              <span className="text-gray-700">{question}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Action Next Box */}
      {weakSkills.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-lg border-2 border-primary">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Action Next</h3>
          <div className="space-y-3">
            <div>
              <p className="text-gray-700 font-medium mb-2">Top skills needing practice:</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {weakSkills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-gray-900 font-semibold mb-2">Suggested Next Steps:</p>
              <ul className="space-y-2 text-gray-700">
                <li>• Start Day 1 plan now - Review basics and core CS concepts</li>
                <li>• Focus on {weakSkills[0]} - Practice problems and review documentation</li>
                <li>• Set aside 2-3 hours daily for focused preparation</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Results;
