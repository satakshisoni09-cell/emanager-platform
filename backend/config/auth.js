const { betterAuth } = require('better-auth');
const { mongodbAdapter } = require('better-auth/adapters/mongodb');
const mongoose = require('mongoose');

let authInstance = null;

const getAuth = () => {
  if (!authInstance) {
    if (!mongoose.connection || !mongoose.connection.db) {
      throw new Error('Mongoose must be connected to MongoDB before accessing Better Auth');
    }
    authInstance = betterAuth({
      database: mongodbAdapter(mongoose.connection.db),
      secret: process.env.BETTER_AUTH_SECRET || 'event_management_secret_key_2026_dev',
      baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:5000',
      trustedOrigins: [
        process.env.CLIENT_URL || 'http://localhost:5173',
        process.env.BETTER_AUTH_URL || 'http://localhost:5000'
      ],
      emailAndPassword: {
        enabled: true
      },
      socialProviders: {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID || '',
          clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
        }
      }
    });
  }
  return authInstance;
};

module.exports = { getAuth };
