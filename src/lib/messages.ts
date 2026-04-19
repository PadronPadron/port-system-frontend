import { Locale } from './i18n';
import { Dictionary } from '../types/common';

type Messages = {
  common: Dictionary;
  navigation: Dictionary;
  dashboard: Dictionary;
  operations: Dictionary;
  statuses: Dictionary;
  slots: Dictionary;
  documents: Dictionary;
  warehouse: Dictionary;
};

export async function getMessages(locale: Locale): Promise<Messages> {
  return {
    common: (await import(`../messages/${locale}/common.json`)).default,
    navigation: (await import(`../messages/${locale}/navigation.json`)).default,
    dashboard: (await import(`../messages/${locale}/dashboard.json`)).default,
    operations: (await import(`../messages/${locale}/operations.json`)).default,
    statuses: (await import(`../messages/${locale}/statuses.json`)).default,
    slots: (await import(`../messages/${locale}/slots.json`)).default,
    documents: (await import(`../messages/${locale}/documents.json`)).default,
    warehouse: (await import(`../messages/${locale}/warehouse.json`)).default,
  };
}
