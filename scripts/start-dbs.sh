#!/bin/bash

echo "🚀 Starting Separate MongoDB Instances..."

# Start the MongoDB instances
docker-compose up -d

echo ""
echo "✅ MongoDB instances are running:"
echo "   DIA App:    localhost:27017"
echo "   SV App:     localhost:27018"
echo "   Docs App:   localhost:27019"
echo ""
echo "🔧 To stop: docker-compose down"
echo "📝 To view logs: docker-compose logs -f" 