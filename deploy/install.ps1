# One-command installer for the Jit Sin website on Windows (Windows Server 2016+ / Windows 10/11).
#   Open PowerShell as Administrator, then:
#     powershell -ExecutionPolicy Bypass -File deploy\install.ps1
#   Options:
#     -Domain www.example.edu.my   skip the question
#     -Proxy Caddy                 (default) built-in automatic HTTPS on ports 80/443
#     -Proxy IIS                   website listens on 127.0.0.1:8080 only; IIS forwards to it (see INSTALL.md)
# Safe to run again: it rebuilds and restarts the site using the settings in deploy\.env.
param(
  [string]$Domain = '',
  [ValidateSet('Caddy', 'IIS')][string]$Proxy = 'Caddy'
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Say($m) { Write-Host "`n==> $m" -ForegroundColor Cyan }
function Fail($m) { Write-Host "`nERROR: $m" -ForegroundColor Red; exit 1 }
function Refresh-Path {
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
}

$principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
  Fail 'Run PowerShell as Administrator.'
}

$deploy = $PSScriptRoot
$root = Split-Path -Parent $deploy
$win = Join-Path $deploy 'windows'
$envFile = Join-Path $deploy '.env'

# 1. Node.js
Refresh-Path
$nodeOk = $false
if (Get-Command node -ErrorAction SilentlyContinue) {
  $nodeOk = ([int](node -p "process.versions.node.split('.')[0]")) -ge 22
}
if (-not $nodeOk) {
  Say 'Installing Node.js 22 (LTS)'
  $index = Invoke-RestMethod 'https://nodejs.org/dist/index.json'
  $ver = ($index | Where-Object { $_.version -like 'v22.*' } | Select-Object -First 1).version
  if (-not $ver) { Fail 'Could not find a Node.js 22 download.' }
  $msi = Join-Path $env:TEMP "node-$ver-x64.msi"
  Invoke-WebRequest "https://nodejs.org/dist/$ver/node-$ver-x64.msi" -OutFile $msi
  Start-Process msiexec.exe -ArgumentList "/i `"$msi`" /qn /norestart" -Wait
  Refresh-Path
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Fail 'Node.js install failed.' }
}
Write-Host "Node.js $(node -v)"

# 2. Settings
if (-not (Test-Path $envFile)) {
  Copy-Item (Join-Path $deploy '.env.example') $envFile
  if (-not $Domain) { $Domain = Read-Host 'Website domain (e.g. www.example.edu.my, no https://)' }
  $Domain = ($Domain -replace '^https?://', '' -replace '/.*$', '').Trim()
  if (-not $Domain) { Fail 'A domain is required.' }
  $origins = "https://$Domain"
  if ($Domain -like 'www.*') { $origins += ",https://$($Domain.Substring(4))" } elseif ($Domain.Contains('.')) { $origins += ",https://www.$Domain" }
  $txt = Get-Content $envFile -Raw
  $txt = $txt -replace '(?m)^SITE_DOMAIN=.*$', "SITE_DOMAIN=$Domain"
  $txt = $txt -replace '(?m)^ALLOWED_ORIGINS=.*$', "ALLOWED_ORIGINS=$origins"
  Set-Content -Path $envFile -Value $txt -Encoding ascii
  Say 'Saved settings to deploy\.env'
}
$settings = @{}
Get-Content $envFile | ForEach-Object {
  if ($_ -match '^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$') { $settings[$Matches[1]] = $Matches[2] }
}

# 3. Google credentials for the AI chat (optional)
$secrets = Join-Path $deploy 'secrets'
New-Item -ItemType Directory -Force -Path $secrets | Out-Null
if (-not (Test-Path (Join-Path $secrets 'service-account.json'))) {
  Write-Host "`nNOTE: deploy\secrets\service-account.json not found. The website will run, but the AI chat will" -ForegroundColor Yellow
  Write-Host '      show its "temporarily unavailable" message until the file from the school is added' -ForegroundColor Yellow
  Write-Host '      (see INSTALL.md section 3), then run this installer again.' -ForegroundColor Yellow
}
# Only SYSTEM and Administrators may read the secrets folder
& icacls $secrets /inheritance:r /grant:r 'SYSTEM:(OI)(CI)F' 'Administrators:(OI)(CI)F' | Out-Null

# 4. Stop a previous run, then build
foreach ($t in 'JitSinWeb', 'JitSinCaddy') {
  if (Get-ScheduledTask -TaskName $t -ErrorAction SilentlyContinue) { Stop-ScheduledTask -TaskName $t -ErrorAction SilentlyContinue }
}
Say 'Installing packages and building the website (the first time takes a few minutes)'
Push-Location $root
try {
  $env:VITE_RECAPTCHA_SITE_KEY = $settings['VITE_RECAPTCHA_SITE_KEY']
  & npm ci --no-audit --no-fund
  if ($LASTEXITCODE -ne 0) { Fail 'npm ci failed.' }
  & npm run build --prefix frontend
  if ($LASTEXITCODE -ne 0) { Fail 'Website build failed.' }
} finally { Pop-Location }

# 5. Start the website automatically at boot (restarts itself if it stops)
function Register-Site($name, $script) {
  $action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$script`"" -WorkingDirectory $root
  $trigger = New-ScheduledTaskTrigger -AtStartup
  $set = New-ScheduledTaskSettingsSet -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) `
    -ExecutionTimeLimit ([TimeSpan]::Zero) -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
  Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $set `
    -User 'SYSTEM' -RunLevel Highest -Force | Out-Null
  Start-ScheduledTask -TaskName $name
}
Say 'Starting the website'
Register-Site 'JitSinWeb' (Join-Path $win 'run-site.ps1')

if ($Proxy -eq 'Caddy') {
  $caddy = Join-Path $win 'caddy.exe'
  if (-not (Test-Path $caddy)) {
    Say 'Downloading Caddy (automatic HTTPS)'
    Invoke-WebRequest 'https://caddyserver.com/api/download?os=windows&arch=amd64' -OutFile $caddy
  }
  foreach ($port in 80, 443) {
    $rule = "JitSin Web $port"
    if (-not (Get-NetFirewallRule -DisplayName $rule -ErrorAction SilentlyContinue)) {
      New-NetFirewallRule -DisplayName $rule -Direction Inbound -Protocol TCP -LocalPort $port -Action Allow | Out-Null
    }
  }
  Say 'Starting Caddy'
  Register-Site 'JitSinCaddy' (Join-Path $win 'run-caddy.ps1')
  Write-Host "`nDone. Open https://$($settings['SITE_DOMAIN'])  (the HTTPS certificate can take a minute to appear)." -ForegroundColor Green
} else {
  Write-Host "`nDone. The website is running on http://127.0.0.1:8080 (this server only)." -ForegroundColor Green
  Write-Host 'Next: point an IIS site at it using deploy\windows\web.config (see INSTALL.md, "IIS option").' -ForegroundColor Green
}
Write-Host "Logs: $deploy\logs\site.log   (and caddy.log)"
