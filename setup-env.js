#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up environment files for all services...\n');

// Environment configurations for each service
const envConfigs = {
  'identity-reputation': `# Identity & Reputation Service Configuration
NODE_ENV=development
PORT=3004
API_VERSION=v1

# Database Configuration (MongoDB Atlas)
# Replace <db_password> with your actual MongoDB password
MONGODB_URI=mongodb://localhost:27017/nozama-identity
MONGODB_DB_NAME=nozama-identity

# Blockchain Configuration
BLOCKCHAIN_RPC_URL=http://127.0.0.1:8545
REPUTATION_CONTRACT_ADDRESS=

# Security Configuration
ADMIN_API_KEY=admin_secret_key_change_in_production
WEBHOOK_SECRET=webhook_secret_change_in_production

# API Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info`,

  'listing-service': `# Listing Service Configuration
NODE_ENV=development
PORT=3001

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/nozama-listings
MONGODB_DB_NAME=nozama-listings

# Blockchain Configuration
BLOCKCHAIN_RPC_URL=http://127.0.0.1:8545
LISTING_REGISTRY_ADDRESS=

# External Services
IDENTITY_SERVICE_URL=http://localhost:3004/api/v1
SEARCH_SERVICE_URL=http://localhost:3002/api/v1`,

  'search-discovery': `# Search & Discovery Service Configuration
NODE_ENV=development
PORT=3002

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/nozama-search
MONGODB_DB_NAME=nozama-search

# External Services
LISTING_SERVICE_URL=http://localhost:3001/api/v1
IDENTITY_SERVICE_URL=http://localhost:3004/api/v1

# Search Configuration
ELASTICSEARCH_URL=http://localhost:9200
SEARCH_CACHE_TTL=300`,

  'payment-service': `# Payment/Escrow Service Configuration
NODE_ENV=development
PORT=3005

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/nozama-payments
MONGODB_DB_NAME=nozama-payments

# Blockchain Configuration
BLOCKCHAIN_RPC_URL=http://127.0.0.1:8545
ESCROW_CONTRACT_ADDRESS=

# External Services
ORDER_SERVICE_URL=http://localhost:3003/api/v1
IDENTITY_SERVICE_URL=http://localhost:3004/api/v1`
};

// Create environment files for each service
Object.entries(envConfigs).forEach(([serviceName, envContent]) => {
  const servicePath = path.join(__dirname, 'services', serviceName);
  const envPath = path.join(servicePath, '.env');
  
  if (fs.existsSync(servicePath)) {
    if (!fs.existsSync(envPath)) {
      fs.writeFileSync(envPath, envContent);
      console.log(`✅ Created .env file for ${serviceName}`);
    } else {
      console.log(`⚠️  .env file already exists for ${serviceName}`);
    }
  } else {
    console.log(`⚠️  Service directory not found: ${serviceName}`);
  }
});

// Copy main env file
const mainEnvPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(mainEnvPath) && fs.existsSync(envExamplePath)) {
  fs.copyFileSync(envExamplePath, mainEnvPath);
  console.log('✅ Created main .env file from env.example');
}

console.log('\n🎯 Environment setup complete!');
console.log('\n📋 Next steps:');
console.log('1. Make sure MongoDB is running locally');
console.log('2. Run: npm run start:all');
console.log('\n💡 Note: Update MongoDB URIs in .env files if using a different database setup');