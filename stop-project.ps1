#!/usr/bin/env pwsh
# Colab Workspace Project Stop Script
# Author: Ekram Tofik
# Date: December 2024

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "  COLAB WORKSPACE - SHUTDOWN SCRIPT         " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Stopping Docker services..." -ForegroundColor Yellow
Write-Host ""

try {
    # Stop all services
    docker compose down
    
    Write-Host ""
    Write-Host "✓ All Docker services stopped successfully!" -ForegroundColor Green
    Write-Host ""
    
    # Show remaining containers (if any)
    $runningContainers = docker ps --format "{{.Names}}" 2>$null
    
    if ($runningContainers) {
        Write-Host "⚠ Some containers are still running:" -ForegroundColor Yellow
        docker ps --format "table {{.Names}}\t{{.Status}}" | Write-Host
        Write-Host ""
        Write-Host "To force stop all containers:" -ForegroundColor Yellow
        Write-Host "  docker stop `$(docker ps -aq)" -ForegroundColor White
        Write-Host "  docker rm `$(docker ps -aq)" -ForegroundColor White
    } else {
        Write-Host "✓ No Docker containers running" -ForegroundColor Green
    }
} catch {
    Write-Host "✗ Error stopping Docker services" -ForegroundColor Red
    Write-Host "  Error: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "Checking for Node.js processes (Frontend)..." -ForegroundColor Yellow
Write-Host ""

# Check for Node processes
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue

if ($nodeProcesses) {
    Write-Host "⚠ Found Node.js processes running:" -ForegroundColor Yellow
    $nodeProcesses | Format-Table Id, ProcessName, CPU -AutoSize | Write-Host
    Write-Host ""
    
    $stopNode = Read-Host "Stop all Node.js processes? (Y/N)"
    if ($stopNode -eq 'Y' -or $stopNode -eq 'y') {
        $nodeProcesses | Stop-Process -Force
        Write-Host "✓ Node.js processes stopped" -ForegroundColor Green
    }
} else {
    Write-Host "✓ No Node.js processes running" -ForegroundColor Green
}

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "  🛑 SHUTDOWN COMPLETE!                     " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Project stopped successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "To start again, run:" -ForegroundColor Yellow
Write-Host "  .\start-project.ps1" -ForegroundColor White
Write-Host ""
Write-Host "To clean up everything (including volumes):" -ForegroundColor Yellow
Write-Host "  docker compose down -v" -ForegroundColor White
Write-Host ""

# Keep window open
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
