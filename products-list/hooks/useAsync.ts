"use client";

import { useCallback, useEffect, useState } from "react";

export type AsyncStatus = "loading" | "success" | "error";

export interface AsyncState<T> {
  data: T | undefined;
  status: AsyncStatus;
  isLoading: boolean;
  error: Error | null;
  /** Re-runs the current request (e.g. from an error state's "Try again"). */
  retry: () => void;
}

type Loader<T> = (signal: AbortSignal) => Promise<T>;

/** One request = one loader + one attempt. Compared by identity. */
interface Request<T> {
  load: Loader<T>;
  attempt: number;
}

type Settled<T> =
  | { request: Request<T>; data: T; error: null }
  | { request: Request<T>; data: undefined; error: Error };

function toError(error: unknown): Error {
  return error instanceof Error ? error : new Error("Something went wrong. Please try again.");
}

/**
 * Generic fetch-state hook shared by the data hooks.
 *
 * - `load` must be memoised (useCallback); a new `load` starts a new request.
 * - The previous request is aborted when a new one starts or on unmount, so a
 *   slow, stale response can never overwrite a newer one.
 * - Loading is derived (the settled request isn't the current one) rather than
 *   set synchronously inside the effect.
 */
export function useAsync<T>(load: Loader<T>): AsyncState<T> {
  const [attempt, setAttempt] = useState(0);
  const [request, setRequest] = useState<Request<T>>({ load, attempt });
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  // Start a new request when the loader or attempt changes
  // (adjusting state during render: https://react.dev/learn/you-might-not-need-an-effect).
  if (request.load !== load || request.attempt !== attempt) {
    setRequest({ load, attempt });
  }

  useEffect(() => {
    const controller = new AbortController();
    request
      .load(controller.signal)
      .then((data) => setSettled({ request, data, error: null }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // superseded by a newer request
        setSettled({ request, data: undefined, error: toError(error) });
      });
    return () => controller.abort();
  }, [request]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  const current = settled?.request === request ? settled : null;
  const status: AsyncStatus = !current ? "loading" : current.error ? "error" : "success";

  return {
    data: current?.data,
    status,
    isLoading: status === "loading",
    error: current?.error ?? null,
    retry,
  };
}
