// Each test file runs in its own process. Never run local fixtures against
// an inherited deployment database or treat a Vercel CI run as a demo.
for (const key of [
  "VERCEL",
  "VERCEL_ENV",
  "SARD_DEMO",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "KV_REST_API_URL",
  "KV_REST_API_TOKEN",
])
  delete process.env[key];
