import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Link as LinkIcon, Edit3, Sparkles, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import useJobStore from '../store/useJobStore';
import { useNavigate, Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const JobInput = () => {
  const [mode, setMode] = useState('url'); // 'url' or 'manual'
  const [url, setUrl] = useState('');
  const [manualData, setManualData] = useState({ title: '', company: '', description: '' });
  
  const { scrapeJob, addManualJob, isLoading, error } = useJobStore();
  const navigate = useNavigate();

  const handleScrape = async (e) => {
    e.preventDefault();
    if (!url) return;
    try {
      await scrapeJob(url);
      navigate('/resume-builder');
    } catch (err) {
      // Error is handled by store, shown in UI
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!manualData.description) return;
    try {
      await addManualJob(manualData);
      navigate('/resume-builder');
    } catch (err) {
      // Error handled
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col items-center pb-12 px-4 w-full">
        <div className="w-full max-w-2xl flex justify-start mb-6">
          <Link to="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-medium text-sm bg-white px-4 py-2 rounded-lg border border-gray-100 shadow-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Optimize Your Resume</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Paste a job link or enter the description manually. Our AI will analyze the requirements and help you tailor your resume for a perfect ATS match.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
      >
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setMode('url')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${mode === 'url' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
            <LinkIcon className="w-4 h-4" />
            Paste URL
          </button>
          <button
            onClick={() => setMode('manual')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${mode === 'manual' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
            <Edit3 className="w-4 h-4" />
            Manual Entry
          </button>
        </div>

        <div className="p-8">
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}

          {mode === 'url' ? (
            <form onSubmit={handleScrape} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job URL</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LinkIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://linkedin.com/jobs/view/..."
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-shadow text-gray-900"
                    required
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">We support LinkedIn, Indeed, Glassdoor, and most company sites.</p>
              </div>
              <button
                type="submit"
                disabled={isLoading || !url}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-3.5 px-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Auto-Analyze Job
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Title (Optional)</label>
                  <input
                    type="text"
                    value={manualData.title}
                    onChange={(e) => setManualData({...manualData, title: e.target.value})}
                    placeholder="e.g. Senior Frontend Engineer"
                    className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-shadow text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company (Optional)</label>
                  <input
                    type="text"
                    value={manualData.company}
                    onChange={(e) => setManualData({...manualData, company: e.target.value})}
                    placeholder="e.g. Google"
                    className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-shadow text-gray-900"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                <textarea
                  value={manualData.description}
                  onChange={(e) => setManualData({...manualData, description: e.target.value})}
                  rows="6"
                  placeholder="Paste the full job description here..."
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-shadow text-gray-900 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || manualData.description.length < 20}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-3.5 px-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Continue to Builder
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
    </DashboardLayout>
  );
};

export default JobInput;
