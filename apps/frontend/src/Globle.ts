const trimTrailingSlash = (url: string): string => url.replace(/\/+$/, "");

const DEFAULT_API_URL = "https://api.thecollabspace.co.uk/api";
const DEFAULT_WS_URL = "wss://api.thecollabspace.co.uk/ws";

const isBrowser = typeof window !== "undefined";
const isHttpsPage = isBrowser && window.location.protocol === "https:";

const resolveApiUrl = (): string => {
  const configured =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_EXPRESS_SERVER_URL ||
    DEFAULT_API_URL;

  const normalized = trimTrailingSlash(configured);
  if (isHttpsPage && normalized.startsWith("http://")) {
    return normalized.replace(/^http:\/\//, "https://");
  }
  return normalized;
};

const resolveWsUrl = (): string => {
  const configured =
    import.meta.env.VITE_WS_URL ||
    import.meta.env.VITE_WS_SERVER_URL ||
    DEFAULT_WS_URL;

  const normalized = trimTrailingSlash(configured);
  if (isHttpsPage && normalized.startsWith("ws://")) {
    return normalized.replace(/^ws:\/\//, "wss://");
  }
  return normalized;
};

export const IP_ADDRESS =
  import.meta.env.VITE_SERVER_IP ||
  (isBrowser ? window.location.hostname : "localhost");

export const EXPRESS_SERVER_URL = resolveApiUrl();

export const WS_SERVER_URL = resolveWsUrl();
