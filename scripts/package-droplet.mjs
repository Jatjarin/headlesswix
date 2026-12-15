import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { redirects } from './seo-routes.mjs';

if (process.env.PUBLIC_INDEX_SITE === 'true' || !readFileSync('dist/index.html','utf8').includes('noindex')) {
  throw Error('This package is for a noindex staging build only.');
}
const output = '.astro/droplet';
mkdirSync(output, { recursive: true });
const lines = [];
for (const [from,to] of redirects) {
  const [path, fragment] = to.split('#');
  const target = encodeURI(path) + '$is_args$args' + (fragment ? '#' + fragment : '');
  for (const suffix of ['', '/']) lines.push('    "' + from + suffix + '" "' + target + '";');
}
const config = `worker_processes 1;
pid logs/nginx.pid;
error_log logs/error.log;
events { worker_connections 512; }
http {
include /etc/nginx/mime.types;
access_log logs/access.log;
map_hash_bucket_size 512;
map $uri $sak_stage_redirect {
    default "";
${lines.join('\n')}
}
server {
    listen 127.0.0.1:18431;
    server_name localhost 127.0.0.1;
    root /var/www/sak-stage/current/dist;
    index index.html;
    absolute_redirect off;
    add_header X-Robots-Tag "noindex, nofollow" always;
    if ($sak_stage_redirect != "") { return 301 $sak_stage_redirect; }
    location / { try_files $uri $uri/ =404; }
    error_page 404 /404.html;
}
}
`;
writeFileSync(output + '/sak-stage.conf',config);
const file = output + '/sak-stage.tar.gz';
execFileSync(process.platform === 'win32' ? 'python' : 'python3',['-c',`
import tarfile, sys
with tarfile.open(sys.argv[1], 'w:gz', compresslevel=3) as archive:
    archive.add('dist')
    archive.add(sys.argv[2], arcname='sak-stage.conf')
`,file,output+'/sak-stage.conf']);
const sha = createHash('sha256').update(readFileSync(file)).digest('hex');
writeFileSync(file+'.sha256',sha+'  sak-stage.tar.gz\n');
console.log(file,sha);
