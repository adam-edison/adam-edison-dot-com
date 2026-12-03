import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const deny = ['forwarded', '-ip', 'remote-', 'via', '-user'];

const privateDataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: { request: { deny }, response: { deny } },
  httpBodies: [],
  urlQueryParams: { deny },
  genAI: { inputs: false, outputs: false },
  databaseQueryData: false,
  graphQL: { document: false, variables: false }
};

const init = vi.fn();

function initDataCollections(): unknown[] {
  return init.mock.calls.map(([options]) => options.dataCollection);
}

describe('Sentry data collection', () => {
  beforeEach(() => {
    vi.resetModules();
    init.mockClear();
    vi.doMock('@sentry/nextjs', () => ({
      init,
      captureRequestError: vi.fn(),
      captureRouterTransitionStart: vi.fn()
    }));
    vi.stubEnv('NEXT_PUBLIC_SENTRY_DISABLED', 'false');
    vi.stubEnv('SENTRY_DSN', 'https://abc@o0.ingest.sentry.io/0');
    vi.stubEnv('NEXT_PUBLIC_SENTRY_DSN', 'https://abc@o0.ingest.sentry.io/0');
    vi.stubEnv('NEXT_RUNTIME', 'nodejs');
  });

  afterEach(() => {
    vi.doUnmock('@sentry/nextjs');
    vi.unstubAllEnvs();
  });

  it('turns off personal data on the server', async () => {
    const { register } = await import('@/instrumentation');

    await register();

    expect(initDataCollections()).toEqual([privateDataCollection]);
  });

  it('turns off personal data in the browser', async () => {
    await import('@/instrumentation-client');

    expect(initDataCollections()).toEqual([privateDataCollection]);
  });
});
