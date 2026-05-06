#!/bin/bash

# RareMarket Project Setup Script

echo "🚀 RareMarket Setup"
echo "===================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

echo "✓ Node.js $(node --version) found"

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB or use Docker."
    echo "   Run: docker-compose up mongodb"
else
    echo "✓ MongoDB found"
fi

# Backend setup
echo ""
echo "📦 Setting up Backend..."
cd backend
cp .env.example .env 2>/dev/null || true

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Dependencies already installed"
fi

echo "✓ Backend setup complete"
cd ..

# Frontend setup
echo ""
echo "📦 Setting up Frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Dependencies already installed"
fi

echo "✓ Frontend setup complete"
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Backend: cd backend && npm run dev"
echo "2. Frontend: cd frontend && npm run dev"
echo "3. Open http://localhost:5173 in your browser"
echo ""
echo "Or use Docker Compose:"
echo "  docker-compose up"
