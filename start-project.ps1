#!/usr/bin/env pwsh
# Colab Workspace Project Startup Script
# Author: Ekram Tofik
# Date: December 2024

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "  COLAB WORKSPACE - PROJECT STARTUP SCRIPT  " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if a command exists
function Test-CommandExists {
    param($Command)
    $null -ne (Get-Command $Command -ErrorAction SilentlyContinue)
}

# Function to check if port is in use
function Test-PortInUse {
    param([int]$Port)
    $connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
    return $null -ne $connections
}

# Derive the published gateway host ports from the actual Compose configuration.
function Get-GatewayPublishedPorts {
    param([Parameter(Mandatory = $true)][string]$ComposePath)

    if (-not (Test-Path -LiteralPath $ComposePath)) {
        throw "Compose file not found: $ComposePath"
    }

    $lines = @(Get-Content -LiteralPath $ComposePath)
    $gatewayLineIndex = -1

    for ($i = 0; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -match '^  gateway:\s*(?:#.*)?$') {
            $gatewayLineIndex = $i
            break
        }
    }

    if ($gatewayLineIndex -lt 0) {
        throw "Could not find the gateway service in docker-compose.yml."
    }

    $httpPort = $null
    $httpsPort = $null
    $foundPortsBlock = $false

    for ($i = $gatewayLineIndex + 1; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]

        if ($line -match '^\s*$' -or $line -match '^\s*#') {
            continue
        }

        if ($line -match '^\S' -or $line -match '^  \S') {
            break
        }

        if ($line -match '^(\s+)ports:\s*(?:#.*)?$') {
            $foundPortsBlock = $true
            $portsIndent = $Matches[1].Length

            for ($j = $i + 1; $j -lt $lines.Count; $j++) {
                $portLine = $lines[$j]

                if ($portLine -match '^\s*$' -or $portLine -match '^\s*#') {
                    continue
                }

                $portIndent = ([regex]::Match($portLine, '^\s*')).Length
                if ($portIndent -le $portsIndent) {
                    break
                }

                if ($portLine -notmatch '^\s*-\s*(.+?)\s*(?:#.*)?$') {
                    continue
                }

                $entry = $Matches[1].Trim().Trim([char]39).Trim([char]34)
                if ($entry -match '(?:^|:)(\d+):(\d+)$') {
                    $publishedPort = [int]$Matches[1]
                    $targetPort = [int]$Matches[2]

                    if ($targetPort -eq 80) {
                        if ($null -ne $httpPort -and $httpPort -ne $publishedPort) {
                            throw "Ambiguous gateway HTTP host port mapping in docker-compose.yml."
                        }
                        $httpPort = $publishedPort
                    }
                    elseif ($targetPort -eq 443) {
                        if ($null -ne $httpsPort -and $httpsPort -ne $publishedPort) {
                            throw "Ambiguous gateway HTTPS host port mapping in docker-compose.yml."
                        }
                        $httpsPort = $publishedPort
                    }
                }
            }
            break
        }
    }

    if (-not $foundPortsBlock -or $null -eq $httpsPort) {
        throw "Could not determine the gateway HTTPS host port (container port 443) from docker-compose.yml."
    }

    return [pscustomobject]@{
        HttpPort = $httpPort
        HttpsPort = $httpsPort
    }
}

# Update only VITE_API_URL in the frontend .env without exposing its contents.
function Update-FrontendEnvFile {
    param(
        [Parameter(Mandatory = $true)][string]$EnvPath,
        [Parameter(Mandatory = $true)][string]$GatewayUrl
    )

    $newLine = "VITE_API_URL=$GatewayUrl"
    $created = -not (Test-Path -LiteralPath $EnvPath)
    $inputLines = @()
    $existingContent = ""

    if (-not $created) {
        $inputLines = @(Get-Content -LiteralPath $EnvPath -Encoding UTF8)
        $existingContent = [System.IO.File]::ReadAllText($EnvPath)
    }

    $resultLines = New-Object System.Collections.Generic.List[string]
    $seen = $false
    $duplicatesRemoved = 0

    foreach ($line in $inputLines) {
        if ($line -match '^\s*VITE_API_URL\s*=') {
            if (-not $seen) {
                $resultLines.Add($newLine)
                $seen = $true
            }
            else {
                $duplicatesRemoved++
            }
        }
        else {
            $resultLines.Add($line)
        }
    }

    if (-not $seen) {
        $resultLines.Add($newLine)
    }

    $newline = [Environment]::NewLine
    if ($existingContent -match "`r`n") {
        $newline = "`r`n"
    }
    elseif ($existingContent -match "`n") {
        $newline = "`n"
    }

    $newContent = ($resultLines -join $newline)
    if ($resultLines.Count -gt 0) {
        $newContent += $newline
    }

    $changed = $created -or ($duplicatesRemoved -gt 0) -or ($newContent -ne $existingContent)

    $parent = Split-Path -Parent $EnvPath
    if ($parent -and -not (Test-Path -LiteralPath $parent)) {
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }

    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($EnvPath, $newContent, $utf8NoBom)

    return [pscustomobject]@{
        Created = $created
        Changed = $changed
        DuplicatesRemoved = $duplicatesRemoved
    }
}

if ($MyInvocation.InvocationName -eq '.') {
    return
}

Write-Host "Step 1: Checking Prerequisites..." -ForegroundColor Yellow
Write-Host ""

# Check Docker
if (Test-CommandExists docker) {
    Write-Host "✓ Docker is installed" -ForegroundColor Green
    docker --version
} else {
    Write-Host "✗ Docker is NOT installed" -ForegroundColor Red
    Write-Host "  Please install Docker Desktop from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    exit 1
}

# Check Docker Compose
if (Test-CommandExists docker-compose) {
    Write-Host "✓ Docker Compose is installed" -ForegroundColor Green
    docker-compose --version
} else {
    Write-Host "✗ Docker Compose is NOT installed" -ForegroundColor Red
    exit 1
}

# Check Node.js
if (Test-CommandExists node) {
    Write-Host "✓ Node.js is installed" -ForegroundColor Green
    node --version
} else {
    Write-Host "✗ Node.js is NOT installed" -ForegroundColor Red
    Write-Host "  Please install Node.js from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check npm
if (Test-CommandExists npm) {
    Write-Host "✓ npm is installed" -ForegroundColor Green
    npm --version
} else {
    Write-Host "✗ npm is NOT installed" -ForegroundColor Red
    exit 1
}

$composePath = Join-Path $PSScriptRoot "docker-compose.yml"
try {
    $gatewayPorts = Get-GatewayPublishedPorts -ComposePath $composePath
    $gatewayHttpsUrl = "https://localhost:$($gatewayPorts.HttpsPort)"
} catch {
    Write-Host "✗ Could not determine the gateway HTTPS endpoint from docker-compose.yml" -ForegroundColor Red
    Write-Host "  $($_.Exception.Message)" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Step 2: Checking if ports are available..." -ForegroundColor Yellow
Write-Host ""

$ports = @(
    5173,
    $gatewayPorts.HttpPort,
    $gatewayPorts.HttpsPort,
    8000,
    8001,
    8002,
    8003,
    8004,
    8005,
    6379,
    9200
) | Where-Object { $null -ne $_ } | Select-Object -Unique
$portsInUse = @()

foreach ($port in $ports) {
    if (Test-PortInUse $port) {
        Write-Host "⚠ Port $port is in use" -ForegroundColor Yellow
        $portsInUse += $port
    } else {
        Write-Host "✓ Port $port is available" -ForegroundColor Green
    }
}

if ($portsInUse.Count -gt 0) {
    Write-Host ""
    Write-Host "Warning: The following ports are in use: $($portsInUse -join ', ')" -ForegroundColor Yellow
    Write-Host "You may need to stop other services or the startup might fail." -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Continue anyway? (Y/N)"
    if ($continue -ne 'Y' -and $continue -ne 'y') {
        Write-Host "Startup cancelled." -ForegroundColor Red
        exit 0
    }
}

Write-Host ""
Write-Host "Step 3: Setting up Frontend..." -ForegroundColor Yellow
Write-Host ""

# Ensure the frontend .env targets the actual HTTPS gateway endpoint.
$frontendEnvPath = Join-Path $PSScriptRoot "frontend\web\.env"
try {
    $envUpdate = Update-FrontendEnvFile -EnvPath $frontendEnvPath -GatewayUrl $gatewayHttpsUrl
    if ($envUpdate.Created) {
        Write-Host "✓ Frontend .env file created with VITE_API_URL=$gatewayHttpsUrl" -ForegroundColor Green
    }
    elseif ($envUpdate.Changed) {
        Write-Host "✓ Updated VITE_API_URL in frontend .env to $gatewayHttpsUrl" -ForegroundColor Green
    }
    else {
        Write-Host "✓ Frontend .env already points VITE_API_URL at $gatewayHttpsUrl" -ForegroundColor Green
    }
} catch {
    Write-Host "✗ Could not update frontend .env" -ForegroundColor Red
    Write-Host "  $($_.Exception.Message)" -ForegroundColor Yellow
    exit 1
}

# Check if node_modules exists
$nodeModulesPath = "frontend\web\node_modules"
if (Test-Path $nodeModulesPath) {
    Write-Host "✓ Frontend dependencies already installed" -ForegroundColor Green
} else {
    Write-Host "⚠ Installing frontend dependencies (this may take a few minutes)..." -ForegroundColor Yellow
    Push-Location frontend\web
    npm install | Out-Null
    Pop-Location
    Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
}

Write-Host ""
Write-Host "Step 4: Starting Docker services..." -ForegroundColor Yellow
Write-Host ""

Write-Host "⚠ Starting databases and backend services (this will take 30-60 seconds)..." -ForegroundColor Yellow
Write-Host ""

try {
    # Start Docker Compose in background
    docker compose up -d 2>&1 | Out-Null
    
    Write-Host "⏳ Waiting for services to start..." -ForegroundColor Yellow
    Start-Sleep -Seconds 15
    
    # Check if containers are running
    $runningContainers = docker ps --format "{{.Names}}" 2>$null
    
    if ($runningContainers) {
        Write-Host "✓ Docker services started successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Running containers:" -ForegroundColor Cyan
        docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | Write-Host
    } else {
        Write-Host "⚠ Docker services may not have started properly." -ForegroundColor Yellow
        Write-Host "  Please check Docker Desktop is running." -ForegroundColor Yellow
        Write-Host "  You can check manually with: docker compose ps" -ForegroundColor Yellow
    }
} catch {
    Write-Host "✗ Failed to start Docker services" -ForegroundColor Red
    Write-Host "  Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "  Troubleshooting:" -ForegroundColor Yellow
    Write-Host "  1. Ensure Docker Desktop is running" -ForegroundColor Yellow
    Write-Host "  2. Try manually: docker compose up -d" -ForegroundColor Yellow
    Write-Host "  3. Check logs: docker compose logs" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Step 5: Starting Frontend Development Server..." -ForegroundColor Yellow
Write-Host ""

Write-Host "⚠ Frontend server will start in a new window..." -ForegroundColor Yellow
Write-Host ""

# Start frontend in a new PowerShell window
$frontendCommand = "cd '$PWD\frontend\web'; npm run dev; Read-Host 'Press Enter to close this window'"

try {
    Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCommand
    Write-Host "✓ Frontend server started in new window" -ForegroundColor Green
} catch {
    Write-Host "⚠ Could not start frontend in new window" -ForegroundColor Yellow
    Write-Host "  Please manually run: cd frontend\web && npm run dev" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "  🎉 STARTUP COMPLETE!                      " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Access Points:" -ForegroundColor Green
Write-Host "  Frontend:              http://localhost:5173" -ForegroundColor White
Write-Host "  Backend API:           http://localhost:8000" -ForegroundColor White
Write-Host "  User Service:          http://localhost:8001" -ForegroundColor White
Write-Host "  Chat Service:          http://localhost:8002" -ForegroundColor White
Write-Host "  Collaboration Service: http://localhost:8003" -ForegroundColor White
Write-Host "  Media Service:         http://localhost:8004" -ForegroundColor White
Write-Host "  Notification Service:  http://localhost:8005" -ForegroundColor White
if ($null -ne $gatewayPorts.HttpPort) {
    Write-Host "  Gateway:               http://localhost:$($gatewayPorts.HttpPort) (HTTPS: $gatewayHttpsUrl)" -ForegroundColor White
}
else {
    Write-Host "  Gateway:               HTTPS: $gatewayHttpsUrl" -ForegroundColor White
}
Write-Host ""

Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "  1. Open browser: http://localhost:5173" -ForegroundColor White
Write-Host "  2. You should see the login page" -ForegroundColor White
Write-Host "  3. Create a user account (or use existing credentials)" -ForegroundColor White
Write-Host "  4. Test the workspace features!" -ForegroundColor White
Write-Host ""

Write-Host "Testing Guide:" -ForegroundColor Yellow
Write-Host "  - See: docs\TESTING_CHECKLIST.md" -ForegroundColor White
Write-Host "  - See: docs\QUICK_START_GUIDE.md" -ForegroundColor White
Write-Host ""

Write-Host "To Stop Services:" -ForegroundColor Yellow
Write-Host "  - Close the frontend terminal window" -ForegroundColor White
Write-Host "  - Run: docker compose down" -ForegroundColor White
Write-Host ""

Write-Host "Useful Commands:" -ForegroundColor Yellow
Write-Host "  docker compose ps              # Check service status" -ForegroundColor White
Write-Host "  docker compose logs -f         # View all logs" -ForegroundColor White
Write-Host "  docker compose restart         # Restart services" -ForegroundColor White
Write-Host "  docker compose down            # Stop all services" -ForegroundColor White
Write-Host ""

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "  Happy Testing! 🚀                         " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Keep window open
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
