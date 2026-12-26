/**
 * Narrows the result of `t(key, { returnObjects: true })` to a list of objects.
 * i18next types this as a string, so the one unavoidable assertion lives here, with a runtime
 * check, instead of an `as unknown as` at every call site.
 */
export function tArray<TItem extends object>(value: unknown): TItem[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is TItem => typeof item === "object" && item !== null);
}
