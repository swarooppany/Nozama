#!/bin/bash

echo "🚀 Nozama E-Commerce Platform - Manual Start Guide"
echo "=================================================="
echo ""
echo "This guide will help you start all services manually."
echo "You can run each command in a separate terminal window."
echo ""

echo "📋 Prerequisites:"
echo "✅ MongoDB is running"
echo "✅ All dependencies are installed"
echo ""

echo "🎯 Start Services (each in a separate terminal):"
echo ""

echo "1. 📦 Blockchain (Terminal 1):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05"
echo "   npx hardhat node"
echo ""

echo "2. 📋 Listing Service (Terminal 2):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05/services/listing-service"
echo "   npm run dev"
echo ""

echo "3. 🔍 Search & Discovery Service (Terminal 3):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05/services/search-discovery"
echo "   npm run dev"
echo ""

echo "4. 🆔 Identity & Reputation Service (Terminal 4):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05/services/identity-reputation"
echo "   npm run dev"
echo ""

echo "5. 💳 Payment/Escrow Service (Terminal 5):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05/services/payment-service"
echo "   npm run dev"
echo ""

echo "6. 📦 Order Service (Terminal 6):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05"
echo "   node services/order-service/index.js"
echo ""

echo "7. 🌐 Frontend (Terminal 7):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05/frontend"
echo "   npm run dev"
echo ""

echo "🔧 Optional - Deploy Contracts (after blockchain is running):"
echo "   cd /Users/I528963/Documents/BITS/Sem-3/API/APIBP-20242YB-Team-05"
echo "   npx hardhat run scripts/deploy.js --network localhost"
echo ""

echo "🌐 Service URLs:"
echo "   Frontend:              http://localhost:5173"
echo "   Order Service:         http://localhost:3003"
echo "   Listing Service:       http://localhost:3001"
echo "   Search Service:        http://localhost:3002"
echo "   Identity Service:      http://localhost:3004"
echo "   Payment Service:       http://localhost:3005"
echo "   Blockchain RPC:        http://localhost:8545"
echo ""

echo "💡 Tips:"
echo "   - Wait for each service to fully start before starting the next"
echo "   - Check logs for any errors"
echo "   - Make sure ports are not already in use"
echo "   - MongoDB must be running for database services"
echo ""