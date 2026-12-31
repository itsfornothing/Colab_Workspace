import { getRuntimeEnv } from './runtimeEnv';

/**
 * Resolve the WebSocket origin used by the frontend.
 *
 * Production uses VITE_WS_URL when configured; otherwise WebSockets are
 * same-origin with the app so the API gateway handles both HTTP and WS.
 * Development intentionally defaults to the current Vite origin as well,
 * relying on the Vite /ws proxy to forward to the gateway.
 */
export function resolveWsBaseUrl({ configuredUrl, location } = {}) {
  const raw = typeof configuredUrl === 'string' ? configuredUrl.trim() : '';

  if (raw) {
    const normalized = raw.replace(/^http(s?):\/\//i, (_match, secure) => `ws${secure}://`);
    return normalized.replace(/\/+$/, '');
  }

  const currentLocation =
    location ?? (typeof window !== 'undefined' ? window.location : undefined);

  if (!currentLocation?.protocol || !currentLocation?.host) {
    return '';
  }

  const protocol = currentLocation.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${currentLocation.host}`;
}

export function resolveRuntimeWsUrl(path) {
  const env = getRuntimeEnv();
  const location = typeof window !== 'undefined' ? window.location : undefined;
  const base = resolveWsBaseUrl({
    configuredUrl: env?.VITE_WS_URL,
    location,
  });
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function notificationWsPath(userId) {
  return `/ws/notifications/${encodeURIComponent(userId)}/`;
}

export function callSignalingWsPath() {
  return '/ws/calls/';
}

export function chatChannelWsPath(channelId) {
  return `/ws/chat/${encodeURIComponent(channelId)}/`;
}

export function callRoomWsPath(roomId) {
  return `/ws/calls/${encodeURIComponent(roomId)}/`;
}

/**
 * y-websocket appends `/<roomname>` and query params to `serverUrl`.
 * The collaboration consumer expects `/ws/docs/<document_id>/` and reads the
 * JWT from the `token` query parameter, so the trailing slash belongs to the
 * room name rather than being appended after the query string.
 */
export function documentYjsConfig(docId, token) {
  return {
    serverUrl: resolveRuntimeWsUrl('/ws/docs'),
    roomname: `${docId}/`,
    params: token ? { token } : {},
  };
}
