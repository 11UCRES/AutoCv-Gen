import React from 'react';
import { CVData, Experience, Education } from '../types';
import { Plus, Trash2, Wand2, AlertCircle } from 'lucide-react';

interface EditorProps {
  data: CVData;
  onChange: (data: CVData) => void;
  onGenerate: (rawInput: string) => void;
  isGenerating: boolean;
}

const Editor: React.FC<EditorProps> = ({ data, onChange, onGenerate, isGenerating }) => {
  const [activeTab, setActiveTab] = React.useState<'basics' | 'experience' | 'education' | 'skills' | 'magic'>('basics');
  const [magicInput, setMagicInput] = React.useState('');

  const handleInputChange = (section: keyof CVData, field: string, value: string) => {
    onChange({
      ...data,
      [section]: typeof data[section] === 'object' && !Array.isArray(data[section])
        ? { ...(data[section] as any), [field]: value }
        : value
    });
  };

  const handleContactChange = (field: keyof CVData['contactInfo'], value: string) => {
    onChange({
      ...data,
      contactInfo: { ...data.contactInfo, [field]: value }
    });
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const newExp = [...data.experience];
    newExp[index] = { ...newExp[index], [field]: value };
    onChange({ ...data, experience: newExp });
  };

  const addExperience = () => {
    onChange({
      ...data,
      experience: [...data.experience, { company: '', role: '', duration: '', highlights: [''] }]
    });
  };

  const removeExperience = (index: number) => {
    const newExp = data.experience.filter((_, i) => i !== index);
    onChange({ ...data, experience: newExp });
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const newEdu = [...data.education];
    newEdu[index] = { ...newEdu[index], [field]: value };
    onChange({ ...data, education: newEdu });
  };

  const addEducation = () => {
    onChange({
      ...data,
      education: [...data.education, { institution: '', degree: '', year: '' }]
    });
  };

  const removeEducation = (index: number) => {
    const newEdu = data.education.filter((_, i) => i !== index);
    onChange({ ...data, education: newEdu });
  };

  const handleSkillChange = (value: string) => {
    onChange({ ...data, skills: value.split(',').map(s => s.trim()) });
  };

  const tabs = [
    { id: 'basics', label: 'Basics' },
    { id: 'experience', label: 'Work' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'magic', label: 'AI Magic', icon: Wand2 },
  ];

  return (
    <div className="h-full flex flex-col bg-white border-r border-slate-200">
      <div className="flex border-b border-slate-200 overflow-x-auto">
        {tabs.map(tab => {
            const Icon = tab.icon;
            return (
                <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
                >
                {Icon && <Icon className="w-4 h-4" />}
                {tab.label}
                </button>
            )
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {activeTab === 'magic' && (
           <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                      <Wand2 className="w-4 h-4" />
                      AI Auto-Generation
                  </h3>
                  <p className="text-sm text-blue-700 mt-1">
                      Paste your raw resume text, LinkedIn about section, or just a brain dump of your career history below. The AI will parse, format, and polish it into a professional CV.
                  </p>
              </div>
              <textarea
                className="w-full h-64 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm leading-relaxed"
                placeholder="Paste your rough notes here... e.g., 'I worked at Google from 2020-2022 as a Senior Engineer, managed a team of 5, built the search bar. Before that I was at Amazon...'"
                value={magicInput}
                onChange={(e) => setMagicInput(e.target.value)}
              />
              <button
                onClick={() => onGenerate(magicInput)}
                disabled={isGenerating || !magicInput.trim()}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                    <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                    </>
                ) : (
                    <>
                    <Wand2 className="w-5 h-5" />
                    Generate CV
                    </>
                )}
              </button>
           </div>
        )}

        {activeTab === 'basics' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={data.fullName}
                onChange={(e) => handleInputChange('fullName', '', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Professional Title</label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => handleInputChange('title', '', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                    type="email"
                    value={data.contactInfo.email}
                    onChange={(e) => handleContactChange('email', e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input
                    type="text"
                    value={data.contactInfo.phone}
                    onChange={(e) => handleContactChange('phone', e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                <input
                type="text"
                value={data.contactInfo.location}
                onChange={(e) => handleContactChange('location', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">LinkedIn (Optional)</label>
                    <input
                        type="text"
                        value={data.contactInfo.linkedin || ''}
                        onChange={(e) => handleContactChange('linkedin', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Website (Optional)</label>
                    <input
                        type="text"
                        value={data.contactInfo.website || ''}
                        onChange={(e) => handleContactChange('website', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Professional Summary</label>
              <div className="relative">
                <textarea
                    rows={6}
                    value={data.summary}
                    onChange={(e) => handleInputChange('summary', '', e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                    onClick={() => onGenerate(`Please polish this summary: ${data.summary}`)}
                    className="absolute bottom-2 right-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 flex items-center gap-1"
                    title="Enhance with AI"
                >
                    <Wand2 className="w-3 h-3" /> Enhance
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-6">
            {data.experience.map((exp, index) => (
              <div key={index} className="p-4 border border-slate-200 rounded-lg bg-slate-50 relative group">
                <button
                  onClick={() => removeExperience(index)}
                  className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase">Company</label>
                    <input
                      value={exp.company}
                      onChange={(e) => updateExperience(index, 'company', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase">Role</label>
                    <input
                      value={exp.role}
                      onChange={(e) => updateExperience(index, 'role', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                    />
                  </div>
                </div>
                <div className="mb-4">
                    <label className="block text-xs font-semibold text-slate-500 uppercase">Duration</label>
                    <input
                      value={exp.duration}
                      onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                    />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Highlights (One per line)</label>
                  <textarea
                    value={exp.highlights.join('\n')}
                    onChange={(e) => updateExperience(index, 'highlights', e.target.value.split('\n'))}
                    className="w-full p-2 border border-slate-300 rounded text-sm h-32 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="• Achieved X by doing Y&#10;• Managed team of Z"
                  />
                   <div className="text-right mt-1">
                     <button
                        onClick={() => onGenerate(`Polish these job highlights for ${exp.role} at ${exp.company}: ${exp.highlights.join('. ')}`)}
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 ml-auto"
                    >
                        <Wand2 className="w-3 h-3" /> Polish Highlights
                    </button>
                   </div>
                </div>
              </div>
            ))}
            <button
              onClick={addExperience}
              className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Experience
            </button>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-6">
            {data.education.map((edu, index) => (
              <div key={index} className="p-4 border border-slate-200 rounded-lg bg-slate-50 relative">
                 <button
                  onClick={() => removeEducation(index)}
                  className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase">Institution</label>
                    <input
                      value={edu.institution}
                      onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase">Degree</label>
                    <input
                      value={edu.degree}
                      onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase">Year</label>
                    <input
                      value={edu.year}
                      onChange={(e) => updateEducation(index, 'year', e.target.value)}
                      className="w-full bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none py-1"
                    />
                  </div>
                </div>
              </div>
            ))}
             <button
              onClick={addEducation}
              className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Education
            </button>
          </div>
        )}

        {activeTab === 'skills' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Skills (Comma separated)</label>
            <div className="relative">
                <textarea
                    value={data.skills.join(', ')}
                    onChange={(e) => handleSkillChange(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-lg h-40 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Java, React, Leadership, Public Speaking..."
                />
                 <button
                    onClick={() => onGenerate(`Suggest relevant skills for a ${data.title} based on this list: ${data.skills.join(', ')}`)}
                    className="absolute bottom-3 right-3 text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-200 flex items-center gap-1"
                >
                    <Wand2 className="w-3 h-3" /> Suggest Skills
                </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                skill.trim() && (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm border border-slate-200">
                    {skill.trim()}
                  </span>
                )
              ))}
            </div>
          </div>
        )}
      </div>

       <div className="p-4 border-t border-slate-200 bg-slate-50">
           <div className="flex items-start gap-2 text-xs text-slate-500">
             <AlertCircle className="w-4 h-4 mt-0.5 text-blue-500" />
             <p>Use "AI Magic" tab to auto-generate the whole CV, or specific "Enhance" buttons to polish sections.</p>
           </div>
       </div>
    </div>
  );
};

export default Editor;