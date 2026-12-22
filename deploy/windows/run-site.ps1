# Starts the website backend (also serves the built frontend). Run by the "JitSinWeb" scheduled task.
# Reads settings from deploy\.env. Do not run by hand unless testing: powershell -File deploy\windows\run-site.ps1
param([int]$Port = 8080)

$ErrorActionPreference = 'Stop'
$deploy = Split-Path -Parent $PSScriptRoot
$root = Split-Path -Parent $deploy
$envFile = Join-Path $deploy '.env'
$logDir = Join-Path $deploy 'logs'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

if (-not (Test-Path $envFile)) { throw "Missing $envFile - run install.ps1 first." }
Get-Content $envFile | ForEach-Object {
  if ($_ -match '^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$') {
    [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2], 'Process')
  }
}

$env:PORT = "$Port"
$env:API_BACKEND_HOST = '127.0.0.1'   # only the local proxy (Caddy / IIS) may reach the site
$env:NODE_ENV = 'production'
$key = Join-Path $deploy 'secrets\service-account.json'
if (Test-Path $key) { $env:GOOGLE_APPLICATION_CREDENTIALS = $key }

$node = (Get-Command node -ErrorAction SilentlyContinue).Source
if (-not $node) { $node = 'C:\Program Files\nodejs\node.exe' }

Set-Location $root
$ErrorActionPreference = 'Continue'   # node writes logs to stderr; do not treat that as fatal
& $node 'backend\server.js' 2>&1 | Out-File -FilePath (Join-Path $logDir 'site.log') -Append -Encoding utf8
exit $LASTEXITCODE
