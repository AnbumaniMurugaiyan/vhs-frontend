export type WithCallback<T = unknown> = T & {
  onSuccess?: (...args: unknown[]) => void;
  onError?: (...args: unknown[]) => void;
};
