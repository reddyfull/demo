import { CloudProviderOption, LanguageOption } from '../types';

export const CLOUD_PROVIDERS: CloudProviderOption[] = [
  {
    id: 'aws',
    name: 'Amazon Web Services',
    description: 'Deploy to AWS with EC2, VPC, RDS, S3, and more',
    icon: 'aws',
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    description: 'Deploy to Azure with VMs, VNets, Storage, and more',
    icon: 'azure',
  },
  {
    id: 'gcp',
    name: 'Google Cloud Platform',
    description: 'Deploy to GCP with Compute Engine, VPC, Cloud SQL, and more',
    icon: 'gcp',
  },
  {
    id: 'digitalocean',
    name: 'DigitalOcean',
    description: 'Deploy to DigitalOcean with Droplets, VPC, and more',
    icon: 'digitalocean',
  },
  {
    id: 'linode',
    name: 'Linode (Akamai)',
    description: 'Deploy to Linode with Linodes, VLANs, and more',
    icon: 'linode',
  },
];

export const INFRA_LANGUAGES: LanguageOption[] = [
  {
    id: 'terraform',
    name: 'Terraform (HCL)',
    description: 'HashiCorp Configuration Language for Terraform',
    fileExtension: '.tf',
    supportedProviders: ['aws', 'azure', 'gcp', 'digitalocean', 'linode'],
  },
  {
    id: 'pulumi-typescript',
    name: 'Pulumi (TypeScript)',
    description: 'Infrastructure as code using TypeScript',
    fileExtension: '.ts',
    supportedProviders: ['aws', 'azure', 'gcp', 'digitalocean', 'linode'],
  },
  {
    id: 'pulumi-python',
    name: 'Pulumi (Python)',
    description: 'Infrastructure as code using Python',
    fileExtension: '.py',
    supportedProviders: ['aws', 'azure', 'gcp', 'digitalocean', 'linode'],
  },
  {
    id: 'cloudformation',
    name: 'AWS CloudFormation',
    description: 'AWS native YAML/JSON templates',
    fileExtension: '.yaml',
    supportedProviders: ['aws'],
  },
  {
    id: 'cdk-typescript',
    name: 'AWS CDK (TypeScript)',
    description: 'AWS Cloud Development Kit with TypeScript',
    fileExtension: '.ts',
    supportedProviders: ['aws'],
  },
  {
    id: 'bicep',
    name: 'Azure Bicep',
    description: 'Azure native domain-specific language',
    fileExtension: '.bicep',
    supportedProviders: ['azure'],
  },
  {
    id: 'crossplane',
    name: 'Crossplane',
    description: 'Kubernetes-native infrastructure management',
    fileExtension: '.yaml',
    supportedProviders: ['aws', 'azure', 'gcp'],
  },
];

export const STEPS = [
  { id: 0, title: 'Select Cloud Provider', description: 'Choose your target cloud platform' },
  { id: 1, title: 'Select Language', description: 'Choose your infrastructure code language' },
  { id: 2, title: 'Upload Diagram', description: 'Upload your infrastructure or network diagram' },
  { id: 3, title: 'Review Code', description: 'Review and edit the generated infrastructure code' },
  { id: 4, title: 'Deploy to GitHub', description: 'Configure and deploy to GitHub with Actions' },
];

export const N8N_ENDPOINTS = {
  GENERATE_CODE: '/api/generate-code',
  DEPLOY_GITHUB: '/api/deploy-github',
  ANALYZE_DIAGRAM: '/api/analyze-diagram',
};
