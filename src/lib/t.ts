import { Dictionary, DictionaryValue } from '../types/common';

export function t(obj: Dictionary, path: string, fallback?: string): string {
  const value = path.split('.').reduce<DictionaryValue | undefined>((acc, key) => {
    if (!acc || typeof acc !== 'object' || Array.isArray(acc)) {
      return undefined;
    }

    return (acc as Dictionary)[key];
  }, obj);

  if (typeof value === 'string') return value;
  return fallback ?? path;
}
