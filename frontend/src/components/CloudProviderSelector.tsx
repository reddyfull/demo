import { Cloud, Server, Database, Globe } from 'lucide-react';
import { CLOUD_PROVIDERS } from '../utils/constants';
import { useAppStore } from '../store/useAppStore';
import { CloudProvider } from '../types';

const providerIcons: Record<string, React.ReactNode> = {
  aws: <Cloud className="h-8 w-8" />,
  azure: <Server className="h-8 w-8" />,
  gcp: <Database className="h-8 w-8" />,
  digitalocean: <Globe className="h-8 w-8" />,
  linode: <Server className="h-8 w-8" />,
};

const providerColors: Record<string, string> = {
  aws: 'from-orange-400 to-orange-600',
  azure: 'from-blue-400 to-blue-600',
  gcp: 'from-red-400 to-yellow-500',
  digitalocean: 'from-blue-400 to-blue-500',
  linode: 'from-green-400 to-green-600',
};

export function CloudProviderSelector() {
  const { selectedProvider, setSelectedProvider, setCurrentStep } = useAppStore();

  const handleSelect = (provider: CloudProvider) => {
    setSelectedProvider(provider);
  };

  const handleContinue = () => {
    if (selectedProvider) {
      setCurrentStep(1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Select Your Cloud Provider
        </h2>
        <p className="text-gray-600">
          Choose the cloud platform where you want to deploy your infrastructure
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {CLOUD_PROVIDERS.map((provider) => (
          <button
            key={provider.id}
            onClick={() => handleSelect(provider.id)}
            className={`card text-left transition-all duration-200 hover:scale-105 ${
              selectedProvider === provider.id
                ? 'ring-2 ring-primary-500 border-primary-500'
                : 'hover:border-gray-300'
            }`}
          >
            <div
              className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${providerColors[provider.id]} text-white mb-4`}
            >
              {providerIcons[provider.id]}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {provider.name}
            </h3>
            <p className="text-sm text-gray-600">{provider.description}</p>
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleContinue}
          disabled={!selectedProvider}
          className="btn-primary px-8 py-3 text-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
