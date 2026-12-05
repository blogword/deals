// Cloudflare Worker entry point (the site is deployed as a Worker with static assets).
// Every page is a static file in dist/, served by the assets layer before this code runs, so the
// Worker only sees requests that no file matches. It hands them back to the assets binding, which
// answers with dist/404.html and a 404 status.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
