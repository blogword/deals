# deals
Check out the latest bloggers for this Black Friday and Cyber Monday

## Hosting

Served at https://blackfriday.onlinedecoded.com/ by **Cloudflare Pages**, which deploys automatically on every push to `main`.

Plain static HTML with no build step. Cloudflare Pages build settings:

- Framework preset: None
- Build command: *(leave empty)*
- Build output directory: `/`
- Production branch: `main`

`404.html` gives unknown URLs a real 404 status. Without it, Cloudflare Pages would serve the homepage with a 200 status for every unknown URL.
