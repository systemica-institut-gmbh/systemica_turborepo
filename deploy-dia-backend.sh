#!/bin/bash
set -e  # Exit on any error

echo "🧪 Running tests before deployment..."
cd apps/dia/backend
pnpm install
pnpm test

if [ $? -eq 0 ]; then
    echo "✅ Tests passed! Building Docker image..."
    cd ../../..
    docker build -f apps/dia/backend/Dockerfile -t dia-backend:latest .
    
    echo "🚀 Deploying to server..."
    # Add your deployment commands here
    # docker push your-registry/dia-backend:latest
    # ssh user@server "docker pull your-registry/dia-backend:latest && docker-compose up -d"
    
    echo "🎉 Deployment complete!"
else
    echo "❌ Tests failed! Deployment aborted."
    exit 1
fi

