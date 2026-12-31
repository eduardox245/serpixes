import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NativeModules, StyleSheet, View } from 'react-native';
import {
  WebView,
  type WebViewMessageEvent,
  type WebViewProps,
} from 'react-native-webview';
import { offlineRunnerClient } from './runnerClient';
import { attachSfxDispatcher } from '../audio/sfxService';

interface LocalRunnerServerNative {
  start(): Promise<string>;
  stop(): Promise<boolean>;
}

interface WebViewHandle {
  injectJavaScript: (script: string) => void;
}

const TypedWebView = WebView as unknown as React.ComponentType<
  WebViewProps & { ref?: React.Ref<WebViewHandle> }
>;

const LocalRunnerServer = NativeModules.LocalRunnerServer as LocalRunnerServerNative | undefined;

export const OfflineRunnerHost = React.memo(function OfflineRunnerHost({
  onServerReady,
  onServerError,
}: {
  onServerReady?: (url: string) => void;
  onServerError?: (message: string) => void;
}) {
  const webViewRef = useRef<WebViewHandle | null>(null);
  const [baseUrl, setBaseUrl] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const restartWebView = useCallback(() => {
    offlineRunnerClient.markNotReady();
    setReloadKey((prev) => prev + 1);
  }, []);

  const dispatchToWebView = useCallback((rawJson: string) => {
    const escaped = JSON.stringify(rawJson);
    webViewRef.current?.injectJavaScript(
      `window.__serpixesDispatch && window.__serpixesDispatch(${escaped}); true;`
    );
  }, []);

  useEffect(() => {
    offlineRunnerClient.attach(dispatchToWebView, restartWebView);
    attachSfxDispatcher((jsCode) => {
      webViewRef.current?.injectJavaScript(jsCode);
    });
    return () => attachSfxDispatcher(null);
  }, [dispatchToWebView, restartWebView]);

  useEffect(() => {
    let active = true;
    async function bootServer() {
      if (!LocalRunnerServer) {
        onServerError?.('Módulo nativo LocalRunnerServer no disponible.');
        return;
      }
      try {
        const url = await LocalRunnerServer.start();
        if (!active) return;
        setBaseUrl(url);
        onServerReady?.(url);
      } catch (err) {
        if (!active) return;
        onServerError?.(err instanceof Error ? err.message : String(err));
      }
    }
    void bootServer();
    return () => {
      active = false;
    };
  }, [onServerReady, onServerError]);

  const handleMessage = useCallback((event: WebViewMessageEvent) => {
    offlineRunnerClient.handleMessage(event.nativeEvent.data);
  }, []);

  if (!baseUrl) return null;

  return (
    <View style={styles.hidden} pointerEvents="none" accessible={false}>
      <TypedWebView
        key={reloadKey}
        ref={webViewRef}
        source={{ uri: `${baseUrl}/index.html` }}
        originWhitelist={['http://127.0.0.1:*', 'http://localhost:*', 'about:*', 'data:*']}
        javaScriptEnabled
        domStorageEnabled
        onMessage={handleMessage}
        onRenderProcessGone={restartWebView}
        onError={(e) => onServerError?.(e.nativeEvent.description)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
    left: -9999,
    top: -9999,
  },
});
