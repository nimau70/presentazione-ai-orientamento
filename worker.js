// Workers Static Assets: serve la cartella del repo (index.html, css, js, assets)
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
