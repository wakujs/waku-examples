import type { MiddlewareHandler } from 'hono';
import { getCookieJar, runWithCookieJar } from '../lib/cookie-jar';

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
