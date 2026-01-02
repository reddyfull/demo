import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, FileText, X, Loader2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { DiagramFile } from '../types';
import apiService from '../services/api';
import toast from 'react-hot-toast';

export function DiagramUploader() {
  const {
    diagram,
    setDiagram,
    setCurrentStep,
    selectedProvider,
    selectedLanguage,
    setGenerationResult,
    setIsGenerating,
    isGenerating,
  } = useAppStore();

  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        const diagramFile: DiagramFile = {
          id: crypto.randomUUID(),
          name: file.name,
          type: file.type,
          size: file.size,
          preview: URL.createObjectURL(file),
          base64,
        };
        setDiagram(diagramFile);
        setPreview(diagramFile.preview);
      };
      reader.readAsDataURL(file);
    },
    [setDiagram]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const handleRemove = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setDiagram(null);
    setPreview(null);
  };

  const handleGenerate = async () => {
    if (!diagram || !selectedProvider || !selectedLanguage) return;

    setIsGenerating(true);
    try {
      const result = await apiService.generateCode({
        provider: selectedProvider,
        language: selectedLanguage,
        diagramBase64: diagram.base64,
        diagramType: diagram.type,
        diagramName: diagram.name,
      });

      setGenerationResult(result);
      toast.success('Infrastructure code generated successfully!');
      setCurrentStep(3);
    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate code. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Upload Your Infrastructure Diagram
        </h2>
        <p className="text-gray-600">
          Upload a network diagram, architecture diagram, or infrastructure layout
        </p>
      </div>

      {!diagram ? (
        <div
          {...getRootProps()}
          className={`card border-2 border-dashed cursor-pointer transition-all duration-200 ${
            isDragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-primary-400'
          }`}
        >
          <input {...getInputProps()} />
          <div className="py-12 text-center">
            <Upload
              className={`h-12 w-12 mx-auto mb-4 ${
                isDragActive ? 'text-primary-600' : 'text-gray-400'
              }`}
            />
            <p className="text-lg font-medium text-gray-700 mb-2">
              {isDragActive ? 'Drop your diagram here' : 'Drag & drop your diagram here'}
            </p>
            <p className="text-sm text-gray-500 mb-4">or click to browse files</p>
            <div className="flex justify-center space-x-4 text-sm text-gray-400">
              <span className="flex items-center">
                <Image className="h-4 w-4 mr-1" /> PNG, JPG, SVG
              </span>
              <span className="flex items-center">
                <FileText className="h-4 w-4 mr-1" /> PDF
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Max file size: 10MB</p>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-100 p-2 rounded-lg">
                <Image className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{diagram.name}</p>
                <p className="text-sm text-gray-500">
                  {(diagram.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
            <button
              onClick={handleRemove}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {preview && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <img
                src={preview}
                alt="Diagram preview"
                className="max-h-96 mx-auto rounded-lg shadow-sm"
              />
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Ready to generate!</strong> We will analyze your diagram and
              generate {selectedLanguage} code for {selectedProvider?.toUpperCase()}.
            </p>
          </div>
        </div>
      )}

      <div className="flex justify-center space-x-4 mt-8">
        <button onClick={handleBack} className="btn-secondary px-8 py-3">
          Back
        </button>
        <button
          onClick={handleGenerate}
          disabled={!diagram || isGenerating}
          className="btn-primary px-8 py-3 flex items-center space-x-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <span>Generate Infrastructure Code</span>
          )}
        </button>
      </div>
    </div>
  );
}
