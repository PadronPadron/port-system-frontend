import { Dictionary } from '../types/common';
import { t } from './t';

type NavigationMessages = Dictionary;

export function getPrimaryNavItems(messages: NavigationMessages) {
  return getPortWorkspaceNavItems(messages, '/');
}

export function getPortWorkspaceNavItems(
  messages: NavigationMessages,
  basePath = '/port',
) {
  return [
    {
      label: t(messages, 'dashboard', 'Workspace'),
      href: basePath,
    },
    {
      label: t(messages, 'operations', 'Operations'),
      href: `${basePath}/operations`,
    },
    {
      label: t(messages, 'truckVisits', 'Truck Visits'),
      href: `${basePath}/truck-visits`,
    },
    {
      label: t(messages, 'slots', 'Slots'),
      href: `${basePath}/slots`,
    },
    {
      label: t(messages, 'documents', 'Documents'),
      href: `${basePath}/documents`,
    },
    {
      label: t(messages, 'warehouse', 'Warehouse'),
      href: `${basePath}/warehouse`,
    },
  ];
}
