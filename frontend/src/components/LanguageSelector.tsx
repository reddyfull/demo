import { Code, FileCode, FileJson, Layers } from 'lucide-react';
import { INFRA_LANGUAGES } from '../utils/constants';
import { useAppStore } from '../store/useAppStore';
import { InfraLanguage } from '../types';

const languageIcons: Record<string, React.ReactNode> = {
  terraform: <FileCode className="h-6 w-6" />,
  'pulumi-typescript': <Code className="h-6 w-6" />,
  'pulumi-python': <Code className="h-6 w-6" />,
  cloudformation: <FileJson className="h-6 w-6" />,
  'cdk-typescript': <Layers className="h-6 w-6" />,
  bicep: <FileCode className="h-6 w-6" />,
  crossplane: <Layers className="h-6 w-6" />,
};

const languageColors: Record<string, string> = {
  terraform: 'bg-purple-100 text-purple-700',
  'pulumi-typescript': 'bg-blue-100 text-blue-700',
  'pulumi-python': 'bg-yellow-100 text-yellow-700',
  cloudformation: 'bg-orange-100 text-orange-700',
  'cdk-typescript': 'bg-teal-100 text-teal-700',
  bicep: 'bg-blue-100 text-blue-700',
  crossplane: 'bg-green-100 text-green-700',
};

export function LanguageSelector() {
  const { selectedProvider, selectedLanguage, setSelectedLanguage, setCurrentStep } =
    useAppStore();

  // Filter languages based on selected provider
  const availableLanguages = INFRA_LANGUAGES.filter((lang) =>
    lang.supportedProviders.includes(selectedProvider!)
  );

  const handleSelect = (language: InfraLanguage) => {
    setSelectedLanguage(language);
  };

  const handleContinue = () => {
    if (selectedLanguage) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    setCurrentStep(0);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Select Infrastructure Language
        </h2>
        <p className="text-gray-600">
          Choose the language/format for your infrastructure code
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {availableLanguages.map((language) => (
          <button
            key={language.id}
            onClick={() => handleSelect(language.id)}
            className={`card text-left transition-all duration-200 hover:scale-105 ${
              selectedLanguage === language.id
                ? 'ring-2 ring-primary-500 border-primary-500'
                : 'hover:border-gray-300'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-lg ${languageColors[language.id]}`}>
                {languageIcons[language.id]}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {language.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{language.description}</p>
                <span className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {language.fileExtension}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center space-x-4">
        <button onClick={handleBack} className="btn-secondary px-8 py-3">
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!selectedLanguage}
          className="btn-primary px-8 py-3"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
