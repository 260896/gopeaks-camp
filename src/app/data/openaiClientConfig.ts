const rawBaseUrl = import.meta.env.VITE_OPENAI_BASE_URL;
const rawApiKey = import.meta.env.VITE_OPENAI_API_KEY;

export const openaiClientConfig = {
  baseURL: typeof rawBaseUrl === 'string' ? rawBaseUrl : '',
  apiKey: typeof rawApiKey === 'string' ? rawApiKey : '',
} as const;

export function hasOpenAIClientConfig() {
  return Boolean(openaiClientConfig.baseURL && openaiClientConfig.apiKey);
}
