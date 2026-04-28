import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, X } from 'lucide-react';

const ATSMeter = ({ score = 0, initialScore = null, previousScore = null, potentialScore = null, details = null }) => {
  const getScoreColor = (sc) => {
    if (sc >= 80) return "text-green-500";
    if (sc >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const getStrokeColor = (sc) => {
    if (sc >= 80) return "#22c55e";
    if (sc >= 50) return "#eab308";
    return "#ef4444";
  };

  return (
    <div className="flex flex-col gap-6 w-full font-sans">
      
      {/* 1. MATCH SCORE GAUGE */}
      <div className="flex flex-col items-center mt-4">
        <div className="relative w-40 h-32 flex flex-col items-center justify-start overflow-hidden mb-2">
          {/* Subtle glow effect behind the dial matching exactly the mockup */}
          <div className="absolute inset-x-8 top-8 bottom-0 rounded-full blur-2xl opacity-20" style={{ backgroundColor: getStrokeColor(score) }}></div>
          <svg className="w-full drop-shadow-sm relative z-10" viewBox="0 0 140 80">
            {/* Background semi-circle */}
            <path 
              d="M 20 70 A 50 50 0 0 1 120 70" 
              stroke="#f1f5f9" 
              strokeWidth="12" 
              fill="none" 
              strokeLinecap="round" 
            />
            {/* Foreground animated semi-circle */}
            <motion.path 
              d="M 20 70 A 50 50 0 0 1 120 70" 
              stroke={getStrokeColor(score)} 
              strokeWidth="12" 
              fill="none" 
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: (score || 0) / 100 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center bottom-2 z-20">
            <span className={`text-[42px] font-black tracking-tight leading-none ${getScoreColor(score)}`}>
              {Math.round(score)}
            </span>
            <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mt-1">Match Score</span>
          </div>
        </div>

        {/* Cumulative Improvement Badge (Relative to the very start) */}
        {initialScore !== null && score > initialScore && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] font-black bg-green-50 text-green-700 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm border border-green-200 uppercase tracking-tighter">
            Prior: {Math.round(initialScore)} <ArrowRight className="w-3 h-3 text-green-500" /> +{Math.round(score - initialScore)} {'&gt;'} {Math.round(score)}
          </motion.div>
        )}

        {/* Potential Improvement Badge (When AI suggestions are pending) */}
        {potentialScore !== null && potentialScore > score && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="mt-2 text-[10px] font-black bg-indigo-600 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_4px_12px_rgba(79,70,229,0.3)] animate-pulse"
          >
            +{Math.round(potentialScore - score)} PTS POTENTIAL
          </motion.div>
        )}
      </div>

      <div className="w-full h-px bg-gray-100 mt-2"></div>

      {/* 2. TARGET ALIGNMENT SUMMARY */}
      <div className="w-full px-2">
        <div className="flex justify-between items-center mb-1.5">
          <h4 className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Target Alignment</h4>
          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-tighter">Optimizing</span>
        </div>
        
        {/* Skills Progress */}
        <div className="flex flex-col gap-1 mb-4">
          <div className="text-[11px] text-gray-500 font-bold uppercase tracking-tight">{details?.hardSkills?.matched?.length || 0} / {(details?.hardSkills?.matched?.length || 0) + (details?.hardSkills?.missing?.length || 0)} Skills Matched</div>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-1">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(details?.hardSkills?.score || 0) * 100}%` }}
              className="bg-indigo-600 h-full" 
              transition={{ duration: 1 }}
            />
          </div>
        </div>

        {/* Keywords Progress */}
        <div className="flex flex-col gap-1">
          <div className="text-[11px] text-gray-500 font-bold uppercase tracking-tight">{details?.keywords?.matched?.length || 0} / {(details?.keywords?.matched?.length || 0) + (details?.keywords?.missing?.length || 0)} Keywords Matched</div>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-1">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(details?.keywords?.score || 0) * 100}%` }}
              className="bg-purple-600 h-full" 
              transition={{ duration: 1.2 }}
            />
          </div>
        </div>
      </div>

      {/* 3. EDUCATION MATCH */}
      <div className="w-full px-2">
        <div className="flex justify-between items-center mb-1.5">
          <h4 className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Education Match</h4>
          {details?.educationMatch === true || (details?.educationMatch && typeof details.educationMatch === 'object' && details.educationMatch.isMatched) ? (
            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100 uppercase tracking-tighter">Matched</span>
          ) : (
            <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 uppercase tracking-tighter">Missing</span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-[11px] text-gray-500"><span className="font-bold">Current:</span> {details?.educationMatch?.current || 'Bachelor of Technology'}</div>
          <div className="text-[11px] text-indigo-600"><span className="font-bold">Required:</span> {details?.educationMatch?.required || 'Degree'}</div>
        </div>
      </div>

      <div className="w-full h-px bg-gray-100"></div>

      {/* 4. HARD SKILLS MATCH */}
      <div className="w-full px-2">
        <h4 className="text-[10px] font-black tracking-widest text-gray-400 uppercase mb-4">Hard Skills Match</h4>
        <div className="flex flex-wrap gap-2">
          {details?.hardSkills?.matched?.length > 0 && details.hardSkills.matched.map((skill, i) => (
            <span key={`matched-${skill}-${i}`} className="px-2.5 py-1.5 bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0] text-[11px] rounded-md font-bold flex items-center gap-1 shadow-sm">
              <Check className="w-3 h-3" /> {skill}
            </span>
          ))}
          {details?.hardSkills?.missing?.length > 0 && details.hardSkills.missing.map((skill, i) => (
            <span key={`missing-${skill}-${i}`} className="px-2.5 py-1.5 bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] text-[11px] rounded-md font-bold flex items-center gap-1 opacity-80 shadow-sm">
              <X className="w-3 h-3" /> {skill}
            </span>
          ))}
          {!details?.hardSkills?.matched?.length && !details?.hardSkills?.missing?.length && (
            <span className="text-[11px] text-gray-400 italic font-medium leading-relaxed">No exact hard key requirements extracted.</span>
          )}
        </div>
      </div>

      {/* 5. KEYWORDS MATCH */}
      <div className="w-full px-2 pb-12">
        <h4 className="text-[10px] font-black tracking-widest text-gray-400 uppercase mb-4">Keywords Match</h4>
        <div className="flex flex-wrap gap-2">
          {details?.keywords?.matched?.length > 0 && details.keywords.matched.map((kw, i) => (
            <span key={`kw-matched-${kw}-${i}`} className="px-2.5 py-1.5 bg-[#F5F3FF] text-[#5B21B6] border border-[#DDD6FE] text-[11px] rounded-md font-bold flex items-center gap-1 shadow-sm">
              <Check className="w-3 h-3" /> {kw}
            </span>
          ))}
          {details?.keywords?.missing?.length > 0 && details.keywords.missing.map((kw, i) => (
            <span key={`kw-missing-${kw}-${i}`} className="px-2.5 py-1.5 bg-[#FFF7ED] text-[#9A3412] border border-[#FFEDD5] text-[11px] rounded-md font-bold flex items-center gap-1 opacity-80 shadow-sm">
              <X className="w-3 h-3" /> {kw}
            </span>
          ))}
          {!details?.keywords?.matched?.length && !details?.keywords?.missing?.length && (
            <span className="text-[11px] text-gray-400 italic font-medium leading-relaxed">No strategic keywords extracted yet.</span>
          )}
        </div>
      </div>

    </div>
  );
};

export default ATSMeter;
