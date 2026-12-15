import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';

type MapsConfigStatus = 'idle' | 'loading' | 'ready' | 'missing_key';

interface GoogleMapsContextValue {
  isActivated: boolean;
  configStatus: MapsConfigStatus;
  mapId: string;
  hasApiKey: boolean;
  activateMaps: () => void;
}

const GoogleMapsContext = createContext<GoogleMapsContextValue | null>(null);

const BUILD_TIME_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
const BUILD_TIME_MAP_ID = (import.meta.env.VITE_GOOGLE_MAPS_MAP_ID ?? '').trim() || 'DEMO_MAP_ID';

export function GoogleMapsProvider({ children }: { children: ReactNode }) {
  const [isActivated, setIsActivated] = useState(false);
  const [apiKey, setApiKey] = useState<string>(BUILD_TIME_API_KEY);
  const [mapId, setMapId] = useState<string>(BUILD_TIME_MAP_ID);
  const [configStatus, setConfigStatus] = useState<MapsConfigStatus>(
    BUILD_TIME_API_KEY ? 'ready' : 'idle',
  );

  const activateMaps = useCallback(() => {
    setIsActivated(true);
  }, []);

  // If no key was injected at build time, check the runtime server config once when activated
  useEffect(() => {
    if (!isActivated || apiKey) return;

    let cancelled = false;
    setConfigStatus('loading');

    fetch('/api/maps/client-config', { method: 'GET' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { apiKey?: string; mapId?: string } | null) => {
        if (cancelled) return;
        const runtimeKey = typeof data?.apiKey === 'string' ? data.apiKey.trim() : '';
        const runtimeMapId = typeof data?.mapId === 'string' ? data.mapId.trim() : '';
        if (runtimeMapId) {
          setMapId(runtimeMapId);
        }
        if (runtimeKey) {
          setApiKey(runtimeKey);
          setConfigStatus('ready');
        } else {
          setConfigStatus('missing_key');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setConfigStatus('missing_key');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isActivated, apiKey]);

  const value = useMemo<GoogleMapsContextValue>(
    () => ({
      isActivated,
      configStatus,
      mapId,
      hasApiKey: Boolean(apiKey),
      activateMaps,
    }),
    [isActivated, configStatus, mapId, apiKey, activateMaps],
  );

  return (
    <GoogleMapsContext.Provider value={value}>
      {isActivated && apiKey ? (
        <APIProvider
          apiKey={apiKey}
          language="en"
          region="IN"
          libraries={['places', 'marker', 'core']}
        >
          {children}
        </APIProvider>
      ) : (
        children
      )}
    </GoogleMapsContext.Provider>
  );
}

export function useGoogleMapsConfig(): GoogleMapsContextValue {
  const ctx = useContext(GoogleMapsContext);
  if (!ctx) {
    throw new Error('useGoogleMapsConfig must be used inside GoogleMapsProvider');
  }
  return ctx;
}
