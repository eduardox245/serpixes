export interface DesktopGoogleAuthResult {
  ok: boolean;
  idToken?: string;
  accessToken?: string;
  errorCode?: 'cancelled' | 'timeout' | 'config' | 'exchange_failed';
  errorMessage?: string;
}

declare global {
  interface DesktopBridge {
    isDesktop: boolean;
    platform: string;
    windowControl: (action: 'minimize' | 'maximize' | 'close') => Promise<boolean>;
    setTheme: (theme: 'light' | 'dark') => Promise<void>;
    storageGet: (key: string) => Promise<unknown>;
    storageSet: (key: string, value: unknown) => Promise<boolean>;
    storageRemove: (key: string) => Promise<boolean>;
    readLegacySave: () => Promise<unknown>;
    getUserDataPath: () => Promise<string>;
    signInWithGoogleDesktop?: (opts: { clientId: string }) => Promise<DesktopGoogleAuthResult>;
  }

  interface Window {
    desktopBridge?: DesktopBridge;
  }
}

export {};
