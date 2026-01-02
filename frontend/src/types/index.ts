export type CloudProvider = 'aws' | 'azure' | 'gcp' | 'digitalocean' | 'linode';

export type InfraLanguage = 'terraform' | 'pulumi-typescript' | 'pulumi-python' | 'cloudformation' | 'cdk-typescript' | 'bicep' | 'crossplane';

export interface CloudProviderOption {
  id: CloudProvider;
  name: string;
  description: string;
  icon: string;
}

export interface LanguageOption {
  id: InfraLanguage;
  name: string;
  description: string;
  fileExtension: string;
  supportedProviders: CloudProvider[];
}

export interface DiagramFile {
  id: string;
  name: string;
  type: string;
  size: number;
  preview: string;
  base64: string;
}

export interface GeneratedCode {
  filename: string;
  content: string;
  language: string;
}

export interface GenerationResult {
  success: boolean;
  files: GeneratedCode[];
  summary: string;
  resources: ResourceSummary[];
}

export interface ResourceSummary {
  type: string;
  name: string;
  provider: string;
}

export interface GitHubConfig {
  repoName: string;
  repoDescription: string;
  isPrivate: boolean;
  branch: string;
  createActions: boolean;
  actionsTriggers: ('push' | 'pull_request' | 'manual')[];
}

export interface DeploymentResult {
  success: boolean;
  repoUrl: string;
  actionsUrl?: string;
  message: string;
}

export interface AppState {
  // Current step
  currentStep: number;

  // Selections
  selectedProvider: CloudProvider | null;
  selectedLanguage: InfraLanguage | null;

  // Uploaded diagram
  diagram: DiagramFile | null;

  // Generated code
  generatedCode: GeneratedCode[];
  generationResult: GenerationResult | null;

  // GitHub config
  githubConfig: GitHubConfig;

  // Deployment result
  deploymentResult: DeploymentResult | null;

  // Loading states
  isGenerating: boolean;
  isDeploying: boolean;

  // Actions
  setCurrentStep: (step: number) => void;
  setSelectedProvider: (provider: CloudProvider | null) => void;
  setSelectedLanguage: (language: InfraLanguage | null) => void;
  setDiagram: (diagram: DiagramFile | null) => void;
  setGeneratedCode: (code: GeneratedCode[]) => void;
  setGenerationResult: (result: GenerationResult | null) => void;
  updateGitHubConfig: (config: Partial<GitHubConfig>) => void;
  setDeploymentResult: (result: DeploymentResult | null) => void;
  setIsGenerating: (loading: boolean) => void;
  setIsDeploying: (loading: boolean) => void;
  reset: () => void;
}
