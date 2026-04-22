import { getSession } from "next-auth/react";
import { env } from "@/env.mjs";

interface FetchOptions extends RequestInit {
  requireAuth?: boolean;
}

export const apiClient = async <T>(endpoint: string, options: FetchOptions = {}): Promise<T> => {
  const { requireAuth = true, ...customConfig } = options;
  const baseUrl = env.NEXT_PUBLIC_API_GATEWAY_URL;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (requireAuth) {
    const session = await getSession();
    const token = (session?.user as { id?: string })?.id ?? session?.user?.email;
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...customConfig,
    headers: { ...headers, ...customConfig.headers },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API call failed: ${response.statusText}`);
  }

  return response.json();
};
