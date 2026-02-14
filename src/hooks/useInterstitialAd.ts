import { useCallback, useRef, useState, useEffect } from 'react';
import { GoogleAdMob } from '@apps-in-toss/web-framework';

const DEFAULT_AD_GROUP_ID = 'ait.v2.live.0813ac450c854c3e';
const SHOW_FALLBACK_MS = 1200;

interface InterstitialAdCallback {
  onDismiss?: () => void;
}

export function useInterstitialAd(adGroupId: string = DEFAULT_AD_GROUP_ID) {
  const [loading, setLoading] = useState(true);
  const [adSupported, setAdSupported] = useState(true);
  const dismissCallbackRef = useRef<(() => void) | undefined>();
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>();

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = undefined;
    }
  };

  const runDismiss = () => {
    clearFallbackTimer();
    dismissCallbackRef.current?.();
    dismissCallbackRef.current = undefined;
  };

  useEffect(() => {
    let isAdUnsupported = false;
    try {
      isAdUnsupported = GoogleAdMob?.loadAppsInTossAdMob?.isSupported?.() === false;
    } catch {
      isAdUnsupported = true;
    }

    if (isAdUnsupported) {
      setAdSupported(false);
      setLoading(false);
      return;
    }

    setLoading(true);

    const cleanup = GoogleAdMob.loadAppsInTossAdMob({
      options: { adGroupId },
      onEvent: (event: any) => {
        if (event.type === 'loaded') {
          setLoading(false);
        }
      },
      onError: () => {
        setLoading(false);
      },
    });

    return () => {
      clearFallbackTimer();
      cleanup?.();
    };
  }, [adGroupId]);

  const reloadAd = useCallback(() => {
    if (!adSupported) return;
    setLoading(true);

    GoogleAdMob.loadAppsInTossAdMob({
      options: { adGroupId },
      onEvent: (event: any) => {
        if (event.type === 'loaded') {
          setLoading(false);
        }
      },
      onError: () => {
        setLoading(false);
      },
    });
  }, [adSupported, adGroupId]);

  const showInterstitialAd = useCallback(
    ({ onDismiss }: InterstitialAdCallback) => {
      let isAdUnsupported = false;
      try {
        isAdUnsupported = GoogleAdMob?.showAppsInTossAdMob?.isSupported?.() === false;
      } catch {
        isAdUnsupported = true;
      }

      if (!adSupported || isAdUnsupported) {
        onDismiss?.();
        return;
      }

      if (loading) {
        onDismiss?.();
        return;
      }

      dismissCallbackRef.current = onDismiss;
      clearFallbackTimer();
      fallbackTimerRef.current = setTimeout(() => {
        runDismiss();
      }, SHOW_FALLBACK_MS);

      try {
        GoogleAdMob.showAppsInTossAdMob({
          options: { adGroupId },
          onEvent: (event: any) => {
            switch (event.type) {
              case 'requested':
                setLoading(true);
                break;
              case 'dismissed':
                runDismiss();
                reloadAd();
                break;
              case 'failedToShow':
                runDismiss();
                break;
            }
          },
          onError: () => {
            runDismiss();
          },
        });
      } catch {
        runDismiss();
      }
    },
    [loading, adSupported, adGroupId, reloadAd],
  );

  return { loading, adSupported, showInterstitialAd };
}
