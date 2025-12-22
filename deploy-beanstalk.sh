#!/bin/bash

# AWS Beanstalk Deployment Script
# Usage: ./deploy-beanstalk.sh

set -e

# Configuration
IMAGE_NAME="dowlingit-com"
REGISTRY="your-docker-registry"  # Replace with your registry (ECR, Docker Hub, etc.)
TAG="latest"

echo "Building production Docker image..."

# Build production image with build arg
docker build \
  --build-arg BUILD_ENV=production \
  -t ${IMAGE_NAME}:${TAG} \
  .

echo "Tagging image for registry..."
docker tag ${IMAGE_NAME}:${TAG} ${REGISTRY}/${IMAGE_NAME}:${TAG}

echo "Pushing to registry..."
docker push ${REGISTRY}/${IMAGE_NAME}:${TAG}

echo "Production image ready for AWS Beanstalk deployment!"
echo "Registry: ${REGISTRY}/${IMAGE_NAME}:${TAG}"

# Optional: Deploy to Beanstalk (requires EB CLI)
# eb deploy --staged
