import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  baseURL: window.location.origin // Uses Vite proxy (/api/auth) or backend URL
});

export const { signIn, signUp, signOut, useSession } = authClient;
