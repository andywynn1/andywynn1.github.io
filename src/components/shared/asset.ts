/** Turns a JSON path such as "assets/albums/x.webp" into a URL that works in production. */
export const asset = (path: string) =>
  /^(https?:|mailto:)/.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, '')
