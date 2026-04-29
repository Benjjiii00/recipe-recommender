#!/usr/bin/env node

/**
 * Deployment Helper Script
 * 
 * This script helps generate required deployment configuration.
 * Run: node deploy-helper.js
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

console.log('\n🚀 FlavorTown Deployment Helper\n');

// Generate JWT Secret
const jwtSecret = crypto.randomBytes(32).toString('hex');
console.log('✓ Generated JWT_SECRET:');
console.log(`  ${jwtSecret}\n`);

// Generate example .env for backend
const envContent = `# FlavorTown Backend - Production Environment
# Generated: ${new Date().toISOString()}

# PostgreSQL Connection String (from Render, Railway, or Supabase)
DATABASE_URL="postgresql://user:password@host:5432/flavortown"

# JWT Secret (COPY FROM ABOVE)
JWT_SECRET="${jwtSecret}"

# Server Configuration
PORT=10000
NODE_ENV="production"

# CORS: Set to your frontend URL
CORS_ORIGIN="https://yourdomain.vercel.app"
`;

// Save to file
const envPath = path.join(__dirname, '.env.production');
fs.writeFileSync(envPath, envContent);
console.log(`✓ Created .env.production file\n`);

// Generate frontend env example
const frontendEnvContent = `# FlavorTown Frontend - Production Environment
VITE_API_URL="https://your-backend.onrender.com"
`;

const frontendEnvPath = path.join(__dirname, 'client', '.env.production');
fs.writeFileSync(frontendEnvPath, frontendEnvContent);
console.log(`✓ Created client/.env.production file\n`);

// Summary
console.log('📋 DEPLOYMENT CHECKLIST:\n');
console.log('[ ] 1. Create PostgreSQL database');
console.log('[ ] 2. Get DATABASE_URL connection string');
console.log('[ ] 3. Update .env files with your URLs');
console.log('[ ] 4. Deploy backend to Render/Railway');
console.log('[ ] 5. Run: npx prisma migrate deploy');
console.log('[ ] 6. Run: npx node seed.js');
console.log('[ ] 7. Deploy frontend to Vercel/Netlify');
console.log('[ ] 8. Set VITE_API_URL to your backend URL');
console.log('[ ] 9. Test at your live URL');
console.log('[ ] 10. Share your app!\n');

console.log('📖 Read DEPLOY.md for detailed instructions');
console.log('⚡ Read QUICK_DEPLOY.md for fast setup\n');

console.log('✅ Helper complete!\n');
