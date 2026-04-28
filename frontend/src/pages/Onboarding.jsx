import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, Sparkles } from 'lucide-react';
import useResumeStore from '../store/useResumeStore';
import useAuthStore from '../store/auth.store';

const Onboarding = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { uploadAndParse, isSaving: isParsing } = useResumeStore();
  const { checkAuth } = useAuthStore();

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) setFile(droppedFile);
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files[0]) setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.stopPropagation();
    if (!file) return;
    try {
      const res = await uploadAndParse(file);
      if (res.success) {
        await checkAuth(); 
        navigate('/job-input');
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (isParsing) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <motion.div 
          animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mb-10"
        >
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(var(--color-primary),0.5)]">
            <Sparkles className="w-10 h-10 text-white animate-pulse" /> 
          </div>
        </motion.div>
        <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight">Sit back and relax...</h2>
        <p className="text-gray-500 text-xl max-w-lg text-center leading-relaxed font-medium">
          Our AI is reading your document, formatting the data, and securely saving it to the cloud.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 w-full animate-in fade-in slide-in-from-bottom-8">
      <div className="max-w-3xl w-full text-center">
        <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">Welcome to <span className="text-primary">Apply Smartly</span></h1>
        <p className="text-xl text-gray-600 mb-12 font-semibold max-w-2xl mx-auto leading-relaxed">
          Drop your resume below and watch as our AI instantly transforms it into a highly-optimized, ATS-beating masterpiece designed to land you interviews effortlessly.
        </p>

        <div 
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 rounded-3xl p-16 bg-gray-50 hover:bg-gray-100 hover:border-primary/50 transition-all flex flex-col items-center justify-center cursor-pointer shadow-sm group"
          onClick={() => document.getElementById('resume-upload').click()}
        >
          <input 
            type="file" 
            id="resume-upload" 
            className="hidden" 
            accept=".pdf,.docx" 
            onChange={handleFileChange}
          />
          {file ? (
             <div className="flex flex-col items-center">
               <FileText className="w-20 h-20 text-primary mb-6 drop-shadow-md" />
               <p className="text-2xl font-bold text-gray-800">{file.name}</p>
             </div>
          ) : (
             <div className="flex flex-col items-center opacity-80 group-hover:opacity-100 transition-opacity">
               <UploadCloud className="w-24 h-24 text-gray-400 group-hover:text-primary mb-6 transition-colors" />
               <p className="text-2xl font-bold text-gray-700">Drag & Drop your resume here</p>
               <p className="text-lg text-gray-500 mt-2 font-medium">or click to browse files</p>
               <div className="mt-8 px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm flex items-center justify-center">
                 <p className="text-xs text-gray-500 font-black tracking-widest uppercase">We Support PDF & DOCX</p>
               </div>
             </div>
          )}
        </div>

        {file && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleUpload}
            className="mt-10 bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all w-full md:w-auto relative overflow-hidden group"
          >
            <span className="z-10 hidden group-hover:block absolute inset-0 bg-white/20 w-full h-full animate-[wave_2s_ease-in-out_infinite]"></span>
            <span className="relative z-20">Import and Continue</span>
          </motion.button>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
