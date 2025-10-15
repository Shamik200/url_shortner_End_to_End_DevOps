# URL Shortener Microservices Application

A full-stack URL shortener application built with microservices architecture and modern DevOps practices.

## Features

- Shorten long URLs to easy-to-share short codes
- Redirect users from short codes to original URLs
- React frontend with form to create and list shortened URLs
- Microservices architecture with separate shortening and redirection services
- Docker and Kubernetes ready
- DevSecOps practices with security scanning and resource limits
- CI/CD pipeline using GitHub Actions

## Architecture

- Frontend: React application
- Shortener Service: Node.js/Express microservice for URL shortening
- Redirect Service: Node.js/Express microservice for URL redirection
- Database: MongoDB for storing URL mappings

## Local Development

### Prerequisites

- Node.js 18 or later
- Docker and Docker Compose
- MongoDB (if running services directly)

### Running with Docker Compose

```bash
# Build and start all services
docker compose up --build

# Access the services:
# Frontend: http://localhost:3000
# Shortener Service: http://localhost:3001
# Redirect Service: http://localhost:3002
```

### Running Services Individually

```bash
# Start MongoDB (if not using Docker)
mongod

# Shortener Service
cd services/shortener-service
npm install
npm start

# Redirect Service
cd services/redirect-service
npm install
npm start

# Frontend
cd frontend
npm install
npm start
```

## Deployment

### Prerequisites

- AWS Account with EKS permissions
- Terraform installed
- kubectl configured
- GitHub repository secrets set up:
  - AWS_ACCESS_KEY_ID
  - AWS_SECRET_ACCESS_KEY

### Infrastructure Setup with Terraform

```bash
cd infrastructure/terraform
terraform init
terraform plan
terraform apply
```

### Manual Kubernetes Deployment

```bash
# Apply Kubernetes manifests
kubectl apply -f infrastructure/kubernetes/config.yaml
kubectl apply -f infrastructure/kubernetes/shortener-service.yaml
kubectl apply -f infrastructure/kubernetes/redirect-service.yaml
kubectl apply -f infrastructure/kubernetes/frontend.yaml
```

## CI/CD Pipeline

The GitHub Actions workflow (`ci-cd.yml`) handles:

1. Running tests for all services
2. Security scanning with Trivy
3. Building and pushing Docker images
4. Deploying to AWS EKS (on main branch)

## Security Features

- Non-root containers
- Resource limits in Kubernetes
- Trivy vulnerability scanning
- CORS enabled
- Environment variables for configuration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License