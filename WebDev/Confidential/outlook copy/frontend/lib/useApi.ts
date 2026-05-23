'use client';

import { useMemo } from 'react';
import { useMsal } from '@/lib/msal';
import { createApiClient } from '@/lib/api';

export function useApi() {
  const { instance, accounts } = useMsal();

  return useMemo(() => {
    const getToken = async () => {
      if (accounts.length === 0) return '';
      try {
        const result = await instance.acquireTokenSilent({
          scopes: ['User.Read'],
          account: accounts[0],
        });
        return result.accessToken;
      } catch {
        const result = await instance.acquireTokenPopup({
          scopes: ['User.Read'],
        });
        return result.accessToken;
      }
    };
    return createApiClient(getToken);
  }, [instance, accounts]);
}
