import React, { useEffect, useRef, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import useResumeStore from '../store/useResumeStore';
import useJobStore from '../store/useJobStore';
import ATSMeter from '../components/Resume/ATSMeter';
import { Download, ArrowLeft, Wand2, CheckSquare, XSquare, Plus, Undo2, RotateCcw } from 'lucide-react';
import useAuthStore from '../store/auth.store';
import DashboardLayout from '../components/DashboardLayout';
import Onboarding from './Onboarding';
import { axiosInstance } from '../lib/axios';

const ResumeBuilder = () => {
  const { 
    resume, 
    workingResume, 
    resumeId, 
    fetchLatestResume, 
    updateResumeField, 
    atsScore, 
    previousAtsScore, 
    initialJobAtsScore,
    potentialAtsScore,
    atsDetails, 
    requestOptimization, 
    isOptimizing, 
    proposedData, 
    acceptSection, 
    acceptAllChanges,
    undoHistory, 
    undoSectionChange,
    syncATS,
    resetToOriginal
  } = useResumeStore();
  
  const { job } = useJobStore();
  const { user } = useAuthStore();
  const [isDownloading, setIsDownloading] = useState(false);
  const pdfRef = useRef(null);

  // Safety: If data is completely missing and we're not loading, don't crash
  const isDataMissing = !resume && !workingResume && !resumeId;

  useEffect(() => {
    // Set active jobId in localStorage for store persistence
    if (job?._id) {
      localStorage.setItem('activeJobId', job._id);
    }
  }, [job]);

  useEffect(() => {
    if (!resumeId && user?.resumes?.length > 0) {
      fetchLatestResume();
    }
  }, [resumeId, user, fetchLatestResume]);

  useEffect(() => {
    if (proposedData && job) {
      // Calculate potential score (dry run)
      syncATS(proposedData, null, true);
    } else if (workingResume && job) {
      syncATS();
    }
  }, [workingResume, proposedData, job, syncATS]);

  if (user && (!user.resumes || user.resumes.length === 0)) {
    return <Navigate to="/upload-resume" />;
  }

  // If workingResume isn't loaded yet, show skeleton/loading
  if ((!workingResume || !workingResume.personalInfo) && resumeId) {
    return (
      <DashboardLayout>
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="font-bold text-gray-500 animate-pulse tracking-tight">Syncing Your Workspace...</p>
        </div>
      </DashboardLayout>
    );
  }

  // Helper for direct property edits (not used by AI, but for manual tweaks)
  const handleManualEdit = (section, field, value, index = null) => {
    updateResumeField(section, field, value, index);
  };

  const handleAutoResize = (e) => {
    e.target.style.height = 'auto';
    e.target.style.height = e.target.scrollHeight + 'px';
  };

  const handleDownload = async () => {
    if (!pdfRef.current) return;
    setIsDownloading(true);
    try {
      const html = pdfRef.current.innerHTML;
      
      const fileName = `${(currentData?.personalInfo?.name || 'Resume').replace(/\s+/g, '_')}_${(job?.company || 'Company').replace(/\s+/g, '_')}.pdf`;

      // Request PDF as a blob directly from backend to avoid CORS/0-byte issues
      const res = await axiosInstance.post(`/resume/pdf-generate`, {
        html,
        download: true,
        filename: fileName
      }, {
        responseType: 'blob' // CRITICAL: Treat response as binary data
      });

      // Create a local URL for the blob and trigger download
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF Download error", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const currentData = workingResume || resume;

  // Filter skills data
  const getSkillsObject = (skillsData) => {
    if (!skillsData) return {};
    if (Array.isArray(skillsData)) return { 'Core Skills': skillsData };
    return skillsData;
  };

  const categories = getSkillsObject(currentData?.skills || {});
  const filledCategories = Object.entries(categories).filter(([_, items]) => items && items.length > 0);
  
  const proposedSkills = proposedData?.skills ? getSkillsObject(proposedData.skills) : null;
  const filledProposed = proposedSkills ? Object.entries(proposedSkills).filter(([_, items]) => items && items.length > 0) : [];

  const categoryLabel = (key) => {
    const map = { 
      languages: 'Programming Languages', 
      frontend: 'Frontend Development', 
      backend: 'Backend Development', 
      tools: 'Tools & Platforms', 
      softSkills: 'Soft Skills', 
      'Core Skills': 'Core Skills' 
    };
    
    if (map[key]) return map[key];
    
    // Dynamic conversion: ToolsAndMethodologies -> Tools And Methodologies
    // Then handle common lowercase words like 'and', 'with', '&'
    return key
      .replace(/([A-Z])/g, ' $1') // Insert space before capitals
      .trim()
      .replace(/\bAnd\b/g, 'and')
      .replace(/\bWith\b/g, 'with')
      .replace(/\bOf\b/g, 'of')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
      .replace('And', 'and'); // double check 'and'
  };

  const renderWithBolds = (text) => {
    if (!text) return text;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return <strong key={index} className="font-extrabold text-gray-900 inline-block px-1 bg-white/50 rounded shadow-xs">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col relative">
      {/* Top Banner */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm flex flex-col">
        <div className="px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link to="/job-input" className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-bold">
              <ArrowLeft className="w-5 h-5" /> Back
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <div>
              <h1 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                Resume Editor <span className="text-xs px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100 font-black uppercase tracking-widest">Draft</span>
              </h1>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            {undoHistory.length > 0 && (
              <button onClick={resetToOriginal} title="Reset to My Resume" className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-all border border-red-100">
                <RotateCcw className="w-5 h-5" />
              </button>
            )}
            
            <button 
              onClick={() => requestOptimization(job?._id)}
              disabled={isOptimizing || !job}
              className="flex items-center gap-2 bg-linear-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white px-6 py-2.5 rounded-xl font-black shadow-lg shadow-indigo-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
            >
              {isOptimizing ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Wand2 className="w-5 h-5" />} Tailor with AI
            </button>
            
            <button 
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-xl font-black shadow-lg transition-all disabled:opacity-50"
            >
              {isDownloading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Download className="w-4 h-4" />} Download PDF
            </button>
          </div>
        </div>
        {/* Job Content Metadata Bar */}
        <div className="px-8 pb-3 flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest pl-[120px]">
          <span className="text-indigo-600">{job?.title || 'Target Role'}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>{job?.company || 'Company'}</span>
          {job?.location && (
            <>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <span>{job?.location}</span>
            </>
          )}
        </div>
      </div>

      {/* AI Optimization HUD */}
      {proposedData && (
        <div className="mx-8 mt-6 p-5 bg-indigo-50 border border-indigo-200 rounded-2xl shadow-sm flex justify-between items-center animate-in fade-in slide-in-from-top-4 duration-500">
          <div>
            <h3 className="font-extrabold text-indigo-900 flex items-center gap-2 text-lg">
              <Wand2 className="w-5 h-5 text-indigo-600" /> AI Optimization Preview
            </h3>
            <p className="text-sm text-indigo-700 mt-1 font-medium">Review highlights. Once accepted, they become your working draft for this job.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={acceptAllChanges} className="flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-[0_4px_12px_rgba(22,163,74,0.3)] font-bold text-sm">
              <CheckSquare className="w-5 h-5" /> Accept All Changes
            </button>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* PDF Canvas Sidebar (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-12 flex justify-center pb-32">
          <div 
            ref={pdfRef}
            className="bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] w-[850px] min-h-[1123px] p-16 font-sans border border-gray-100 flex flex-col gap-6 relative"
          >
            
            {/* PERSONAL INFO (Always Original) */}
            <div className="text-center border-b-2 border-gray-200 pb-5">
              <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tight text-center">{currentData.personalInfo?.name || 'NAME REDACTED'}</h1>
              <div className="flex justify-center flex-wrap gap-1 mt-3 text-sm text-gray-600 font-medium">
                {[
                  currentData.personalInfo?.email,
                  currentData.personalInfo?.phone,
                  currentData.personalInfo?.linkedin,
                  currentData.personalInfo?.github,
                  currentData.personalInfo?.portfolio
                ].filter(Boolean).map((item, i) => (
                  <span key={i} className="flex items-center">
                    {i > 0 && <span className="text-gray-300 mx-2">|</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* SUMMARY */}
            <div className="relative group/sec">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-1 mb-3">Professional Summary</h3>
              {proposedData?.summary ? (
                <div className="flex flex-col gap-3">
                  <div className="p-3 bg-red-50/30 border border-red-100 rounded-lg relative">
                    <p className="text-xs leading-relaxed text-red-700 line-through opacity-60">{renderWithBolds(currentData.summary)}</p>
                    <span className="absolute -top-2 left-2 px-1.5 py-0.5 bg-red-100 text-red-600 text-[8px] font-black uppercase rounded">Original</span>
                  </div>
                  <div className="bg-green-50/50 border-2 border-dashed border-green-500/30 rounded-xl p-4 group relative shadow-sm">
                    <p className="text-sm leading-relaxed text-gray-900 font-bold">{renderWithBolds(proposedData.summary)}</p>
                    <span className="absolute -top-2 left-2 px-1.5 py-0.5 bg-green-500 text-white text-[8px] font-black uppercase rounded shadow-sm">AI Suggested Optimization</span>
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all z-10 scale-90 group-hover:scale-100">
                      <button onClick={() => acceptSection('summary')} title="Accept Suggestion" className="bg-green-500 text-white rounded-lg p-2 shadow-lg hover:bg-green-600 transform hover:scale-110 transition-all focus:ring-2 ring-green-200"><CheckSquare className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative group">
                  <textarea
                    value={currentData.summary || ''}
                    onChange={(e) => { handleManualEdit('summary', null, e.target.value); handleAutoResize(e); }}
                    onFocus={handleAutoResize}
                    className="w-full text-sm leading-relaxed whitespace-pre-wrap outline-none resize-none overflow-hidden hover:bg-gray-50 focus:bg-gray-50 transition-colors rounded p-1 -ml-1 text-gray-700 font-medium"
                    rows="3"
                  />
                  {undoHistory.some(h => h.section === 'summary') && (
                    <button onClick={() => undoSectionChange('summary')} className="absolute top-0 right-0 p-1 text-indigo-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all" title="Undo AI Change"><Undo2 className="w-4 h-4" /></button>
                  )}
                </div>
              )}
            </div>

            {/* SKILLS */}
            <div className="relative group/sec">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-1 mb-3">Technical Skills</h3>
              {proposedData?.skills ? (
                <div className="flex flex-col gap-3">
                  <div className="p-3 bg-red-50/30 border border-red-100 rounded-lg opacity-60">
                    {filledCategories.map(([key, items]) => (
                      <div key={key} className="text-[11px] text-red-700 line-through">
                        <span className="font-bold">{categoryLabel(key)}: </span>{items.join(' · ')}
                      </div>
                    ))}
                  </div>
                  <div className="bg-green-50/50 border-2 border-dashed border-green-500/30 rounded-xl p-4 relative group shadow-sm">
                    <span className="absolute -top-2 left-2 px-1.5 py-0.5 bg-green-500 text-white text-[8px] font-black uppercase rounded shadow-sm">Optimized Skills Matrix</span>
                    {filledProposed.map(([key, items]) => (
                      <div key={key} className="mb-2 last:mb-0">
                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{categoryLabel(key)}: </span>
                        <span className="text-sm text-gray-900 font-bold wrap-break-word whitespace-normal leading-relaxed">{items.join(' · ')}</span>
                      </div>
                    ))}
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all z-10 scale-90 group-hover:scale-100">
                       <button onClick={() => acceptSection('skills')} title="Accept Suggestion" className="bg-green-500 text-white rounded-lg p-2 shadow-lg hover:bg-green-600 transform hover:scale-110 transition-all"><CheckSquare className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3 relative group">
                  {filledCategories.map(([key, items]) => (
                    <div key={key} className="group/skill relative mb-2">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">{categoryLabel(key)}</span>
                      <p className="text-sm text-gray-800 font-semibold wrap-break-word whitespace-normal leading-relaxed">
                        {items.join(' · ')}
                      </p>
                    </div>
                  ))}
                  {undoHistory.some(h => h.section === 'skills') && (
                    <button onClick={() => undoSectionChange('skills')} className="absolute top-0 right-0 p-1 text-indigo-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all" title="Undo AI Change"><Undo2 className="w-4 h-4" /></button>
                  )}
                </div>
              )}
            </div>

            {/* EXPERIENCE */}
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-1 mb-4">Experience</h3>
              {currentData.experience?.map((exp, idx) => {
                const isProposed = proposedData?.experience && proposedData.experience[idx];
                const proposedExp = isProposed ? proposedData.experience[idx] : null;

                return (
                  <div key={idx} className="mb-8 relative group/exp">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <input
                        type="text"
                        value={exp.title || exp.role}
                        onChange={(e) => handleManualEdit('experience', 'title', e.target.value, idx)}
                        className="font-black text-gray-900 text-[15px] tracking-tight bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1 -ml-1 w-full"
                        placeholder="Job Title"
                      />
                      <span className="text-[11px] text-gray-400 font-black uppercase tracking-widest whitespace-nowrap ml-2">{exp.startDate} — {exp.endDate || 'Present'}</span>
                    </div>
                    <div className="flex justify-between items-baseline mb-3">
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => handleManualEdit('experience', 'company', e.target.value, idx)}
                        className="text-indigo-600 text-sm font-bold uppercase tracking-tight bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1 -ml-1 w-full"
                        placeholder="Company"
                      />
                      <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest whitespace-nowrap ml-2">{exp.location}</span>
                    </div>

                    {isProposed && proposedExp.description !== exp.description ? (
                      <div className="flex flex-col gap-3">
                        <div className="p-3 bg-red-50/30 border border-red-100 rounded-lg relative">
                          <p className="text-xs leading-relaxed text-red-700 line-through opacity-60 whitespace-pre-wrap">{renderWithBolds(exp.description)}</p>
                          <span className="absolute -top-2 left-2 px-1.5 py-0.5 bg-red-100 text-red-600 text-[8px] font-black uppercase rounded">Original bullets</span>
                        </div>
                        <div className="bg-green-50/50 border-2 border-dashed border-green-500/30 rounded-xl p-4 relative group shadow-sm">
                          <p className="text-sm leading-relaxed text-gray-900 font-bold whitespace-pre-wrap">{renderWithBolds(proposedExp.description)}</p>
                          <span className="absolute -top-2 left-2 px-1.5 py-0.5 bg-green-500 text-white text-[8px] font-black uppercase rounded shadow-sm">AI Enhanced & Keywords Added</span>
                          <div className="absolute -right-3 top-1/2 -translate-y-1/2 shadow-lg opacity-0 group-hover:opacity-100 transition-all z-10 scale-90 group-hover:scale-100">
                            <button onClick={() => acceptSection('experience')} title="Accept Suggestion" className="bg-green-500 text-white rounded-lg p-2 hover:bg-green-600 transform hover:scale-110 transition-all"><CheckSquare className="w-5 h-5" /></button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative group">
                        <textarea
                          value={exp.description || ''}
                          onChange={(e) => { handleManualEdit('experience', 'description', e.target.value, idx); handleAutoResize(e); }}
                          onFocus={handleAutoResize}
                          className="w-full text-sm leading-relaxed whitespace-pre-wrap outline-none resize-none overflow-hidden bg-transparent hover:bg-gray-50 focus:bg-gray-50 transition-colors rounded p-1 -ml-1 text-gray-700 font-medium"
                          rows="3"
                        />
                        {undoHistory.some(h => h.section === 'experience') && (
                          <button onClick={() => undoSectionChange('experience')} className="absolute top-0 right-0 p-1 text-indigo-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all" title="Undo AI Change"><Undo2 className="w-4 h-4" /></button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* EDUCATION & PROJECTS (kept clean) */}
            <div className="opacity-80 hover:opacity-100 transition-opacity">
               {/* Simplified Education/Projects rendering to keep PDF clean as per user's "render that only" for non-changed ones */}
               {currentData.education?.length > 0 && (
                 <div className="mt-2">
                   <h3 className="text-sm font-extrabold uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-1 mb-3">Education</h3>
                   {currentData.education.map((edu, i) => (
                     <div key={i} className="mb-2 text-sm">
                       <div className="flex justify-between font-bold"><span>{edu.degree}</span><span>{edu.startDate || edu.year} - {edu.endDate}</span></div>
                       <div className="italic text-gray-600 text-xs">{edu.institution} {edu.fieldOfStudy && `— ${edu.fieldOfStudy}`}</div>
                     </div>
                   ))}
                 </div>
               )}
               {currentData.projects?.map((proj, i) => {
                 const isProposed = proposedData?.projects && proposedData.projects[i];
                 const proposedProj = isProposed ? proposedData.projects[i] : null;
                 return (
                   <div key={i} className="mt-4">
                     {i === 0 && <h3 className="text-sm font-extrabold uppercase tracking-widest text-gray-800 border-b border-gray-200 pb-1 mb-3">Projects</h3>}
                     <div className="flex justify-between font-bold text-sm"><span>{proj.name || proj.title}</span><span className="text-blue-500 font-medium text-xs truncate max-w-[250px]">{proj.link}</span></div>
                     {isProposed && proposedProj.description !== proj.description ? (
                        <div className="bg-green-50/50 border-2 border-dashed border-green-500/30 rounded-xl p-4 group relative shadow-sm mt-2">
                           <p className="text-sm leading-relaxed text-gray-900 font-bold whitespace-pre-wrap">{renderWithBolds(proposedProj.description)}</p>
                           <span className="absolute -top-2 left-2 px-1.5 py-0.5 bg-green-500 text-white text-[8px] font-black uppercase rounded shadow-sm">AI Suggested Project Optimization</span>
                           <div className="absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all z-10 scale-90 group-hover:scale-100">
                             <button onClick={() => acceptSection('projects')} title="Accept Suggestion" className="bg-green-500 text-white rounded-lg p-2 shadow-lg hover:bg-green-600 transform hover:scale-110 transition-all focus:ring-2 ring-green-200"><CheckSquare className="w-5 h-5" /></button>
                           </div>
                        </div>
                     ) : (
                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{renderWithBolds(proj.description)}</p>
                     )}
                   </div>
                 );
               })}
            </div>

          </div>
        </div>

        {/* Floating ATS Dashboard (Fixed) */}
        <div className="w-[360px] border-l border-gray-200 bg-white p-8 shrink-0 relative hidden lg:block">
           <div className="sticky top-0">
             <ATSMeter 
                score={atsScore} 
                initialScore={initialJobAtsScore}
                previousScore={previousAtsScore} 
                potentialScore={potentialAtsScore}
                details={atsDetails} 
              />
             <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-xl">
                <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Workspace Info</h4>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 font-bold">Source Resume:</span>
                    <span className="text-gray-900 font-bold">{resume?.personalInfo?.name || 'My Master'}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 font-bold">Target Job:</span>
                    <span className="text-indigo-600 font-bold truncate max-w-[150px]">{job?.title || 'None Selected'}</span>
                  </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
