/**
 * Opt-in live authentication integration test.
 *
 * Runs the real frontend Axios client through a running Vite dev server (which
 * proxies /api to the HTTPS API gateway). Enable only when the gateway and a
 * test account are available:
 *
 *   LIVE_AUTH_GATEWAY_E2E=1
 *   LIVE_FRONTEND_URL=http://127.0.0.1:5173
 *   LIVE_AUTH_EMAIL=...
 *   LIVE_AUTH_PASSWORD=...
 *
 * Credentials and tokens are never written to test output.
 */

const liveEnabled = process.env.LIVE_AUTH_GATEWAY_E2E === '1';
const describeLive = liveEnabled ? describe : describe.skip;

function createStageError(stage, error) {
  const status = error?.response?.status;
  const suffix = status ? ` (HTTP ${status})` : '';
  return new Error(`Live authentication integration failed at "${stage}"${suffix}`);
}

describeLive('live authentication through the Vite /api gateway proxy', () => {
  test('logs in, lists workspaces, refreshes an expired access token, and retries', async () => {
    const frontendUrl = (
      process.env.LIVE_FRONTEND_URL || 'http://127.0.0.1:5173'
    ).replace(/\/+$/, '');
    const email = process.env.LIVE_AUTH_EMAIL;
    const password = process.env.LIVE_AUTH_PASSWORD;

    if (!email || !password) {
      throw new Error(
        'LIVE_AUTH_EMAIL and LIVE_AUTH_PASSWORD are required when LIVE_AUTH_GATEWAY_E2E=1.',
      );
    }

    jest.resetModules();
    sessionStorage.clear();
    localStorage.clear();
    jest.doMock('../lib/runtimeEnv', () => ({
      getRuntimeEnv: () => ({
        DEV: false,
        VITE_API_URL: frontendUrl,
      }),
    }));

    const api = require('../lib/axiosClient').default;
    const tokenStorage = require('../lib/tokenStorage');
    // Use Node's HTTP adapter so jsdom CORS semantics do not block the local
    // Vite proxy; browser CORS behavior is exercised by the live browser flow.
    api.defaults.adapter = 'http';

    let logoutEvents = 0;
    const onLogout = () => {
      logoutEvents += 1;
    };
    window.addEventListener('auth:logout', onLogout);

    try {
      let loginResponse;
      try {
        loginResponse = await api.post('/api/auth/login/', {
          email,
          password,
        });
      } catch (error) {
        throw createStageError('login', error);
      }

      expect(loginResponse.status).toBe(200);
      expect(typeof loginResponse.data?.access).toBe('string');
      expect(typeof loginResponse.data?.refresh).toBe('string');

      tokenStorage.setTokens({
        accessToken: loginResponse.data.access,
        refreshToken: loginResponse.data.refresh,
      });

      let workspaceResponse;
      try {
        workspaceResponse = await api.get('/api/workspaces/list/');
      } catch (error) {
        throw createStageError('workspace list after login', error);
      }
      expect(workspaceResponse.status).toBe(200);
      expect(workspaceResponse.data).toBeDefined();

      const invalidAccessToken = 'invalid-access-token-for-refresh-test';
      tokenStorage.setTokens({ accessToken: invalidAccessToken });

      let retriedResponse;
      try {
        retriedResponse = await api.get('/api/workspaces/list/');
      } catch (error) {
        throw createStageError('token refresh and retry', error);
      }

      expect(retriedResponse.status).toBe(200);
      expect(logoutEvents).toBe(0);

      const rotatedTokens = tokenStorage.getTokens();
      expect(typeof rotatedTokens.accessToken).toBe('string');
      expect(rotatedTokens.accessToken).not.toBe(invalidAccessToken);
      expect(typeof rotatedTokens.refreshToken).toBe('string');
    } finally {
      window.removeEventListener('auth:logout', onLogout);
    }
  });
});
