// localStorage utilities for history management

const HISTORY_KEY = 'placement_analysis_history';

export function saveAnalysis(analysisData) {
  const history = getHistory();
  const entry = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    company: analysisData.company || '',
    role: analysisData.role || '',
    jdText: analysisData.jdText || '',
    extractedSkills: analysisData.extractedSkills || {},
    roundMapping: analysisData.companyIntel?.roundMapping || [],
    checklist: analysisData.checklist || {},
    plan7Days: analysisData.plan || {},
    questions: analysisData.questions || [],
    baseScore: analysisData.baseScore || analysisData.readinessScore || 0,
    finalScore: analysisData.finalScore || analysisData.readinessScore || 0,
    skillConfidenceMap: analysisData.skillConfidenceMap || {},
    companyIntel: analysisData.companyIntel || null,
    readinessScore: analysisData.readinessScore || 0,
    updatedAt: analysisData.updatedAt || new Date().toISOString()
  };
  history.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  return entry;
}

export function updateAnalysis(id, updates) {
  const history = getHistory();
  const index = history.findIndex(item => item.id === id);
  if (index !== -1) {
    history[index] = { 
      ...history[index], 
      ...updates,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return history[index];
  }
  return null;
}

export function getHistory() {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];
    
    // Filter out corrupted entries
    const valid = parsed.filter(entry => {
      try {
        return entry && 
               typeof entry.id === 'string' &&
               typeof entry.jdText === 'string' &&
               entry.jdText.length > 0;
      } catch (e) {
        console.warn('Skipping corrupted entry:', e);
        return false;
      }
    });
    
    return valid;
  } catch (error) {
    console.error('Error reading history:', error);
    return [];
  }
}

export function getAnalysisById(id) {
  const history = getHistory();
  return history.find(item => item.id === id);
}

export function deleteAnalysis(id) {
  const history = getHistory();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
