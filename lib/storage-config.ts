// Only import this module on the server. Never send credentials to the kiosk.
export function storageConfig(
  env: Record<string, string | undefined> = process.env,
) {
  if (env.SARD_DEMO === "1") return { mode: "demo" } as const;
  const upstash = !!(
    env.UPSTASH_REDIS_REST_URL || env.UPSTASH_REDIS_REST_TOKEN
  );
  const url = (
    upstash ? env.UPSTASH_REDIS_REST_URL : env.KV_REST_API_URL
  )?.trim();
  const token = (
    upstash ? env.UPSTASH_REDIS_REST_TOKEN : env.KV_REST_API_TOKEN
  )?.trim();
  if (url || token) {
    if (!url?.startsWith("https://") || !token)
      return { mode: "misconfigured" } as const;
    return { mode: "redis", url, token } as const;
  }
  if (env.VERCEL === "1" || env.VERCEL_ENV) return { mode: "demo" } as const;
  return { mode: "local" } as const;
}
