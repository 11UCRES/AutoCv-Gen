import React, { useState } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { CVData, INITIAL_CV_DATA } from './types';
import { generateEnhancedCV } from './services/geminiService';
import { Download, Sparkles, Layout, FileJson } from 'lucide-react';

const App: React.FC = () => {
  const [cvData, setCvData] = useState<CVData>(INITIAL_CV_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreviewMobile, setShowPreviewMobile] = useState(false);

  const handleGenerate = async (rawInput: string) => {
    setIsGenerating(true);
    try {
      const enhancedData = await generateEnhancedCV(cvData, rawInput);
      setCvData(enhancedData);
    } catch (error) {
      alert("Failed to generate CV. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = () => {
    // We use window.print() because it generates the highest quality vector PDF (ATS friendly).
    // The CSS @media print rules handle the layout changes.
    setTimeout(() => {
        window.print();
    }, 100);
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(cvData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `cv_${cvData.fullName.replace(/\s+/g, '_').toLowerCase()}.json`);
    document.body.appendChild(downloadAnchorNode); 
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden font-sans">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white p-4 flex justify-between items-center shadow-lg z-10 no-print">
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">AutoCV <span className="font-light text-slate-400">Pro</span></h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleDownloadJSON}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-700"
            title="Download editable data backup"
          >
            <FileJson className="w-4 h-4" />
            <span className="hidden sm:inline">Backup Data</span>
          </button>
          
          <button 
            onClick={() => setShowPreviewMobile(!showPreviewMobile)}
            className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Layout className="w-5 h-5" />
          </button>
          
          <button 
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/20"
            title="Download as PDF via Print Dialog"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download PDF</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div id="main-container" className="flex-1 flex overflow-hidden relative">
        
        {/* Editor Panel (Left) */}
        <div 
          id="editor-panel"
          className={`
          w-full md:w-[450px] lg:w-[500px] bg-white border-r border-slate-200 flex-shrink-0 flex flex-col transition-transform duration-300 absolute md:relative h-full z-20
          ${showPreviewMobile ? '-translate-x-full md:translate-x-0' : 'translate-x-0'}
        `}>
          <Editor 
            data={cvData} 
            onChange={setCvData} 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </div>

        {/* Preview Panel (Right) */}
        <div 
          id="preview-container"
          className={`
          flex-1 bg-slate-200/50 overflow-y-auto p-4 md:p-8 flex justify-center
          ${showPreviewMobile ? 'block' : 'hidden md:flex'}
        `}>
          <div 
            id="preview-scaler"
            className="w-full max-w-[210mm] transition-all duration-300 scale-[0.5] sm:scale-[0.6] md:scale-[0.75] lg:scale-[0.85] xl:scale-100 origin-top mb-10"
          >
             <Preview data={cvData} />
          </div>
        </div>

        {/* Mobile Toggle Overlay */}
         <div className={`md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex bg-slate-900/90 backdrop-blur text-white rounded-full p-1 shadow-xl border border-slate-700/50 mobile-overlay`}>
            <button 
                onClick={() => setShowPreviewMobile(false)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${!showPreviewMobile ? 'bg-blue-600 text-white shadow-lg' : 'hover:text-blue-300'}`}
            >
                Edit
            </button>
            <button 
                onClick={() => setShowPreviewMobile(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${showPreviewMobile ? 'bg-blue-600 text-white shadow-lg' : 'hover:text-blue-300'}`}
            >
                Preview
            </button>
        </div>

      </div>
    </div>
  );
};

export default App;