'use client';

import {
  MsalProvider as MsalReactProvider,
  useMsal,
  useIsAuthenticated,
} from '@azure/msal-react';
import { PublicClientApplication, Configuration, EventType } from '@azure/msal-browser';
import { useEffect, useState } from 'react';

function getMsalConfig(): Configuration {
  return {
    auth: {
      clientId: process.env.NEXT_PUBLIC_AZURE_CLIENT_ID || '',
      authority: `https://login.microsoftonline.com/${process.env.NEXT_PUBLIC_AZURE_TENANT_ID || 'common'}`,
      redirectUri: process.env.NEXT_PUBLIC_REDIRECT_URI || 'http://localhost:3000',
    },
    cache: {
      cacheLocation: 'sessionStorage',
      storeAuthStateInCookie: false,
    },
  };
}

let msalInstance: PublicClientApplication | null = null;
let msalInitPromise: Promise<void> | null = null;

function getMsalInstance() {
  if (!msalInstance) {
    msalInstance = new PublicClientApplication(getMsalConfig());
    msalInitPromise = msalInstance.initialize();
  }
  return msalInstance;
}

export function MsalProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [instance] = useState(() => getMsalInstance());

  useEffect(() => {
    msalInitPromise!.then(() => {
      // Set the first account as active if available
      if (!instance.getActiveAccount() && instance.getAllAccounts().length > 0) {
        instance.setActiveAccount(instance.getAllAccounts()[0]);
      }
      // Listen for login success to set active account
      instance.addEventCallback((event) => {
        if (event.eventType === EventType.LOGIN_SUCCESS && event.payload) {
          const payload = event.payload as { account?: unknown };
          if (payload.account) {
            instance.setActiveAccount(payload.account as ReturnType<typeof instance.getActiveAccount>);
          }
        }
      });
      setIsReady(true);
    });
  }, [instance]);

  if (!isReady) {
    return null; // Don't render children until MSAL is initialized
  }

  return <MsalReactProvider instance={instance}>{children}</MsalReactProvider>;
}

export { useMsal, useIsAuthenticated };

// Uses only User.Read (delegated) - backend uses Client Credentials for mail
export const loginRequest = {
  scopes: ['User.Read', 'openid', 'profile'],
};
