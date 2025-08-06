// src/auth/msalConfig.js
import { PublicClientApplication, InteractionRequiredAuthError } from '@azure/msal-browser';

const msalConfig = {
  auth: {
    clientId: '9bd40dee-5e6c-4353-8a80-4e45cd39979d',
    authority: "https://login.microsoftonline.com/624e44d5-caaf-437d-8e2a-939ca43fc731",
    redirectUri: "http://localhost:5173/",
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  }
};

export const loginRequest = {
  scopes: ['User.Read', 'Mail.Read', 'openid', 'profile', 'email', 'offline_access'],
  prompt: 'consent' // Force consent prompt on first login
};

export const tokenRequest = {
  scopes: ['Mail.Read']
};

export const msalInstance = new PublicClientApplication(msalConfig);

// Initialize MSAL
msalInstance.initialize()
  .then(() => console.log("MSAL initialized"))
  .catch(err => console.error("MSAL initialization failed", err));

export { InteractionRequiredAuthError };