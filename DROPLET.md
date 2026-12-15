# Ubuntu staging for SAK WoodWorks

This preview runs a separate Nginx process as the SSH user on loopback. It uses its own configuration, PID and logs. Do not include this standalone config in the system Nginx configuration.

On the development machine, run `npm run package:droplet` with Node, Python 3 and the project's dependencies installed. Upload both files using your SSH alias in place of `sak-host`.

    scp .astro/droplet/sak-stage.tar.gz .astro/droplet/sak-stage.tar.gz.sha256 sak-host:~/
    ssh sak-host

On Ubuntu, check that port 18431 and the new directory are unused. Stop here if either is already in use. Run the preview as a regular user with sudo access for directory creation.

    ss -ltn 'sport = :18431'
    ls -ld /var/www/sak-stage
    cd "$HOME"
    sha256sum -c sak-stage.tar.gz.sha256
    sudo mkdir /var/www/sak-stage
    sudo chown "$(id -u):$(id -g)" /var/www/sak-stage
    cd /var/www/sak-stage
    mkdir logs current
    tar -xzf "$HOME/sak-stage.tar.gz" -C current
    /usr/sbin/nginx -p "$PWD/" -c current/sak-stage.conf -t
    /usr/sbin/nginx -p "$PWD/" -c current/sak-stage.conf
    curl -I http://127.0.0.1:18431/
    curl -I http://127.0.0.1:18431/post/6-meter-timber

Expect 200 with noindex for the homepage and 301 for the old article. From a local terminal, run the tunnel and open http://127.0.0.1:18431/ in the browser.

    ssh -N -L 127.0.0.1:18431:127.0.0.1:18431 sak-host

Stop the staging instance on the Droplet with the following commands.

    cd /var/www/sak-stage
    /usr/sbin/nginx -p "$PWD/" -c current/sak-stage.conf -s quit

The system Nginx service, other sites, public ports and DNS stay unchanged. Public HTTPS and Wix redirect URLs require separate configuration before launch.
