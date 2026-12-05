const trimTrailingSlash = (url: string): string => url.replace(/\/+$/, "");

const isBrowser = typeof window !== "undefined";
const isHttpsPage = isBrowser && window.location.protocol === "https:";

const resolveApiUrl = (): string => {
  const configured =
    import.meta.env.VITE_API_URL || import.meta.env.VITE_EXPRESS_SERVER_URL;

  if (configured) {
    const normalized = trimTrailingSlash(configured);
    if (isHttpsPage && normalized.startsWith("http://")) {
      return normalized.replace(/^http:\/\//, "https://");
    }
    return normalized;
  }

  if (isBrowser && !import.meta.env.DEV) {
    return `${window.location.origin}/api`;
  }

  const host = import.meta.env.VITE_SERVER_IP || "localhost";
  return `http://${host}:3000`;
};

const resolveWsUrl = (): string => {
  const configured =
    import.meta.env.VITE_WS_URL || import.meta.env.VITE_WS_SERVER_URL;

  if (configured) {
    const normalized = trimTrailingSlash(configured);
    if (isHttpsPage && normalized.startsWith("ws://")) {
      return normalized.replace(/^ws:\/\//, "wss://");
    }
    return normalized;
  }

  if (isBrowser && !import.meta.env.DEV) {
    const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${wsProtocol}//${window.location.host}/ws`;
  }

  const host = import.meta.env.VITE_SERVER_IP || "localhost";
  return `ws://${host}:5000`;
};

export const IP_ADDRESS =
  import.meta.env.VITE_SERVER_IP ||
  (isBrowser ? window.location.hostname : "localhost");

export const EXPRESS_SERVER_URL = resolveApiUrl();

export const WS_SERVER_URL = resolveWsUrl();
