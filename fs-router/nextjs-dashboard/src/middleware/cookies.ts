import type { MiddlewareHandler } from 'hono';
import { getCookieJar, runWithCookieJar } from '../lib/cookie-jar';

// Collects the cookies queued during a request and writes them onto the
// response. See src/lib/cookie-jar.ts for why this indirection exists.
const cookies = (): MiddlewareHandler => {
  return async (c, next) => {
    await runWithCookieJar(async () => {
      await next();
      for (const value of getCookieJar()?.setCookies ?? []) {
        c.header('set-cookie', value, { append: true });
      }
    });
  };
};

export default cookies;
