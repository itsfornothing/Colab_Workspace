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

Write-Host ""
Write-Host "Step 2: Checking if ports are available..." -ForegroundColor Yellow
Write-Host ""

$ports = @(5173, 80, 443, 8000, 8001, 8002, 8003, 8004, 8005, 6379, 9200)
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

# Check if frontend .env exists
$frontendEnvPath = "frontend\web\.env"
if (Test-Path $frontendEnvPath) {
    Write-Host "✓ Frontend .env file exists" -ForegroundColor Green
} else {
    Write-Host "⚠ Creating frontend .env file..." -ForegroundColor Yellow
    $envContent = "VITE_API_URL=http://localhost"
    Set-Content -Path $frontendEnvPath -Value $envContent
    Write-Host "✓ Frontend .env file created" -ForegroundColor Green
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
Write-Host "  Gateway:               http://localhost (HTTPS: https://localhost)" -ForegroundColor White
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
