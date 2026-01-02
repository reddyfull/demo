import { useState } from 'react';
import { Github, Lock, Unlock, GitBranch, Cog, Loader2, ExternalLink, CheckCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import apiService from '../services/api';
import toast from 'react-hot-toast';

export function GitHubDeployment() {
  const {
    githubConfig,
    updateGitHubConfig,
    generationResult,
    selectedProvider,
    selectedLanguage,
    setDeploymentResult,
    deploymentResult,
    isDeploying,
    setIsDeploying,
    setCurrentStep,
  } = useAppStore();

  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleDeploy = async () => {
    if (!generationResult || !selectedProvider || !selectedLanguage) return;

    if (!githubConfig.repoName.trim()) {
      toast.error('Please enter a repository name');
      return;
    }

    setIsDeploying(true);
    try {
      const result = await apiService.deployToGitHub({
        files: generationResult.files,
        config: githubConfig,
        provider: selectedProvider,
        language: selectedLanguage,
      });

      setDeploymentResult(result);
      if (result.success) {
        toast.success('Successfully deployed to GitHub!');
      } else {
        toast.error(result.message || 'Deployment failed');
      }
    } catch (error) {
      console.error('Deployment error:', error);
      toast.error('Failed to deploy. Please check your GitHub configuration.');
    } finally {
      setIsDeploying(false);
    }
  };

  const handleBack = () => {
    setCurrentStep(3);
  };

  const handleTriggerToggle = (trigger: 'push' | 'pull_request' | 'manual') => {
    const current = githubConfig.actionsTriggers;
    const updated = current.includes(trigger)
      ? current.filter((t) => t !== trigger)
      : [...current, trigger];
    updateGitHubConfig({ actionsTriggers: updated });
  };

  if (deploymentResult?.success) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Successfully Deployed!
          </h2>
          <p className="text-gray-600 mb-6">{deploymentResult.message}</p>

          <div className="space-y-4">
            <a
              href={deploymentResult.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <Github className="h-5 w-5" />
              <span>View Repository</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            {deploymentResult.actionsUrl && (
              <a
                href={deploymentResult.actionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full flex items-center justify-center space-x-2"
              >
                <Cog className="h-5 w-5" />
                <span>View GitHub Actions</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => {
                setDeploymentResult(null);
                setCurrentStep(0);
              }}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Generate Another Project
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Deploy to GitHub
        </h2>
        <p className="text-gray-600">
          Configure and deploy your infrastructure code to a GitHub repository
        </p>
      </div>

      <div className="card">
        <div className="space-y-6">
          {/* Repository Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Repository Name *
            </label>
            <div className="relative">
              <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={githubConfig.repoName}
                onChange={(e) => updateGitHubConfig({ repoName: e.target.value })}
                placeholder="my-infrastructure"
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={githubConfig.repoDescription}
              onChange={(e) => updateGitHubConfig({ repoDescription: e.target.value })}
              placeholder="Infrastructure as Code for my project"
              className="input-field resize-none"
              rows={2}
            />
          </div>

          {/* Visibility */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Visibility
            </label>
            <div className="flex space-x-4">
              <button
                onClick={() => updateGitHubConfig({ isPrivate: true })}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg border-2 transition-all ${
                  githubConfig.isPrivate
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Lock className="h-5 w-5" />
                <span>Private</span>
              </button>
              <button
                onClick={() => updateGitHubConfig({ isPrivate: false })}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg border-2 transition-all ${
                  !githubConfig.isPrivate
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Unlock className="h-5 w-5" />
                <span>Public</span>
              </button>
            </div>
          </div>

          {/* Branch */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default Branch
            </label>
            <div className="relative">
              <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={githubConfig.branch}
                onChange={(e) => updateGitHubConfig({ branch: e.target.value })}
                placeholder="main"
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* GitHub Actions */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">GitHub Actions</h3>
                <p className="text-sm text-gray-500">
                  Automatically create CI/CD workflows
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={githubConfig.createActions}
                  onChange={(e) => updateGitHubConfig({ createActions: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            {githubConfig.createActions && (
              <div>
                <p className="text-sm text-gray-600 mb-3">Trigger workflows on:</p>
                <div className="flex flex-wrap gap-2">
                  {(['push', 'pull_request', 'manual'] as const).map((trigger) => (
                    <button
                      key={trigger}
                      onClick={() => handleTriggerToggle(trigger)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        githubConfig.actionsTriggers.includes(trigger)
                          ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                          : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
                      }`}
                    >
                      {trigger === 'pull_request'
                        ? 'Pull Request'
                        : trigger.charAt(0).toUpperCase() + trigger.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-4 mt-8">
        <button onClick={handleBack} className="btn-secondary px-8 py-3">
          Back
        </button>
        <button
          onClick={handleDeploy}
          disabled={isDeploying || !githubConfig.repoName.trim()}
          className="btn-primary px-8 py-3 flex items-center space-x-2"
        >
          {isDeploying ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Deploying...</span>
            </>
          ) : (
            <>
              <Github className="h-5 w-5" />
              <span>Deploy to GitHub</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
