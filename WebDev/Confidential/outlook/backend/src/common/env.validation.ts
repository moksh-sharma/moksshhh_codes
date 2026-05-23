export function validateEnv(config: Record<string, unknown>): Record<string, unknown> {
  const required = [
    'AZURE_TENANT_ID',
    'AZURE_CLIENT_ID',
    'AZURE_CLIENT_SECRET',
  ] as const;

  for (const key of required) {
    if (!config[key] || typeof config[key] !== 'string') {
      throw new Error(`Missing or invalid environment variable: ${key}`);
    }
  }

  return config;
}
