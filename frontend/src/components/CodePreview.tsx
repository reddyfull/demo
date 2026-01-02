import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Copy, Download, Check, FileCode, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import toast from 'react-hot-toast';

const languageMap: Record<string, string> = {
  '.tf': 'hcl',
  '.ts': 'typescript',
  '.py': 'python',
  '.yaml': 'yaml',
  '.yml': 'yaml',
  '.json': 'json',
  '.bicep': 'bicep',
};

export function CodePreview() {
  const { generationResult, setCurrentStep } = useAppStore();
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!generationResult) return null;

  const { files, summary, resources } = generationResult;
  const activeFile = files[activeTab];

  const getEditorLanguage = (filename: string) => {
    const ext = '.' + filename.split('.').pop();
    return languageMap[ext] || 'plaintext';
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([activeFile.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.filename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('File downloaded!');
  };

  const handleDownloadAll = () => {
    files.forEach((file) => {
      const blob = new Blob([file.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.filename;
      a.click();
      URL.revokeObjectURL(url);
    });
    toast.success('All files downloaded!');
  };

  const handleBack = () => {
    setCurrentStep(2);
  };

  const handleContinue = () => {
    setCurrentStep(4);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Generated Infrastructure Code
        </h2>
        <p className="text-gray-600">{summary}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Resources Summary */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <ChevronRight className="h-4 w-4 text-primary-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{resource.name}</p>
                    <p className="text-xs text-gray-500">{resource.type}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Code Editor */}
        <div className="lg:col-span-3">
          <div className="card p-0 overflow-hidden">
            {/* File Tabs */}
            <div className="flex items-center justify-between bg-gray-100 border-b border-gray-200 px-4">
              <div className="flex overflow-x-auto">
                {files.map((file, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                      activeTab === idx
                        ? 'text-primary-600 bg-white border-t-2 border-primary-500'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <FileCode className="h-4 w-4" />
                    <span>{file.filename}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-2 py-2">
                <button
                  onClick={handleCopy}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="Download file"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Monaco Editor */}
            <Editor
              height="500px"
              language={getEditorLanguage(activeFile.filename)}
              value={activeFile.content}
              theme="vs-dark"
              options={{
                readOnly: false,
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
              }}
            />
          </div>

          <div className="mt-4 flex justify-end">
            <button onClick={handleDownloadAll} className="btn-secondary">
              Download All Files
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-4 mt-8">
        <button onClick={handleBack} className="btn-secondary px-8 py-3">
          Back
        </button>
        <button onClick={handleContinue} className="btn-primary px-8 py-3">
          Deploy to GitHub
        </button>
      </div>
    </div>
  );
}
