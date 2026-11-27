/*
 * GitHub Pages serves a project repo from /<repo>/, the real domain from /.
 * Every file under public/ goes through asset() so one env var decides which.
 *
 * Preview build:  NEXT_PUBLIC_BASE_PATH=/australian-hydronics npm run build
 * Production:     npm run build
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}
