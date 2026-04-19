import { Dictionary } from '../types/common';
import { t } from './t';

export type AppRole =
  | 'admin'
  | 'port_supervisor'
  | 'port_dispatcher'
  | 'terminal_operator'
  | 'gate_operator'
  | 'yard_operator'
  | 'documents_officer'
  | 'client'
  | 'viewer';

export type AppPanel =
  | 'admin'
  | 'supervisor'
  | 'dispatch_barge'
  | 'dispatch_truck'
  | 'warehouse'
  | 'documents'
  | 'client';

type NavItem = {
  label: string;
  href: string;
};

export function resolvePanelForRole(role: AppRole): AppPanel {
  if (role === 'admin') {
    return 'admin';
  }

  if (role === 'client') {
    return 'client';
  }

  if (role === 'port_supervisor' || role === 'viewer') {
    return 'supervisor';
  }

  if (role === 'yard_operator') {
    return 'warehouse';
  }

  if (role === 'documents_officer') {
    return 'documents';
  }

  if (role === 'port_dispatcher') {
    return 'dispatch_barge';
  }

  if (role === 'gate_operator') {
    return 'dispatch_truck';
  }

  return 'supervisor';
}

export function isAdminRole(role: AppRole) {
  return resolvePanelForRole(role) === 'admin';
}

export function isClientRole(role: AppRole) {
  return resolvePanelForRole(role) === 'client';
}

export function isPortRole(role: AppRole) {
  return (
    resolvePanelForRole(role) === 'supervisor' ||
    resolvePanelForRole(role) === 'dispatch_barge' ||
    resolvePanelForRole(role) === 'dispatch_truck' ||
    resolvePanelForRole(role) === 'warehouse' ||
    resolvePanelForRole(role) === 'documents'
  );
}

export function isSupervisorRole(role: AppRole) {
  return resolvePanelForRole(role) === 'supervisor';
}

export function isBargeDispatcherRole(role: AppRole) {
  return resolvePanelForRole(role) === 'dispatch_barge';
}

export function isTruckDispatcherRole(role: AppRole) {
  return resolvePanelForRole(role) === 'dispatch_truck';
}

export function isWarehouseRole(role: AppRole) {
  return resolvePanelForRole(role) === 'warehouse';
}

export function isDocumentsRole(role: AppRole) {
  return resolvePanelForRole(role) === 'documents';
}

export function getDefaultRouteForRole(
  role: AppRole,
  selectedPortId?: string | null,
) {
  if (role === 'admin') {
    return '/admin';
  }

  if (role === 'client') {
    return selectedPortId ? '/client' : '/client/ports';
  }

  if (role === 'port_supervisor' || role === 'viewer') {
    return '/supervisor';
  }

  if (role === 'port_dispatcher') {
    return '/dispatch';
  }

  if (role === 'gate_operator') {
    return '/dispatch/truck';
  }

  if (role === 'terminal_operator') {
    return '/operations';
  }

  if (role === 'yard_operator') {
    return '/warehouse';
  }

  if (role === 'documents_officer') {
    return '/documents';
  }

  return '/supervisor';
}

export function getAdminNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/admin' },
    { label: t(messages, 'ports', 'Ports'), href: '/admin/ports' },
    { label: t(messages, 'portStaff', 'Port Staff'), href: '/admin/port-staff' },
    { label: t(messages, 'clients', 'Companies'), href: '/admin/companies' },
    {
      label: t(messages, 'companyAccess', 'Company Access'),
      href: '/admin/company-access',
    },
    {
      label: t(messages, 'clientRepresentatives', 'Client Representatives'),
      href: '/admin/client-representatives',
    },
    {
      label: t(messages, 'apiClients', 'API Clients'),
      href: '/admin/api-clients',
    },
    { label: t(messages, 'webhooks', 'Webhooks'), href: '/admin/webhooks' },
    {
      label: t(messages, 'referenceData', 'Reference Data'),
      href: '/admin/reference-data',
    },
  ];
}

export function getPortNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Workspace'), href: '/port' },
    { label: t(messages, 'operations', 'Operations'), href: '/port/operations' },
    {
      label: t(messages, 'truckVisits', 'Truck Visits'),
      href: '/port/truck-visits',
    },
    { label: t(messages, 'slots', 'Slots'), href: '/port/slots' },
    { label: t(messages, 'documents', 'Documents'), href: '/port/documents' },
    { label: t(messages, 'warehouse', 'Warehouse'), href: '/port/warehouse' },
  ];
}

export function getSupervisorNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/supervisor' },
    {
      label: t(messages, 'operations', 'Operations Board'),
      href: '/supervisor/operations',
    },
    {
      label: t(messages, 'truckVisits', 'Truck Visits'),
      href: '/supervisor/truck-visits',
    },
    {
      label: t(messages, 'documents', 'Documents'),
      href: '/supervisor/documents',
    },
    {
      label: t(messages, 'warehouse', 'Warehouse'),
      href: '/supervisor/warehouse',
    },
    { label: t(messages, 'slots', 'Slots'), href: '/supervisor/slots' },
    { label: t(messages, 'alerts', 'Alerts'), href: '/supervisor/alerts' },
  ];
}

export function getBargeDispatchNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/dispatch/barge' },
    {
      label: t(messages, 'operations', 'Barge Operations'),
      href: '/dispatch/barge/operations',
    },
    {
      label: t(messages, 'slots', 'Barge Slots'),
      href: '/dispatch/barge/slots',
    },
    {
      label: t(messages, 'queue', 'Queue'),
      href: '/dispatch/barge/queue',
    },
  ];
}

export function getTruckDispatchNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/dispatch/truck' },
    {
      label: t(messages, 'truckVisits', 'Truck Visits'),
      href: '/dispatch/truck/visits',
    },
    {
      label: t(messages, 'slots', 'Truck Slots'),
      href: '/dispatch/truck/slots',
    },
    {
      label: t(messages, 'gateQueue', 'Gate Queue'),
      href: '/dispatch/truck/gate-queue',
    },
  ];
}

export function getWarehouseNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/warehouse' },
    {
      label: t(messages, 'cargoItems', 'Cargo Items'),
      href: '/warehouse/cargo-items',
    },
    {
      label: t(messages, 'operations', 'Operation Readiness'),
      href: '/warehouse/operations',
    },
  ];
}

export function getDocumentsNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/documents' },
    {
      label: t(messages, 'pendingDocuments', 'Pending Documents'),
      href: '/documents/pending',
    },
    {
      label: t(messages, 'uploadCenter', 'Upload Center'),
      href: '/documents/upload',
    },
  ];
}

export function getClientNavItems(messages: Dictionary): NavItem[] {
  return [
    { label: t(messages, 'dashboard', 'Dashboard'), href: '/client' },
    { label: t(messages, 'ports', 'Ports'), href: '/client/ports' },
    {
      label: t(messages, 'operations', 'My Operations'),
      href: '/client/operations',
    },
    {
      label: t(messages, 'truckVisits', 'Truck Visits'),
      href: '/client/truck-visits',
    },
    { label: t(messages, 'documents', 'My Documents'), href: '/client/documents' },
    { label: t(messages, 'slots', 'My Slots'), href: '/client/slots' },
    {
      label: t(messages, 'companyUsers', 'Company Users'),
      href: '/client/company-users',
    },
    { label: t(messages, 'profile', 'Profile'), href: '/client/profile' },
  ];
}
