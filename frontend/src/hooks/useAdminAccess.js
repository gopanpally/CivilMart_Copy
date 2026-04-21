'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { ensureUserProfile, fetchUserRole } from '@/lib/userRoles';

export function useAdminAccess() {
  const [accessState, setAccessState] = useState('loading');
  const [error, setError] = useState('');
  const [session, setSession] = useState(null);

  useEffect(() => {
    let mounted = true;
    const accessDelayStart = Date.now();

    async function resolveAccess(nextSession) {
      const waitForMinimumDelay = async () => {
        const elapsed = Date.now() - accessDelayStart;
        const remaining = Math.max(0, 450 - elapsed);
        if (remaining > 0) {
          await new Promise((resolve) => setTimeout(resolve, remaining));
        }
      };

      if (!nextSession?.user) {
        await waitForMinimumDelay();
        if (mounted) {
          setAccessState('guest');
          setSession(null);
        }
        return;
      }

      try {
        await ensureUserProfile(nextSession.user);
        const role = await fetchUserRole(nextSession.user.id);
        await waitForMinimumDelay();
        if (!mounted) {
          return;
        }

        setSession(nextSession);
        setAccessState(role === 'admin' ? 'allowed' : 'forbidden');
        setError('');
      } catch (err) {
        await waitForMinimumDelay();
        if (!mounted) {
          return;
        }

        setSession(nextSession);
        setAccessState('forbidden');
        setError(err.message || 'Failed to validate admin access.');
      }
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) {
        return;
      }

      resolveAccess(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      resolveAccess(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  return {
    accessState,
    accessError: error,
    session,
  };
}
