#!/usr/bin/env bash
# One-command installer for the Jit Sin website (Ubuntu/Debian/CentOS... with root or sudo).
#   sudo bash deploy/install.sh
# Safe to run again: it rebuilds and restarts the site with the settings in deploy/.env.
set -euo pipefail

cd "$(dirname "$0")"
say() { printf '\n==> %s\n' "$*"; }
die() { printf '\nERROR: %s\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || die "Run as root: sudo bash deploy/install.sh"

# 1. Docker
if ! command -v docker >/dev/null 2>&1; then
  say "Docker not found, installing it (get.docker.com)"
  curl -fsSL https://get.docker.com | sh
fi
docker compose version >/dev/null 2>&1 || die "Docker Compose plugin is missing. Install 'docker-compose-plugin' and run again."
systemctl enable --now docker >/dev/null 2>&1 || true

# 2. Settings
if [ ! -f .env ]; then
  cp .env.example .env
  read -r -p "Website domain (e.g. www.example.edu.my, no https://): " DOMAIN
  DOMAIN="${DOMAIN#http://}"; DOMAIN="${DOMAIN#https://}"; DOMAIN="${DOMAIN%%/*}"
  [ -n "$DOMAIN" ] || die "A domain is required."
  ORIGINS="https://${DOMAIN}"
  case "$DOMAIN" in www.*) ORIGINS="${ORIGINS},https://${DOMAIN#www.}";; *.*) ORIGINS="${ORIGINS},https://www.${DOMAIN}";; esac
  sed -i "s|^SITE_DOMAIN=.*|SITE_DOMAIN=${DOMAIN}|; s|^ALLOWED_ORIGINS=.*|ALLOWED_ORIGINS=${ORIGINS}|" .env
  say "Saved settings to deploy/.env"
fi

# 3. Google credentials for the AI chat (optional; the rest of the site works without it)
mkdir -p secrets
if [ ! -s secrets/service-account.json ]; then
  echo
  echo "NOTE: secrets/service-account.json not found. The website will run, but the AI chat will"
  echo "      show its 'temporarily unavailable' message until the file from the school is added"
  echo "      (see INSTALL.md section 3), then run this installer again."
else
  chmod 644 secrets/service-account.json
fi

# 4. Build and start
say "Building and starting the website (the first build takes a few minutes)"
docker compose --env-file .env up -d --build

DOMAIN="$(grep '^SITE_DOMAIN=' .env | cut -d= -f2)"
say "Done. Open https://${DOMAIN}  (HTTPS certificate can take a minute to appear)."
echo "Logs:    docker compose --env-file .env logs -f"
echo "Restart: docker compose --env-file .env restart"
