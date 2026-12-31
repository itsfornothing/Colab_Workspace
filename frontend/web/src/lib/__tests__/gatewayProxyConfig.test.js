import { spawnSync } from 'node:child_process';
import path from 'node:path';
import {
  createDevProxy,
  resolveGatewayTarget,
} from '../gatewayProxyConfig';

const webRoot = path.resolve(__dirname, '../../..');

function loadViteConfig(viteApiUrl) {
  const env = { ...process.env };
  if (viteApiUrl === undefined) {
    delete env.VITE_API_URL;
  } else {
    env.VITE_API_URL = viteApiUrl;
  }

  const script = `
    import { loadConfigFromFile } from 'vite';
    const result = await loadConfigFromFile(
      { command: 'serve', mode: 'test' },
      'vite.config.js',
      process.cwd(),
    );
    const server = result?.config?.server || {};
    const proxy = server.proxy || {};
    const apiProxy = proxy['/api'] || {};
    const wsProxy = proxy['/ws'] || {};
    console.log(JSON.stringify({
      port: server.port,
      hasHttpsServer: Boolean(server.https),
      proxyKeys: Object.keys(proxy),
      target: apiProxy.target,
      changeOrigin: apiProxy.changeOrigin,
      secure: apiProxy.secure,
      hasRewrite: Object.prototype.hasOwnProperty.call(apiProxy, 'rewrite'),
      wsTarget: wsProxy.target,
      wsChangeOrigin: wsProxy.changeOrigin,
      wsSecure: wsProxy.secure,
      wsEnabled: wsProxy.ws,
      pluginCount: (result?.config?.plugins || []).length,
      hasAlias: Boolean(result?.config?.resolve?.alias?.['@']),
    }));
  `;

  return spawnSync(
    process.execPath,
    ['--input-type=module', '-e', script],
    { cwd: webRoot, env, encoding: 'utf8' },
  );
}

describe('gateway proxy configuration', () => {
  test('resolves the configured HTTPS gateway origin', () => {
    expect(resolveGatewayTarget('https://localhost:8444')).toBe(
      'https://localhost:8444',
    );
    expect(resolveGatewayTarget('https://localhost:443')).toBe(
      'https://localhost',
    );
  });

  test('creates /api and /ws proxies with changeOrigin and local self-signed handling', () => {
    const proxy = createDevProxy('https://localhost:443');

    expect(Object.keys(proxy)).toEqual(['/api', '/ws']);
    expect(proxy['/api']).toEqual({
      target: 'https://localhost',
      changeOrigin: true,
      secure: false,
    });
    expect(proxy['/api'].rewrite).toBeUndefined();
    expect(proxy['/ws']).toEqual({
      target: 'https://localhost',
      changeOrigin: true,
      secure: false,
      ws: true,
    });
  });

  test('keeps certificate verification for non-local HTTPS gateway targets', () => {
    const proxy = createDevProxy('https://gateway.example.test');

    expect(proxy['/api']).toEqual({
      target: 'https://gateway.example.test',
      changeOrigin: true,
      secure: true,
    });
    expect(proxy['/ws']).toEqual({
      target: 'https://gateway.example.test',
      changeOrigin: true,
      secure: true,
      ws: true,
    });
  });

  test('vite config preserves port 5173, plugin, alias, and appends gateway proxy', () => {
    const result = loadViteConfig('https://localhost:443');

    expect(result.status).toBe(0);
    const config = JSON.parse(result.stdout.trim());
    expect(config).toMatchObject({
      port: 5173,
      hasHttpsServer: false,
      proxyKeys: ['/api', '/ws'],
      target: 'https://localhost',
      changeOrigin: true,
      secure: false,
      hasRewrite: false,
      wsTarget: 'https://localhost',
      wsChangeOrigin: true,
      wsSecure: false,
      wsEnabled: true,
      hasAlias: true,
    });
    expect(config.pluginCount).toBeGreaterThan(0);
  });

  test('rejects direct workspace-service target', () => {
    expect(() => resolveGatewayTarget('http://localhost:8000')).toThrow(
      /direct service port 8000/i,
    );
    expect(() => resolveGatewayTarget('https://localhost:8001')).toThrow(
      /direct service port 8001/i,
    );
  });

  test('rejects missing gateway URL during Vite development startup', () => {
    const result = loadViteConfig(undefined);
    const output = `${result.stdout}\n${result.stderr}`;

    expect(result.status).not.toBe(0);
    expect(output).toMatch(/VITE_API_URL is not configured/i);
  });

  test('rejects invalid and non-HTTPS gateway URLs clearly', () => {
    expect(() => resolveGatewayTarget('not-a-url')).toThrow(
      /VITE_API_URL is invalid/i,
    );
    expect(() => resolveGatewayTarget('http://localhost:8081')).toThrow(
      /must use https:\/\//i,
    );
    expect(() => resolveGatewayTarget('https://localhost:443/api')).toThrow(
      /origin only/i,
    );

    const result = loadViteConfig('not-a-url');
    const output = `${result.stdout}\n${result.stderr}`;
    expect(result.status).not.toBe(0);
    expect(output).toMatch(/VITE_API_URL is invalid/i);
  });
});
