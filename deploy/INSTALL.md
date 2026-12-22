# Installing the Jit Sin website on your server

For the hosting supplier. About 15 minutes. Pick the section for your server: **A. Linux** or **B. Windows**.

## 0. What you need
- A server with administrator/root access, 2 GB RAM or more, and ports **80 and 443** open (unless you use IIS, see B).
- The website's domain with its **DNS A record already pointing to this server**.
- Internet access during install (it downloads Node.js, packages and the HTTPS tool).
- If another web server already uses ports 80/443 on this machine, use a separate server, or on Windows use the IIS option.

## A. Linux (Ubuntu 22.04+ / Debian 12+)
```bash
unzip jitsin-website.zip && cd jitsin-website
sudo bash deploy/install.sh
```
Enter the domain when asked (for example `www.example.edu.my`). The installer adds Docker if missing, builds the site, starts it, and gets an HTTPS certificate automatically.

Update later: copy in the new files, then run `sudo bash deploy/install.sh` again.

Useful commands (inside `deploy/`):
```bash
docker compose --env-file .env ps                # is it running?
docker compose --env-file .env logs -f app       # website / chat logs
docker compose --env-file .env restart           # restart
docker compose --env-file .env down              # stop
```

## B. Windows (Windows Server 2016+ / Windows 10/11)
1. Extract `jitsin-website.zip` to a permanent folder, for example `C:\jitsin-website` (the site runs from this folder, so do not move it afterwards).
2. Open **PowerShell as Administrator** and run:
```powershell
cd C:\jitsin-website
powershell -ExecutionPolicy Bypass -File deploy\install.ps1
```
3. Enter the domain when asked (for example `www.example.edu.my`).

The installer installs Node.js 22 if needed, builds the site, and starts it as a Windows scheduled task (`JitSinWeb`) that runs at every boot and restarts itself if it stops. HTTPS is handled by Caddy (`JitSinCaddy` task), which gets and renews the certificate automatically and opens firewall ports 80/443.

Update later: copy in the new files, then run the same command again.

Useful: logs are in `deploy\logs\site.log` and `caddy.log`. Stop or restart with Task Scheduler (tasks `JitSinWeb`, `JitSinCaddy`) or `Stop-ScheduledTask` / `Start-ScheduledTask`.

### IIS option (the server already uses IIS on ports 80/443)
Run the installer with `-Proxy IIS`:
```powershell
powershell -ExecutionPolicy Bypass -File deploy\install.ps1 -Proxy IIS
```
The website then runs only on `127.0.0.1:8080` and Caddy is not installed. Then in IIS:
1. Install the **URL Rewrite** module and **Application Request Routing (ARR)**; in IIS Manager > server > *Application Request Routing Cache* > *Server Proxy Settings*, tick **Enable proxy**.
2. Create an IIS site for the domain with an HTTPS binding and certificate.
3. Copy `deploy\windows\web.config` into that site's physical folder.
4. Make sure `ALLOWED_ORIGINS` in `deploy\.env` lists the site's https address, then run the installer again.

## 3. AI chat assistant (needs a file from the school)
The chat assistant runs on the school's Google Cloud project. Without credentials the site still works; the chat shows "temporarily unavailable".

The **school's Google Cloud administrator** does this once:
1. Google Cloud console, project `jit-sin-ai` > IAM > Service Accounts > create `jitsin-web-external` with the role **Vertex AI User** only.
2. Create a **JSON key** for it and send it to you securely.
3. Save it on the server as `deploy/secrets/service-account.json`, then run the installer again.

Keep that file private: do not email it onwards, commit it, or put it in a public folder.

## 4. Things the school must do for the new domain
Otherwise the staff login and the chat will not work on the new domain:
- **Firebase console > Authentication > Settings > Authorized domains:** add the new domain (staff Google sign-in on `/admin`).
- **Google Cloud console > reCAPTCHA Enterprise > the website key:** add the new domain to its allowed domains. App Check starts in `monitor` mode (logs problems, blocks nothing). Switch `APP_CHECK_MODE` to `enforce` in `deploy/.env` only after the logs show real visitors passing.

## 5. Check it works
- `https://your-domain/` shows the home page. `/about`, `/admission`, `/admin` also load.
- Ask the chat assistant a question.

Settings are in `deploy/.env`. After changing it, run the installer again.

## Cannot run Docker or a Node server (shared hosting / cPanel)?
Tell the school. The website pages can be served as static files, but the AI chat needs a Node server, so a small separate setup is required.
