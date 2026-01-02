import { Box, RefreshCw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function Header() {
  const { reset } = useAppStore();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-600 p-2 rounded-lg">
              <Box className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">InfraGen</h1>
              <p className="text-xs text-gray-500">Infrastructure Code Generator</p>
            </div>
          </div>
          <button
            onClick={reset}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span className="text-sm">Start Over</span>
          </button>
        </div>
      </div>
    </header>
  );
}
