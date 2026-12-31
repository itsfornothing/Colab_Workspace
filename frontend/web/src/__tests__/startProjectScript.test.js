import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const repoRoot = path.resolve(__dirname, '../../../..');
const scriptPath = path.join(repoRoot, 'start-project.ps1');
const composePath = path.join(repoRoot, 'docker-compose.yml');

function getPowerShellCommand() {
  const candidates =
    process.platform === 'win32'
      ? ['powershell.exe', 'pwsh']
      : ['pwsh', 'powershell'];

  for (const candidate of candidates) {
    const probe = spawnSync(
      candidate,
      [
        '-NoProfile',
        '-NonInteractive',
        '-Command',
        '$PSVersionTable.PSVersion.Major',
      ],
      { encoding: 'utf8' },
    );
    if (probe.status === 0) return candidate;
  }
  return null;
}

const powerShell = getPowerShellCommand();
const describeWithPowerShell = powerShell ? describe : describe.skip;

function psQuote(value) {
  return `'${value.replace(/'/g, "''")}'`;
}

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'cws-start-project-'));
}

function runPowerShell(command) {
  return spawnSync(
    powerShell,
    [
      '-NoProfile',
      '-NonInteractive',
      '-ExecutionPolicy',
      'Bypass',
      '-Command',
      command,
    ],
    { encoding: 'utf8' },
  );
}

function runEnvUpdate(tempDir, initialLines, gatewayUrl, newline = '\n') {
  const envPath = path.join(tempDir, '.env');
  if (initialLines !== null) {
    fs.writeFileSync(envPath, initialLines.join(newline), 'utf8');
  }

  const command = `
    $ErrorActionPreference = 'Stop'
    . ${psQuote(scriptPath)} 6>$null
    $result = Update-FrontendEnvFile -EnvPath ${psQuote(envPath)} -GatewayUrl ${psQuote(gatewayUrl)}
    $result | ConvertTo-Json -Compress
  `;

  const result = runPowerShell(command);
  expect(result.status).toBe(0);
  const parsed = JSON.parse(result.stdout.trim());
  const envContent = fs.existsSync(envPath)
    ? fs.readFileSync(envPath, 'utf8')
    : null;

  return { result, parsed, envContent };
}

describeWithPowerShell('start-project.ps1 gateway/config handling', () => {
  let tempDir;

  beforeEach(() => {
    tempDir = makeTempDir();
  });

  afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  test('derives gateway HTTP/HTTPS ports from the actual Compose file', () => {
    const command = `
      $ErrorActionPreference = 'Stop'
      . ${psQuote(scriptPath)} 6>$null
      $ports = Get-GatewayPublishedPorts -ComposePath ${psQuote(composePath)}
      $ports | ConvertTo-Json -Compress
    `;

    const result = runPowerShell(command);
    expect(result.status).toBe(0);
    expect(JSON.parse(result.stdout.trim())).toMatchObject({
      HttpPort: 80,
      HttpsPort: 443,
    });
  });

  test('derives non-default gateway ports from fixture Compose config', () => {
    const fixtureCompose = path.join(tempDir, 'docker-compose.yml');
    fs.writeFileSync(
      fixtureCompose,
      [
        'services:',
        '  gateway:',
        '    ports:',
        "      - '8081:80'",
        "      - '8444:443'",
      ].join('\n'),
      'utf8',
    );

    const command = `
      $ErrorActionPreference = 'Stop'
      . ${psQuote(scriptPath)} 6>$null
      $ports = Get-GatewayPublishedPorts -ComposePath ${psQuote(fixtureCompose)}
      $ports | ConvertTo-Json -Compress
    `;

    const result = runPowerShell(command);
    expect(result.status).toBe(0);
    expect(JSON.parse(result.stdout.trim())).toMatchObject({
      HttpPort: 8081,
      HttpsPort: 8444,
    });
  });

  test('fails clearly when the gateway HTTPS Compose mapping is missing', () => {
    const fixtureCompose = path.join(tempDir, 'docker-compose.yml');
    fs.writeFileSync(
      fixtureCompose,
      [
        'services:',
        '  gateway:',
        '    ports:',
        "      - '8081:80'",
      ].join('\n'),
      'utf8',
    );

    const command = `
      $ErrorActionPreference = 'Stop'
      . ${psQuote(scriptPath)} 6>$null
      try {
        Get-GatewayPublishedPorts -ComposePath ${psQuote(fixtureCompose)} | Out-Null
        exit 0
      } catch {
        Write-Output $_.Exception.Message
        exit 2
      }
    `;

    const result = runPowerShell(command);
    expect(result.status).toBe(2);
    expect(result.stdout).toMatch(
      /Could not determine the gateway HTTPS host port/i,
    );
  });

  test('replaces only an existing outdated VITE_API_URL and preserves other variables', () => {
    const initial = [
      '# existing settings',
      'VITE_API_URL=http://localhost:8000',
      'DUMMY_SETTING=preserve-this-value',
      'ANOTHER_SETTING=keep-me-too',
    ];
    const { parsed, envContent, result } = runEnvUpdate(
      tempDir,
      initial,
      'https://localhost:443',
    );

    expect(parsed).toMatchObject({
      Created: false,
      Changed: true,
      DuplicatesRemoved: 0,
    });
    expect(envContent.split(/\r?\n/).filter(Boolean)).toEqual([
      '# existing settings',
      'VITE_API_URL=https://localhost:443',
      'DUMMY_SETTING=preserve-this-value',
      'ANOTHER_SETTING=keep-me-too',
    ]);
    expect(`${result.stdout}\n${result.stderr}`).not.toContain(
      'preserve-this-value',
    );
    expect(`${result.stdout}\n${result.stderr}`).not.toContain('keep-me-too');
  });

  test('adds VITE_API_URL once when missing', () => {
    const initial = ['DUMMY_SETTING=preserve-this-value'];
    const { parsed, envContent } = runEnvUpdate(
      tempDir,
      initial,
      'https://localhost:443',
    );

    expect(parsed.Created).toBe(false);
    expect(parsed.Changed).toBe(true);
    const lines = envContent.split(/\r?\n/).filter(Boolean);
    expect(lines).toEqual([
      'DUMMY_SETTING=preserve-this-value',
      'VITE_API_URL=https://localhost:443',
    ]);
    expect(lines.filter((line) => line.startsWith('VITE_API_URL='))).toHaveLength(
      1,
    );
  });

  test('collapses duplicate VITE_API_URL entries to one current value', () => {
    const initial = [
      'VITE_API_URL=http://localhost:8000',
      'DUMMY_SETTING=preserve-this-value',
      'VITE_API_URL=https://old.example.test',
      'VITE_API_URL=http://localhost:8081',
    ];
    const { parsed, envContent } = runEnvUpdate(
      tempDir,
      initial,
      'https://localhost:8444',
    );

    expect(parsed.DuplicatesRemoved).toBe(2);
    const lines = envContent.split(/\r?\n/).filter(Boolean);
    expect(lines).toEqual([
      'VITE_API_URL=https://localhost:8444',
      'DUMMY_SETTING=preserve-this-value',
    ]);
  });

  test('preserves existing CRLF line endings and non-ASCII values', () => {
    const initial = [
      'VITE_API_URL=http://localhost:8000',
      'DUMMY_SETTING=caf\u00e9-value',
    ];
    const { envContent } = runEnvUpdate(
      tempDir,
      initial,
      'https://localhost:443',
      '\r\n',
    );

    expect(envContent).toContain('VITE_API_URL=https://localhost:443\r\n');
    expect(envContent).toContain('DUMMY_SETTING=caf\u00e9-value\r\n');
  });

  test('creates .env with the gateway HTTPS URL when absent', () => {
    const { parsed, envContent } = runEnvUpdate(
      tempDir,
      null,
      'https://localhost:443',
    );

    expect(parsed).toMatchObject({
      Created: true,
      Changed: true,
      DuplicatesRemoved: 0,
    });
    expect(envContent.trim()).toBe('VITE_API_URL=https://localhost:443');
    expect(envContent.split(/\r?\n/).filter(Boolean)).toEqual([
      'VITE_API_URL=https://localhost:443',
    ]);
  });
});
