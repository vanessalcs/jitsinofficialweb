# Starts Caddy (automatic HTTPS) in front of the website. Run by the "JitSinCaddy" scheduled task.
$ErrorActionPreference = 'Stop'
$deploy = Split-Path -Parent $PSScriptRoot
$envFile = Join-Path $deploy '.env'
$logDir = Join-Path $deploy 'logs'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

Get-Content $envFile | ForEach-Object {
  if ($_ -match '^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$') {
    [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2], 'Process')
  }
}
# Caddy stores its certificates here (SYSTEM account has no normal profile folder)
$env:XDG_DATA_HOME = Join-Path $deploy 'caddy-data'
$env:XDG_CONFIG_HOME = Join-Path $deploy 'caddy-config'

$ErrorActionPreference = 'Continue'
& (Join-Path $PSScriptRoot 'caddy.exe') run --config (Join-Path $PSScriptRoot 'Caddyfile') --adapter caddyfile 2>&1 |
  Out-File -FilePath (Join-Path $logDir 'caddy.log') -Append -Encoding utf8
exit $LASTEXITCODE
