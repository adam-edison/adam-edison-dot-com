import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import assert, { fail } from 'node:assert';
import { createServer, IncomingMessage, Server, ServerResponse } from 'node:http';
import { AddressInfo } from 'node:net';
import { text } from 'node:stream/consumers';
import * as Sentry from '@sentry/nextjs';
import { onRequestError, register } from '@/instrumentation';

/*
  This test requires a manual check in Sentry:
  - Remove `.skip` from the test.
  - Run `npm run test:boundary -- --testNamePattern "Sentry Data Collection"`.
  - Open the newest "Sentry boundary test" error in the boundary-test environment in Sentry.
  - Check that the error details do not contain "fake-visitor" or "203.0.113.77".
  - Restore `.skip`.
*/

const visitorHeaders = {
  'Content-Type': 'application/json',
  Cookie: 'session=fake-visitor-cookie',
  Authorization: 'Bearer fake-visitor-login-token',
  'X-Forwarded-For': '203.0.113.77'
};
const visitorBody = JSON.stringify({ message: 'fake-visitor-message' });

function startServer(): Promise<Server> {
  const server = createServer(failRequest);
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function sendFailingRequest(server: Server): Promise<void> {
  const { port } = server.address() as AddressInfo;
  await fetch(`http://127.0.0.1:${port}/api/contact`, { method: 'POST', headers: visitorHeaders, body: visitorBody });
}

async function failRequest(request: IncomingMessage, response: ServerResponse): Promise<void> {
  const { method = '', url: path = '', headers } = request;
  const route = { routerKind: 'Pages Router', routePath: '/api/contact', routeType: 'route' };
  await text(request);

  const error = new Error(`Sentry boundary test ${new Date().toISOString()}`);
  onRequestError(error, { method, path, headers }, route);

  response.writeHead(500).end();
}

describe('Sentry Data Collection (Boundary)', () => {
  const statusCodes: (number | undefined)[] = [];
  let server: Server;

  beforeEach(async () => {
    if (!process.env.SENTRY_DSN) fail('Boundary Sentry test - missing environment variable: SENTRY_DSN');

    vi.stubEnv('NEXT_RUNTIME', 'nodejs');
    vi.stubEnv('NEXT_PUBLIC_SENTRY_DISABLED', 'false');
    vi.stubEnv('NETLIFY_CONTEXT', 'boundary-test');
    await register();

    const client = Sentry.getClient();
    assert(client, 'Expected register to start Sentry');
    client.on('afterSendEvent', (_event, response) => statusCodes.push(response?.statusCode));
    server = await startServer();
  });

  afterEach(async () => {
    server?.close();
    await Sentry.close();
    vi.unstubAllEnvs();
  });

  test.skip('should send a server error to Sentry for a manual check', async () => {
    await sendFailingRequest(server);

    await vi.waitFor(() => expect(statusCodes).toEqual([200]), { timeout: 4_000 });
  });
});
