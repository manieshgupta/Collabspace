import { EXPRESS_SERVER_URL } from "../Globle";

export const SERVER_SLEEP_MESSAGE =
  "Execution server is currently in sleep mode to conserve cloud credits—wake up EC2 to start a live session.";

/**
 * Probes the backend API with a short timeout to verify EC2 is awake.
 * Returns true if the backend responds (status < 500), false on network/timeout/5xx errors.
 */
export async function checkBackendAvailability(
  timeoutMs = 4500
): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${EXPRESS_SERVER_URL}/health`, {
      method: "GET",
      signal: controller.signal,
      cache: "no-store",
    });
    return response.status < 500;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
