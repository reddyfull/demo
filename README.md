# InfraGen - Infrastructure Code Generator

A powerful DevOps tool that generates infrastructure as code from architecture diagrams. Simply upload your infrastructure diagram, select your preferred cloud provider and IaC language, and get production-ready code with GitHub Actions pipelines.

## Features

- **Multi-Cloud Support**: AWS, Azure, GCP, DigitalOcean, and Linode
- **Multiple IaC Languages**: Terraform, Pulumi (TypeScript/Python), CloudFormation, CDK, Bicep, Crossplane
- **Diagram Analysis**: AI-powered analysis of architecture diagrams
- **GitHub Integration**: Automatic repository creation and deployment
- **GitHub Actions**: Auto-generated CI/CD pipelines
- **Code Editor**: Built-in Monaco editor for reviewing and editing generated code

## Architecture

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   React UI      │ ──── │   n8n Workflows │ ──── │   GitHub API    │
│   (Frontend)    │      │   (Backend)     │      │                 │
└─────────────────┘      └─────────────────┘      └─────────────────┘
                                │
                         ┌──────┴──────┐
                         │   OpenAI    │
                         │   Vision    │
                         └─────────────┘
```

## Getting Started

### Prerequisites

- Node.js 18+
- n8n (self-hosted or cloud)
- OpenAI API key (for diagram analysis)
- GitHub Personal Access Token

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd infra-code-generator
   ```

2. **Start the frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Import n8n workflows**
   - Open your n8n instance
   - Import the workflows from `n8n-workflows/` directory
   - Configure credentials (OpenAI, GitHub)

4. **Configure environment**
   - Set up your n8n webhook URLs
   - Configure CORS if needed

### Using Docker

```bash
docker-compose up -d
```

## Project Structure

```
infra-code-generator/
├── frontend/                 # React TypeScript frontend
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── services/         # API services
│   │   ├── store/            # Zustand state management
│   │   ├── types/            # TypeScript types
│   │   └── utils/            # Utility functions
│   └── package.json
├── n8n-workflows/            # n8n workflow definitions
│   ├── generate-code-workflow.json
│   ├── deploy-github-workflow.json
│   └── analyze-diagram-workflow.json
├── docker-compose.yml
└── README.md
```

## n8n Workflows

### 1. Generate Code Workflow
- **Endpoint**: `POST /webhook/generate-code`
- **Function**: Analyzes uploaded diagram and generates infrastructure code
- **Uses**: OpenAI Vision API for diagram analysis

### 2. Deploy GitHub Workflow
- **Endpoint**: `POST /webhook/deploy-github`
- **Function**: Creates GitHub repository and uploads generated files
- **Includes**: Auto-generated README, .gitignore, and GitHub Actions

### 3. Analyze Diagram Workflow
- **Endpoint**: `POST /webhook/analyze-diagram`
- **Function**: Quick analysis of diagram for preview purposes

## Supported Cloud Providers

| Provider | Terraform | Pulumi | CloudFormation | CDK | Bicep | Crossplane |
|----------|-----------|--------|----------------|-----|-------|------------|
| AWS      | Yes       | Yes    | Yes            | Yes | -     | Yes        |
| Azure    | Yes       | Yes    | -              | -   | Yes   | Yes        |
| GCP      | Yes       | Yes    | -              | -   | -     | Yes        |
| DigitalOcean | Yes   | Yes    | -              | -   | -     | -          |
| Linode   | Yes       | Yes    | -              | -   | -     | -          |

## Configuration

### Environment Variables

```env
# n8n Configuration
N8N_USER=admin
N8N_PASSWORD=your-secure-password

# OpenAI API (configure in n8n credentials)
OPENAI_API_KEY=sk-your-openai-api-key

# GitHub API (configure in n8n credentials)
GITHUB_TOKEN=ghp_your-github-token
```

## API Reference

### Generate Code

```bash
POST /api/generate-code
Content-Type: application/json

{
  "provider": "aws",
  "language": "terraform",
  "diagramBase64": "<base64-encoded-image>",
  "diagramType": "image/png",
  "diagramName": "architecture.png"
}
```

### Deploy to GitHub

```bash
POST /api/deploy-github
Content-Type: application/json

{
  "files": [...],
  "config": {
    "repoName": "my-infrastructure",
    "repoDescription": "Infrastructure as Code",
    "isPrivate": true,
    "branch": "main",
    "createActions": true,
    "actionsTriggers": ["push", "pull_request"]
  },
  "provider": "aws",
  "language": "terraform"
}
```

## License

MIT License - see LICENSE file for details
