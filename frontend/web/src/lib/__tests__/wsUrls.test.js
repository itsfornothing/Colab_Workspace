import { getRuntimeEnv } from '../runtimeEnv';
import {
  callRoomWsPath,
  callSignalingWsPath,
  chatChannelWsPath,
  documentYjsConfig,
  notificationWsPath,
  resolveRuntimeWsUrl,
  resolveWsBaseUrl,
} from '../wsUrls';

jest.mock('../runtimeEnv', () => ({
  getRuntimeEnv: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe('resolveWsBaseUrl', () => {
  test('defaults to same-origin WebSocket protocol', () => {
    expect(
      resolveWsBaseUrl({ location: { protocol: 'http:', host: '127.0.0.1:5173' } }),
    ).toBe('ws://127.0.0.1:5173');
    expect(
      resolveWsBaseUrl({ location: { protocol: 'https:', host: 'app.example.test' } }),
    ).toBe('wss://app.example.test');
  });

  test('normalizes configured http(s) and ws(s) origins', () => {
    expect(
      resolveWsBaseUrl({
        configuredUrl: 'https://gateway.example.test/',
        location: { protocol: 'http:', host: 'localhost:5173' },
      }),
    ).toBe('wss://gateway.example.test');
    expect(
      resolveWsBaseUrl({
        configuredUrl: 'http://localhost:8444/',
        location: { protocol: 'https:', host: 'app.example.test' },
      }),
    ).toBe('ws://localhost:8444');
    expect(
      resolveWsBaseUrl({ configuredUrl: 'ws://localhost:8444/' }),
    ).toBe('ws://localhost:8444');
  });
});

describe('WebSocket endpoint paths and runtime resolution', () => {
  test('builds the exact backend paths required by each consumer', () => {
    expect(notificationWsPath('user/with space')).toBe(
      '/ws/notifications/user%2Fwith%20space/',
    );
    expect(callSignalingWsPath()).toBe('/ws/calls/');
    expect(chatChannelWsPath('channel-1')).toBe('/ws/chat/channel-1/');
    expect(callRoomWsPath('room-1')).toBe('/ws/calls/room-1/');
  });

  test('resolves runtime URLs through the configured gateway origin', () => {
    getRuntimeEnv.mockReturnValue({ VITE_WS_URL: 'https://gateway.example.test/' });

    expect(resolveRuntimeWsUrl('/ws/notifications/user-1/')).toBe(
      'wss://gateway.example.test/ws/notifications/user-1/',
    );
  });

  test('builds y-websocket config targeting /ws/docs/<id>/ with token params', () => {
    getRuntimeEnv.mockReturnValue({ VITE_WS_URL: 'https://gateway.example.test' });

    expect(documentYjsConfig('doc-123', 'jwt-token')).toEqual({
      serverUrl: 'wss://gateway.example.test/ws/docs',
      roomname: 'doc-123/',
      params: { token: 'jwt-token' },
    });

    expect(documentYjsConfig('doc-123', null)).toEqual({
      serverUrl: 'wss://gateway.example.test/ws/docs',
      roomname: 'doc-123/',
      params: {},
    });
  });
});
