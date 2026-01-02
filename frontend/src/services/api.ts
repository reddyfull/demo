import axios from 'axios';
import { CloudProvider, InfraLanguage, GenerationResult, GitHubConfig, DeploymentResult } from '../types';
import { N8N_ENDPOINTS } from '../utils/constants';

const api = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface GenerateCodeRequest {
  provider: CloudProvider;
  language: InfraLanguage;
  diagramBase64: string;
  diagramType: string;
  diagramName: string;
}

export interface DeployGitHubRequest {
  files: { filename: string; content: string }[];
  config: GitHubConfig;
  provider: CloudProvider;
  language: InfraLanguage;
}

export const apiService = {
  /**
   * Generate infrastructure code from a diagram
   */
  async generateCode(request: GenerateCodeRequest): Promise<GenerationResult> {
    const response = await api.post<GenerationResult>(
      N8N_ENDPOINTS.GENERATE_CODE,
      request
    );
    return response.data;
  },

  /**
   * Deploy generated code to GitHub
   */
  async deployToGitHub(request: DeployGitHubRequest): Promise<DeploymentResult> {
    const response = await api.post<DeploymentResult>(
      N8N_ENDPOINTS.DEPLOY_GITHUB,
      request
    );
    return response.data;
  },

  /**
   * Analyze diagram without generating code (for preview)
   */
  async analyzeDiagram(
    diagramBase64: string,
    diagramType: string
  ): Promise<{ resources: string[]; description: string }> {
    const response = await api.post(N8N_ENDPOINTS.ANALYZE_DIAGRAM, {
      diagramBase64,
      diagramType,
    });
    return response.data;
  },
};

export default apiService;
