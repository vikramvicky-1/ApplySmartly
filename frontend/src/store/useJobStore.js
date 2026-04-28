import { create } from 'zustand';
import { axiosInstance } from '../lib/axios';

const useJobStore = create((set) => ({
  job: null,
  isLoading: false,
  error: null,
  
  scrapeJob: async (url) => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.post('/job/scrape', { url });
      const jobData = res.data.data;
      localStorage.setItem('activeJobId', jobData._id);
      localStorage.setItem('activeJob', JSON.stringify(jobData));
      set({ job: jobData, isLoading: false, error: null });
      return res.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      set({ error: errorMsg, isLoading: false });
      throw new Error(errorMsg);
    }
  },

  addManualJob: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.post('/job/manual', data);
      const jobData = res.data.data;
      localStorage.setItem('activeJobId', jobData._id);
      localStorage.setItem('activeJob', JSON.stringify(jobData));
      set({ job: jobData, isLoading: false, error: null });
      return res.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      set({ error: errorMsg, isLoading: false });
      throw new Error(errorMsg);
    }
  },

  loadStoredJob: () => {
    const stored = localStorage.getItem('activeJob');
    if (stored) {
      try {
        set({ job: JSON.parse(stored) });
      } catch (e) {
        localStorage.removeItem('activeJob');
      }
    }
  },

  clearJob: () => {
    localStorage.removeItem('activeJobId');
    localStorage.removeItem('activeJob');
    set({ job: null, error: null });
  }
}));

// Initialize store if job is in localStorage
useJobStore.getState().loadStoredJob();

export default useJobStore;
