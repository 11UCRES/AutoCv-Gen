import React from 'react';
import { CVData } from '../types';

interface PreviewProps {
  data: CVData;
}

const Preview: React.FC<PreviewProps> = ({ data }) => {
  return (
    <div className="bg-white shadow-2xl mx-auto w-[210mm] min-h-[297mm] px-[20mm] py-[15mm] text-black leading-normal font-serif print:shadow-none print:w-full print:h-auto print:p-[15mm] print:mx-0">
      
      {/* Professional Header - Centered ATS Style */}
      <header className="text-center border-b border-black pb-5 mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-wide text-black mb-2 font-serif">{data.fullName}</h1>
        
        <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-[10pt] text-black font-medium tracking-wide">
            {data.contactInfo.location && <span>{data.contactInfo.location}</span>}
            
            {data.contactInfo.email && (
                <>
                    <span className="text-black">•</span>
                    <span className="text-black">{data.contactInfo.email}</span>
                </>
            )}
            
            {data.contactInfo.phone && (
                <>
                    <span className="text-black">•</span>
                    <span className="text-black">{data.contactInfo.phone}</span>
                </>
            )}

            {data.contactInfo.linkedin && (
                <>
                     <span className="text-black">•</span>
                     <span className="text-black">{data.contactInfo.linkedin.replace(/^https?:\/\//, '')}</span>
                </>
            )}

            {data.contactInfo.website && (
                <>
                     <span className="text-black">•</span>
                     <span className="text-black">{data.contactInfo.website.replace(/^https?:\/\//, '')}</span>
                </>
            )}
        </div>
      </header>

      {/* Summary */}
      {data.summary && (
        <section className="mb-6">
          <h2 className="text-[10pt] font-bold uppercase tracking-widest text-black border-b border-black mb-3 pb-1">
            Professional Summary
          </h2>
          <p className="text-[10pt] text-justify leading-relaxed text-black font-serif">
            {data.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-[10pt] font-bold uppercase tracking-widest text-black border-b border-black mb-4 pb-1">
            Professional Experience
          </h2>
          <div className="space-y-5">
            {data.experience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline mb-1">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-1">
                      <span className="font-bold text-[11pt] text-black">{exp.company}</span>
                  </div>
                  <div className="text-right">
                       <span className="text-[10pt] font-bold text-black whitespace-nowrap">{exp.duration}</span>
                  </div>
                </div>
                 <div className="flex justify-between items-center mb-2">
                    <span className="italic text-[11pt] text-black">{exp.role}</span>
                 </div>
                
                <ul className="list-disc list-outside ml-4 space-y-1 text-[10pt] text-black marker:text-black">
                  {exp.highlights.map((highlight, i) => (
                     highlight.trim() && (
                        <li key={i} className="pl-1 leading-snug">
                            {highlight}
                        </li>
                     )
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-6">
           <h2 className="text-[10pt] font-bold uppercase tracking-widest text-black border-b border-black mb-4 pb-1">
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu, index) => (
              <div key={index} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[11pt] text-black">{edu.institution}</span>
                  <div className="text-[11pt] text-black italic mt-0.5">{edu.degree}</div>
                </div>
                <span className="text-[10pt] font-bold text-black whitespace-nowrap">{edu.year}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-[10pt] font-bold uppercase tracking-widest text-black border-b border-black mb-3 pb-1">
            Core Competencies
          </h2>
          <div className="text-[10pt] text-black leading-relaxed text-justify">
             {data.skills.join(' • ')}
          </div>
        </section>
      )}
    </div>
  );
};

export default Preview;