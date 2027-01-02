# Apache login for the preview site

**Status 2026-12-10: the login is OFF and the site is public** (see "Login REMOVED on 2026-12-10" below). This file keeps the login steps so they can be used again.

**Real server (2026-12-10):** Rob's shared Lightsail box runs Amazon Linux 2023 with Apache (httpd). The site folder is `/srv/sites/jeta.church`, with `releases/` and a `current` link. The site's Apache include is `/etc/httpd/sites.d/jeta.church/site.inc`; the vhost is `jeta.church.conf`. The Bitnami and Ubuntu paths in the steps below are the generic template, not this box.

Goal (original): the site is live but hidden behind a username and password until it is ready. It uses plain HTTP Basic auth, which is enough here.
⚠ PARTLY SUPERSEDED 2026-12-10 by deploy/apache/README.md (the docs writer): "hidden behind a username and password". The login came off on 2026-12-10 (see the section "Login REMOVED on 2026-12-10" below).

Nothing in this repo holds a password or a password file. The password is typed once, on the server.

## Facts needed at deploy time

| Fact | Why | Value |
|---|---|---|
| Lightsail instance name | where to log in | ? |
| Domain name | goes in `ServerName` | ? |
| Instance public IP | used in the step 7 checks | ? |
| Web server / image (Bitnami LAMP or plain Ubuntu + Apache) | decides the file paths below | ? |
| DocumentRoot | where the site files go. Use `/opt/bitnami/projects/kjt` (Bitnami) or `/var/www/kjt` (Ubuntu). Never `htdocs` or a folder inside it | ? |
| HTTPS yes or no | see the note at the end | ? |

None of these block the build. They are only filled in on deploy day.

## Steps

1. **Copy the site.** Create the DocumentRoot folder, then upload the contents of `site/` (not the folder itself) into the DocumentRoot, so `index.html`, `geg/`, `en/` and `assets/` sit directly in it.
2. **Make the password file, on the server, outside the web root.** The command asks for the password, so it never lands in a file or shell history.
   - Bitnami: `sudo /opt/bitnami/apache/bin/htpasswd -c /opt/bitnami/apache/conf/kjt.htpasswd USERNAME`
   - Ubuntu/Debian: `sudo htpasswd -c /etc/apache2/kjt.htpasswd USERNAME` (install with `sudo apt install apache2-utils` if missing)
3. **Let Apache read it, nobody else.**
   - Bitnami: `sudo chown root:daemon /opt/bitnami/apache/conf/kjt.htpasswd && sudo chmod 640 /opt/bitnami/apache/conf/kjt.htpasswd`
   - Ubuntu/Debian: `sudo chown root:www-data /etc/apache2/kjt.htpasswd && sudo chmod 640 /etc/apache2/kjt.htpasswd`
4. **Install the config.** Copy `site-login.conf` to the server, replace the three placeholders (`DOMAIN_NAME`, `DOCUMENT_ROOT`, `HTPASSWD_PATH`). The login block sits outside any `<VirtualHost>` on purpose, so every vhost serving that folder asks for the password. That is also why the DocumentRoot is not `htdocs`: Bitnami's default sites (port 80 and port 443) serve `htdocs` with no login.
   - Bitnami: save as `/opt/bitnami/apache/conf/vhosts/kjt-vhost.conf`. With HTTPS, add a `*:443` vhost (same names and DocumentRoot, plus your certificate lines) to `kjt-https-vhost.conf`. Do not repeat the `<Directory>` block.
   - Ubuntu/Debian: save as `/etc/apache2/sites-available/kjt.conf`, then `sudo a2ensite kjt`.
   - Only if the host cannot use config files: use `htaccess.example` instead. Copy it into the DocumentRoot as `.htaccess` and set the placeholder. It needs `AllowOverride AuthConfig`. Directory listing is switched off in the conf route only.
5. **Test the config.**
   - Bitnami: `sudo /opt/bitnami/apache/bin/apachectl -t`
   - Ubuntu/Debian: `sudo apachectl -t`
6. **Restart.**
   - Bitnami: `sudo /opt/bitnami/ctlscript.sh restart apache`
   - Ubuntu/Debian: `sudo systemctl reload apache2`
7. **Verify.**
   - **Domain checks.** Without credentials, all of these must return `401`:
     - `curl -I http://DOMAIN_NAME/`
     - `curl -I http://www.DOMAIN_NAME/`
     - `curl -kI https://DOMAIN_NAME/` and `curl -kI https://www.DOMAIN_NAME/` (if HTTPS is on)
   - `curl -I -u USERNAME http://DOMAIN_NAME/` (it prompts for the password) should return `200`.
   - Also check one asset, such as `/assets/style.css`: 401 without login, 200 with.
   - **Bare IP check.** A request to the IP matches no `ServerName`, so Apache answers with its default site. A stock Apache or Bitnami page on `http://INSTANCE_IP/` is fine and expected. What matters is that the church site is not there:
     - `curl -I http://INSTANCE_IP/geg/index.html` must return `401` or `404`, never `200`.
     - `curl -I http://INSTANCE_IP/assets/style.css` must return `401` or `404`, never `200`.
     - `curl -s http://INSTANCE_IP/ | grep -c "Kisha Jeta"` must print `0`.
   - Never move the site into `htdocs` (or `/var/www/html`) to "fix" the IP result. That would put it on the default site with no login.

## Who gets the login

The person running the deploy runs step 2 and chooses the password, then gives Rob the username and password directly (not by committing it anywhere). Rob can then log in from any browser.

## Add, change or remove a user

- Add or change a password (no `-c`, that would wipe the file): `sudo htpasswd /path/to/kjt.htpasswd USERNAME` (Bitnami: use the `/opt/bitnami/apache/bin/htpasswd` path).
- Delete a user: `sudo htpasswd -D /path/to/kjt.htpasswd USERNAME`

## Login REMOVED on 2026-12-10 (what was done, and how to put it back)

Rob, 2026-12-10: "remove the lock so that it is public." On 2026-12-10 at 08:50:51 UTC, in the site's Apache include on the box (`/etc/httpd/sites.d/jeta.church/site.inc`), the four login lines were replaced by `Require all granted`. The password file was left in place. A backup of the include sits beside it. The site is public, over HTTPS.

The two paths on the box:
- **Include backup:** `/etc/httpd/sites.d/jeta.church/site.inc.bak-20261210T085050Z`, beside `site.inc`.
- **Password file:** `/etc/httpd/jeta.church.htpasswd`, left in place.

To put the login back:
1. Restore the backup include: copy `site.inc.bak-20261210T085050Z` over `site.inc` (or re-add the four login lines: `AuthType`, `AuthName`, `AuthUserFile` and `Require valid-user`, and remove `Require all granted`).
2. Test the Apache config: `sudo apachectl configtest`
3. Reload Apache: `sudo systemctl reload httpd`
4. Check on the real box: `https://jeta.church/` and `https://jeta.church/assets/style.css` must answer `401` without the password and `200` with it. On this box `http://` and `www` answer `301` before the include is reached, so the http and www checks in step 7 above do not apply here.
If the password file was deleted, make it again (step 2 above; use the real path `/etc/httpd/jeta.church.htpasswd`). On this Amazon Linux 2023 box the web server's group is `apache`, so set the owner and mode after making it: `sudo chown root:apache /etc/httpd/jeta.church.htpasswd && sudo chmod 640 /etc/httpd/jeta.church.htpasswd`.

The steps above (login set-up) are kept for that purpose. They describe the generic template.

## Generic recipe (template, before 2026-12-10): remove the login later (one step)
⚠ SUPERSEDED 2026-12-10 by deploy/apache/README.md (the docs writer)

Delete the `AuthType`, `AuthName`, `AuthUserFile` and `Require valid-user` lines from the `<Directory>` block and ALWAYS put `Require all granted` in their place (without it Apache answers 403), run the config test, restart. For the `.htaccess` route, delete the `.htaccess` file. The password file can then be deleted too.

## Cache check on every deploy (Rob, 2026-12-10)

Rob: "when we deploy the site, make sure to clear the cache for apache/ngix, so that every visitor gets a fresh page." Run this after every deploy.

1. **Find out what caches the site.** Look for each of these and write down what you find:
   - Apache's own cache: are `CacheEnable` or `CacheRoot` set anywhere in the config for this site? Is the cache folder (for example `/var/cache/httpd`) empty?
   - Anything in front of Apache: is nginx or Varnish listening on port 80 or 443?
   - A CDN: do the live headers show `Via`, `X-Cache` or `Age`? Does DNS point somewhere other than the instance?
2. **Clear only this site's cache, if one exists.** If an Apache cache is on, clear this site's entries (for example with `htcacheclean`, using the cache path from the config). If nginx, Varnish or a CDN is in front, purge this site there. Never clear other sites' caches on the shared box. If nothing caches the site, there is nothing to clear: say so in the deploy note.
3. **Confirm the live headers.** HTML pages, `assets/style.css` and `assets/site.js` must answer with `Cache-Control: no-cache` plus an `ETag` (so returning visitors get the new page at once).
4. **Know the image rule.** Images answer with `Cache-Control: private, max-age=2592000` (30 days). A photo replaced under the SAME file name can look old in returning browsers for up to 30 days. When swapping a photo, give it a new file name (or a version tag in the link).
5. **Check the live page after a redeploy.** If a changed file looks unchanged in the browser, bump the file or its name.

State as of 2026-12-10 (checked on the box): Apache's cache modules are loaded but not enabled (no `CacheEnable`, no `CacheRoot`, `/var/cache/httpd` empty); no nginx; no Varnish; no CDN. Nothing caches this site on the server today.

Deploy record, 2027-01-02 11:29 UTC (release `releases/20270102T112937Z`, KJT-13 and KJT-14, merge commit 41b2775; rollback target `releases/20270101T144106Z`): cache check run after the deploy. Nothing caches the site (no Apache cache, no nginx, no Varnish, no CDN), so there was nothing to clear. HTML, CSS and JS answer with `no-cache` and an `ETag`. The new `/sitemap.xml` answers 200 as `text/xml`, with an `ETag` and no `Cache-Control`.

Deploy record, 2027-01-01 14:41 UTC (release `releases/20270101T144106Z`): cache check run after the deploy. Nothing caches the site (no Apache cache, no nginx, no Varnish, no CDN), so there was nothing to clear. HTML, CSS and JS answer with `no-cache` and an `ETag`.

Deploy record, 2027-01-01 12:35 UTC (release `releases/20270101T123518Z`): cache check run after the deploy. Nothing caches the site (no Apache cache, no nginx, no Varnish, no CDN), so there was nothing to clear. HTML, CSS and JS answer with `no-cache` and an `ETag`.

Deploy record, 2026-12-10 10:48 UTC (release `releases/20261210T104852Z`): cache check run after the deploy. Nothing caches the site (no Apache cache, no nginx, no Varnish, no CDN), so there was nothing to clear. HTML, CSS and JS answer with `no-cache` and an `ETag`.
Deploy record, 2026-12-12 07:47 UTC (release `releases/20261212T074719Z`): cache check run after the deploy. Nothing caches the site (no Apache cache, no nginx, no Varnish, no CDN), so there was nothing to clear. HTML, CSS and JS answer with `no-cache` and an `ETag`.

## HTTPS note

Basic auth over plain HTTP sends the password in readable form. If the domain has HTTPS, add the `*:443` vhost (the login block already covers it) and redirect HTTP to it.
