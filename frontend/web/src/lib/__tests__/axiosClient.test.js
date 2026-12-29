import { resolveApiBaseUrl } from '../apiBaseUrl';

function successResponse(config, data) {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    request: {},
  };
}

function unauthorizedError(config) {
  const error = new Error('Unauthorized');
  error.config = config;
  error.response = {
    status: 401,
    statusText: 'Unauthorized',
    data: {},
    headers: {},
    config,
  };
  return error;
}

function loadClient(runtimeEnv) {
  jest.resetModules();
  sessionStorage.clear();
  localStorage.clear();

  jest.doMock('../runtimeEnv', () => ({
    getRuntimeEnv: () => runtimeEnv,
  }));

  const axios = require('axios');
  let currentAdapter;

  axios.defaults.adapter = (config) => currentAdapter(config);

  const api = require('../axiosClient').default;
  const tokenStorage = require('../tokenStorage');

  return {
    api,
    axios,
    tokenStorage,
    setAdapter: (adapter) => {
      currentAdapter = adapter;
    },
  };
}

describe('resolveApiBaseUrl', () => {
  test('development always uses relative URLs for the Vite proxy', () => {
    expect(
      resolveApiBaseUrl({
        isDev: true,
        configuredUrl: 'http://localhost:8000',
      }),
    ).toBe('');
    expect(
      resolveApiBaseUrl({
        isDev: true,
        configuredUrl: 'https://localhost:443',
      }),
    ).toBe('');
  });

  test('production uses configured API URL or same-origin, never port 8000 fallback', () => {
    expect(
      resolveApiBaseUrl({
        isDev: false,
        configuredUrl: 'https://gateway.example.test/',
      }),
    ).toBe('https://gateway.example.test');
    expect(
      resolveApiBaseUrl({ isDev: false, configuredUrl: undefined }),
    ).toBe('');
    expect(resolveApiBaseUrl({ isDev: false, configuredUrl: '' })).toBe('');
  });
});

describe('axios client configuration and refresh behavior', () => {
  test('development login request is relative and uses /api/auth/login/', async () => {
    const { api, setAdapter } = loadClient({
      DEV: true,
      VITE_API_URL: 'http://localhost:8000',
    });

    let capturedConfig;
    setAdapter((config) => {
      capturedConfig = config;
      return Promise.resolve(
        successResponse(config, {
          access: 'fake-access-token',
          refresh: 'fake-refresh-token',
        }),
      );
    });

    const response = await api.post('/api/auth/login/', {
      email: 'user@example.test',
      password: 'fake-password',
    });

    expect(response.status).toBe(200);
    expect(capturedConfig.baseURL).toBe('');
    expect(capturedConfig.url).toBe('/api/auth/login/');
  });

  test('production requests use same-origin when VITE_API_URL is absent', async () => {
    const { api, setAdapter } = loadClient({
      DEV: false,
      VITE_API_URL: undefined,
    });

    let capturedConfig;
    setAdapter((config) => {
      capturedConfig = config;
      return Promise.resolve(successResponse(config, []));
    });

    await api.get('/api/workspaces/list/');

    expect(capturedConfig.baseURL).toBe('');
    expect(capturedConfig.url).toBe('/api/workspaces/list/');
  });

  test('production requests use explicit configured gateway URL', async () => {
    const { api, setAdapter } = loadClient({
      DEV: false,
      VITE_API_URL: 'https://gateway.example.test/',
    });

    let capturedConfig;
    setAdapter((config) => {
      capturedConfig = config;
      return Promise.resolve(successResponse(config, []));
    });

    await api.get('/api/workspaces/list/');

    expect(capturedConfig.baseURL).toBe('https://gateway.example.test');
    expect(capturedConfig.url).toBe('/api/workspaces/list/');
  });

  test('request interceptor preserves Authorization and workspace headers', async () => {
    const { api, tokenStorage, setAdapter } = loadClient({
      DEV: true,
      VITE_API_URL: 'https://localhost:443',
    });

    tokenStorage.setTokens({
      accessToken: 'fake-access-token',
      refreshToken: 'fake-refresh-token',
    });
    localStorage.setItem('current_workspace_id', 'workspace-123');

    let capturedConfig;
    setAdapter((config) => {
      capturedConfig = config;
      return Promise.resolve(successResponse(config, { ok: true }));
    });

    await api.get('/api/workspaces/list/');

    expect(capturedConfig.headers.Authorization).toBe(
      'Bearer fake-access-token',
    );
    expect(capturedConfig.headers['X-Workspace-ID']).toBe('workspace-123');
  });

  test('concurrent 401 responses share one refresh call and retry with rotated token', async () => {
    const { api, tokenStorage, setAdapter } = loadClient({
      DEV: true,
      VITE_API_URL: 'https://localhost:443',
    });

    tokenStorage.setTokens({
      accessToken: 'old-access-token',
      refreshToken: 'old-refresh-token',
    });

    let refreshCalls = 0;
    const refreshedRequests = [];

    setAdapter((config) => {
      const url = config.url || '';

      if (url.includes('/api/auth/refresh/')) {
        refreshCalls += 1;
        const body = JSON.parse(config.data);
        expect(body).toEqual({ refresh: 'old-refresh-token' });
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve(
              successResponse(config, {
                access: 'new-access-token',
                refresh: 'new-refresh-token',
              }),
            );
          }, 20);
        });
      }

      if (config.headers.Authorization === 'Bearer old-access-token') {
        return Promise.reject(unauthorizedError(config));
      }

      refreshedRequests.push({
        url,
        authorization: config.headers.Authorization,
      });
      return Promise.resolve(successResponse(config, { ok: url }));
    });

    const [first, second] = await Promise.all([
      api.get('/api/workspaces/list/'),
      api.get('/api/workspaces/other/'),
    ]);

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(refreshCalls).toBe(1);
    expect(refreshedRequests).toEqual(
      expect.arrayContaining([
        {
          url: '/api/workspaces/list/',
          authorization: 'Bearer new-access-token',
        },
        {
          url: '/api/workspaces/other/',
          authorization: 'Bearer new-access-token',
        },
      ]),
    );
    expect(tokenStorage.getTokens()).toEqual({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    });
  });

  test('failed refresh clears tokens and redirects to login', async () => {
    const { api, tokenStorage, setAdapter } = loadClient({
      DEV: true,
      VITE_API_URL: 'https://localhost:443',
    });

    tokenStorage.setTokens({
      accessToken: 'expired-access-token',
      refreshToken: 'invalid-refresh-token',
    });
    localStorage.setItem('current_workspace_id', 'workspace-123');

    const logoutEvents = [];
    const listener = () => logoutEvents.push('auth:logout');
    window.addEventListener('auth:logout', listener);

    const location = { href: 'http://localhost:5173/workspaces' };
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: location,
    });

    setAdapter((config) => {
      if ((config.url || '').includes('/api/auth/refresh/')) {
        return Promise.reject(unauthorizedError(config));
      }
      return Promise.reject(unauthorizedError(config));
    });

    await expect(api.get('/api/workspaces/list/')).rejects.toBeTruthy();

    expect(tokenStorage.hasTokens()).toBe(false);
    expect(localStorage.getItem('current_workspace_id')).toBeNull();
    expect(logoutEvents).toContain('auth:logout');
    expect(location.href).toBe('/login');

    window.removeEventListener('auth:logout', listener);
  });
});
