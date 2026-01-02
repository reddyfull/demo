import { Toaster } from 'react-hot-toast';
import {
  Header,
  Stepper,
  CloudProviderSelector,
  LanguageSelector,
  DiagramUploader,
  CodePreview,
  GitHubDeployment,
} from './components';
import { useAppStore } from './store/useAppStore';

function App() {
  const { currentStep } = useAppStore();

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <CloudProviderSelector />;
      case 1:
        return <LanguageSelector />;
      case 2:
        return <DiagramUploader />;
      case 3:
        return <CodePreview />;
      case 4:
        return <GitHubDeployment />;
      default:
        return <CloudProviderSelector />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Stepper />
        <div className="mt-12">{renderStep()}</div>
      </main>
      <footer className="border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            InfraGen - Infrastructure Code Generator | Powered by n8n workflows
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
