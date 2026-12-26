/** Single place to forward errors to a reporting service later; console for now. */
export const logger = {
  warn: (message: string, error?: unknown): void => console.warn(message, error),
  error: (message: string, error?: unknown): void => console.error(message, error),
};
