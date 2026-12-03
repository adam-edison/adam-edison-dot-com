import type { init } from '@sentry/nextjs';

type SentryOptions = NonNullable<Parameters<typeof init>[0]>;

const personalDataKeys = ['forwarded', '-ip', 'remote-', 'via', '-user'];

// Sentry collects user details, cookies, and request bodies by default. These settings turn the collection off.
export const sentryDataCollection: SentryOptions['dataCollection'] = {
  userInfo: false,
  cookies: false,
  httpHeaders: {
    request: { deny: personalDataKeys },
    response: { deny: personalDataKeys }
  },
  httpBodies: [],
  urlQueryParams: { deny: personalDataKeys },
  genAI: { inputs: false, outputs: false },
  databaseQueryData: false,
  graphQL: { document: false, variables: false }
};
