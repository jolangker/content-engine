<#
.SYNOPSIS
Launch a dedicated Chrome profile with remote debugging (CDP) + both Shopee Affiliate
portal tabs, then open an SSH reverse tunnel to the remote VM.

.EXAMPLE
.\shopee_cdp_tunnel.ps1 -SshTarget "user@vm-host"

.EXAMPLE
.\shopee_cdp_tunnel.ps1 -NoSsh
#>
param(
    [Parameter(Position = 0)]
    [string]$SshTarget = $env:SHOPEE_CDP_SSH_TARGET,

    [int]$Port = $(if ($env:SHOPEE_CDP_PORT) { [int]$env:SHOPEE_CDP_PORT } else { 9222 }),

    [string]$ProfileDir = $(if ($env:SHOPEE_CDP_PROFILE_DIR) { $env:SHOPEE_CDP_PROFILE_DIR } else { Join-Path $env:USERPROFILE ".chrome-shopee-affiliate" }),

    [switch]$NoSsh
)

$ErrorActionPreference = "Stop"

$ProductOfferUrl = "https://affiliate.shopee.co.id/offer/product_offer"
$CustomLinkUrl   = "https://affiliate.shopee.co.id/offer/custom_link"

if (-not $NoSsh -and [string]::IsNullOrWhiteSpace($SshTarget)) {
    Write-Error "Provide an SSH target (e.g. .\shopee_cdp_tunnel.ps1 user@vm-host) or pass -NoSsh."
    exit 1
}

function Test-CdpReady {
    try {
        $null = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/json/version" -TimeoutSec 2
        return $true
    } catch {
        return $false
    }
}

function Find-ChromeBinary {
    $candidates = @(
        (Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe"),
        (Join-Path ${env:ProgramFiles(x86)} "Google\Chrome\Application\chrome.exe"),
        (Join-Path $env:LOCALAPPDATA "Google\Chrome\Application\chrome.exe")
    )
    foreach ($path in $candidates) {
        if ($path -and (Test-Path $path)) {
            return $path
        }
    }
    return $null
}

if (Test-CdpReady) {
    Write-Host "[chrome] CDP already listening on http://127.0.0.1:$Port (reusing existing Chrome)."
} else {
    $chrome = Find-ChromeBinary
    if (-not $chrome) {
        Write-Error "Google Chrome not found. Install Chrome or start it manually with --remote-debugging-port=$Port."
        exit 1
    }

    New-Item -ItemType Directory -Force -Path $ProfileDir | Out-Null
    Write-Host "[chrome] Starting Chrome (port=$Port, profile=$ProfileDir)..."
    Start-Process -FilePath $chrome -ArgumentList @(
        "--remote-debugging-port=$Port",
        "--user-data-dir=$ProfileDir",
        "--no-first-run",
        "--no-default-browser-check",
        $ProductOfferUrl,
        $CustomLinkUrl
    )

    $ready = $false
    for ($i = 0; $i -lt 30; $i++) {
        if (Test-CdpReady) {
            $ready = $true
            break
        }
        Start-Sleep -Milliseconds 500
    }
    if (-not $ready) {
        Write-Error "Chrome did not expose CDP on http://127.0.0.1:$Port within 15s."
        exit 1
    }
    Write-Host "[chrome] Ready on http://127.0.0.1:$Port."
}

Write-Host "[shopee] Make sure both tabs are logged in:"
Write-Host "  - $ProductOfferUrl"
Write-Host "  - $CustomLinkUrl"

if ($NoSsh) {
    Write-Host "[done] -NoSsh set; Chrome CDP is ready locally."
    exit 0
}

Write-Host "[ssh] Opening reverse tunnel $SshTarget (VM 127.0.0.1:$Port -> laptop 127.0.0.1:$Port)..."
Write-Host "[ssh] Tunnel is active while this terminal stays open. Press Ctrl+C to disconnect."
& ssh `
    -N `
    -o ServerAliveInterval=30 `
    -o ServerAliveCountMax=3 `
    -o ExitOnForwardFailure=yes `
    -R "${Port}:127.0.0.1:${Port}" `
    $SshTarget
