# Apache login for the preview site

Goal: the site is live but hidden behind a username and password until it is ready. It uses plain HTTP Basic auth, which is enough here.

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

## Remove the login later (one step)

Delete the `AuthType`, `AuthName`, `AuthUserFile` and `Require valid-user` lines from the `<Directory>` block and ALWAYS put `Require all granted` in their place (without it Apache answers 403), run the config test, restart. For the `.htaccess` route, delete the `.htaccess` file. The password file can then be deleted too.

## HTTPS note

Basic auth over plain HTTP sends the password in readable form. If the domain has HTTPS, add the `*:443` vhost (the login block already covers it) and redirect HTTP to it.
