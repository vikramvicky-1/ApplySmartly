import { create } from 'zustand';
import { axiosInstance } from '../lib/axios';
import { calculateLocalATS } from '../lib/ats';

const useResumeStore = create((set, get) => ({
  resume: {
    personalInfo: { name: '', email: '', phone: '', linkedin: '', github: '', portfolio: '' },
    summary: '',
    skills: { languages: [], frontend: [], backend: [], tools: [], softSkills: [] },
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    awards: [],
    languages: [],
    interests: []
  },
  workingResume: null, 
  resumeId: null,
  isSaving: false,
  isOptimizing: false,
  atsScore: 0,
  previousAtsScore: null,
  initialJobAtsScore: null,
  potentialAtsScore: null,
  atsDetails: null,
  proposedData: null,
  undoHistory: [], // Array of { section, data }

  // New helper to sync ATS in real-time
  syncATS: (forceData = null, forceJob = null, isPreview = false) => {
    const { workingResume } = get();
    const dataToUse = forceData || workingResume;
    const activeJob = forceJob || JSON.parse(localStorage.getItem('activeJob') || 'null');
    
    if (dataToUse && activeJob) {
      const result = calculateLocalATS(dataToUse, activeJob);
      
      if (isPreview) {
        set({ potentialAtsScore: result.score });
        return result;
      }

      // If we don't have an initial score for this job session yet, set it
      const { initialJobAtsScore } = get();
      const newState = {
        previousAtsScore: get().atsScore,
        atsScore: result.score,
        atsDetails: result.details,
        potentialAtsScore: null
      };
      
      if (initialJobAtsScore === null) {
        newState.initialJobAtsScore = result.score;
      }

      set(newState);
      return result;
    }
    return null;
  },

  persistWorkingResume: (jobId, data) => {
    if (!jobId || !data) return;
    const resumeId = get().resumeId;
    localStorage.setItem(`working_${resumeId}_${jobId}`, JSON.stringify(data));
  },

  fetchLatestResume: async () => {
    try {
      const res = await axiosInstance.get(`/resume`);
      if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
        // Take the latest (backend sorts by updatedAt: -1)
        const resumeDoc = res.data.data[0];
        const resumeData = resumeDoc.data || resumeDoc; // Handle potential nesting
        
        set({ 
          resume: resumeData, 
          resumeId: resumeDoc._id,
          atsScore: resumeDoc.atsScore || 0,
          initialJobAtsScore: null
        });
        
        const currentJobId = localStorage.getItem('activeJobId');
        let workingData = JSON.parse(JSON.stringify(resumeData));

        if (currentJobId) {
          const stored = localStorage.getItem(`working_${resumeDoc._id}_${currentJobId}`);
          if (stored && stored !== "undefined" && stored !== "null") {
            try {
              workingData = JSON.parse(stored);
            } catch (e) {
              console.warn("Stored resume corrupt, using original");
            }
          }
        }
        
        set({ workingResume: workingData });
        
        // Immediate ATS sync if job is present
        const activeJob = JSON.parse(localStorage.getItem('activeJob') || 'null');
        if (activeJob) {
          get().syncATS(workingData, activeJob);
        }
      }
    } catch (err) {
      console.error("Fetch latest resume error", err);
    }
  },
  
  uploadAndParse: async (file) => {
    set({ isSaving: true });
    try {
      const formData = new FormData();
      formData.append('resume', file);
      
      const res = await axiosInstance.post(`/resume/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (res.data.success) {
        const resumeDoc = res.data.data;
        const resumeData = resumeDoc.data || resumeDoc;
        
        set({ 
          resume: resumeData, 
          resumeId: resumeDoc._id,
          workingResume: JSON.parse(JSON.stringify(resumeData)),
          atsScore: resumeDoc.atsScore || 0,
          initialJobAtsScore: null
        });
        
        const activeJob = JSON.parse(localStorage.getItem('activeJob') || 'null');
        if (activeJob) {
          get().syncATS(resumeData, activeJob);
        }
        return { success: true };
      }
      return { success: false, message: res.data.message };
    } catch (err) {
      console.error("Upload Error:", err);
      return { success: false, message: err.response?.data?.message || "Upload failed" };
    } finally {
      set({ isSaving: false });
    }
  },

  updateResumeField: (section, field, value, index = null) => {
    const { workingResume, resumeId } = get();
    if (!workingResume) return;

    const newWorking = { ...workingResume };
    
    if (index !== null) {
      newWorking[section][index][field] = value;
    } else if (field) {
      newWorking[section][field] = value;
    } else {
      newWorking[section] = value;
    }

    set({ workingResume: newWorking });
    get().syncATS(); // Update ATS in real-time

    const currentJobId = localStorage.getItem('activeJobId');
    if (currentJobId && resumeId) {
      localStorage.setItem(`working_${resumeId}_${currentJobId}`, JSON.stringify(newWorking));
    }
  },

  saveResume: async (jobId) => {
    const { workingResume, resumeId } = get();
    if (!resumeId) return;

    set({ isSaving: true });
    try {
      const res = await axiosInstance.post(`/resume`, {
        resumeId,
        data: workingResume,
        jobId
      });
      
      if (res.data.success) {
        set({ 
          resume: res.data.data.data, 
          atsScore: res.data.data.atsScore,
          atsDetails: res.data.data.atsDetails
        });
      }
    } catch (err) {
      console.error("Save resume error", err);
    } finally {
      set({ isSaving: false });
    }
  },

  requestOptimization: async (jobId) => {
    const { resumeId } = get();
    if (!resumeId || !jobId) return;

    set({ isOptimizing: true, proposedData: null });
    try {
      const res = await axiosInstance.post(`/resume/optimize`, {
        resumeId,
        jobId
      });

      if (res.data.success) {
        set({ 
          proposedData: res.data.proposed,
          previousAtsScore: get().atsScore
        });
      }
    } catch (err) {
      console.error("Optimization error", err);
    } finally {
      set({ isOptimizing: false });
    }
  },

  acceptAllChanges: () => {
    const { workingResume, proposedData, resumeId } = get();
    if (!proposedData || !workingResume) return;

    const beforeChange = JSON.parse(JSON.stringify(workingResume));
    let newWorking = { ...workingResume };
    
    // Merge all proposed data
    Object.keys(proposedData).forEach(key => {
      newWorking[key] = proposedData[key];
    });

    set({
      undoHistory: [...get().undoHistory, { section: 'all', data: beforeChange }],
      workingResume: newWorking,
      proposedData: null
    });

    get().syncATS();
  },

  acceptSection: (sectionKey) => {
    const { workingResume, proposedData, resumeId } = get();
    if (!proposedData || !workingResume || !proposedData[sectionKey]) return;

    const beforeChange = JSON.parse(JSON.stringify(workingResume));
    const newWorking = { ...workingResume, [sectionKey]: proposedData[sectionKey] };

    const newProposed = { ...proposedData };
    delete newProposed[sectionKey];

    set(state => ({
      undoHistory: [...state.undoHistory, { section: sectionKey, data: beforeChange[sectionKey] }],
      workingResume: newWorking,
      proposedData: Object.keys(newProposed).length > 0 ? newProposed : null
    }));

    get().syncATS();
    
    // Persist session
    const currentJobId = localStorage.getItem('activeJobId');
    if (currentJobId && resumeId) {
      localStorage.setItem(`working_${resumeId}_${currentJobId}`, JSON.stringify(newWorking));
    }
  },

  undoSectionChange: (sectionKey) => {
    const { workingResume, undoHistory, resumeId } = get();
    if (undoHistory.length === 0) return;

    // Find the last history item for this specific section
    const idx = [...undoHistory].reverse().findIndex(h => h.section === sectionKey);
    if (idx === -1) return;

    const actualIdx = undoHistory.length - 1 - idx;
    const historyItem = undoHistory[actualIdx];

    const newWorking = { ...workingResume, [sectionKey]: historyItem.data };
    const newHistory = [...undoHistory];
    newHistory.splice(actualIdx, 1);

    set({ 
      workingResume: newWorking,
      undoHistory: newHistory
    });

    get().syncATS();

    const currentJobId = localStorage.getItem('activeJobId');
    if (currentJobId && resumeId) {
      localStorage.setItem(`working_${resumeId}_${currentJobId}`, JSON.stringify(newWorking));
    }
  },

  resetToOriginal: () => {
    const { resume, resumeId } = get();
    set({ workingResume: JSON.parse(JSON.stringify(resume || {})), undoHistory: [] });
    get().syncATS();
    
    const currentJobId = localStorage.getItem('activeJobId');
    if (currentJobId && resumeId) {
      localStorage.removeItem(`working_${resumeId}_${currentJobId}`);
    }
  }
}));

export default useResumeStore;
