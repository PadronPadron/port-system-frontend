import 'server-only';

import {
  DashboardResponse,
  OperationCard,
  ReadinessStatus,
} from '../types/dashboard';
import { getAuthSession } from './auth/session';

type RequestOptions = {
  includeSelectedPort?: boolean;
};

export class ApiError extends Error {
  status: number;
  body: string;

  constructor(message: string, status: number, body: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

type GetOperationsParams = {
  status?: string;
  bargeNumber?: string;
  transportType?: 'BARGE' | 'TRUCK';
};

type GetTruckVisitsParams = {
  status?: string;
  clientId?: string;
  slotId?: string;
  truckNumber?: string;
};

export type NamedEntity = {
  id: string;
  name: string;
};

export type PortRecord = {
  id: string;
  code: string;
  name: string;
  country?: string | null;
  city?: string | null;
  timezone?: string | null;
  isActive: boolean;
};

export type PortSummary = {
  portId: string;
  activeStaffCount: number;
  companyCount: number;
  operationCount: number;
  activeOperationCount: number;
  truckVisitCount: number;
  pendingDocumentsCount: number;
  availableSlotsCount: number;
  reservedSlotsCount: number;
};

export type PortUser = {
  id: string;
  fullName: string;
  email?: string | null;
  login: string;
  role: string;
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt?: string;
};

export type Company = {
  id: string;
  name: string;
  code?: string | null;
  companyType?: string | null;
  notes?: string | null;
  isActive: boolean;
};

export type CompanyPortAccess = {
  id: string;
  clientId: string;
  clientName: string;
  portId: string;
  portCode: string;
  portName: string;
  plan: string;
  maxUsers: number;
  portalEnabled: boolean;
  contractNumber?: string | null;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ClientRepresentative = {
  id: string;
  clientId: string;
  fullName: string;
  email?: string | null;
  login: string;
  roleInCompany: string;
  isActive: boolean;
  client?: {
    id: string;
    name: string;
  } | null;
};

export type ApiClientRecord = {
  id: string;
  name: string;
  role: string;
  keyPrefix?: string | null;
  isActive: boolean;
  clientId?: string | null;
  portId?: string | null;
  createdAt?: string;
};

export type WebhookEndpoint = {
  id: string;
  url: string;
  eventType: string;
  isActive: boolean;
  createdAt?: string;
};

export type WebhookDelivery = {
  id: string;
  eventType: string;
  targetUrl: string;
  status: string;
  createdAt?: string;
  lastError?: string | null;
};

export type Slot = {
  id: string;
  resource: string;
  startAt: string;
  endAt: string;
  status: string;
  slotType?: 'BARGE' | 'TRUCK';
  operations?: { id: string }[];
};

export type OperationDocument = {
  id: string;
  documentTypeId: string;
  title: string;
  comment?: string | null;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  documentType?: {
    id?: string;
    name?: string | null;
  } | null;
};

export type CargoItem = {
  id: string;
  cargoTypeId: string;
  title: string;
  quantity?: string | null;
  unit?: string | null;
  comment?: string | null;
  status: ReadinessStatus;
  cargoType?: {
    id?: string;
    name?: string | null;
  } | null;
};

export type AuditItem = {
  id: string;
  action: string;
  message?: string | null;
  createdAt: string;
};

export type OperationDetails = OperationCard & {
  documents: OperationDocument[];
  cargoItems: CargoItem[];
  vesselType?: {
    id: string;
    name: string;
  } | null;
};

export type OperationDetailsResponse = {
  operation: OperationDetails;
  summaries: {
    documents: {
      total: number;
      verifiedCount: number;
      rejectedCount?: number;
      pendingCount?: number;
      requiredTotal?: number;
      missingRequiredCount: number;
      missingRequiredDocuments?: NamedEntity[];
      allRequiredPresent?: boolean;
      allVerified?: boolean;
    };
    cargo: {
      total: number;
      readyCount: number;
      pendingCount: number;
      hasCargoItems?: boolean;
      allReady?: boolean;
    };
  };
  audit: AuditItem[];
};

export type ReferenceData = {
  clients: Company[];
  vesselTypes: NamedEntity[];
  documentTypes: NamedEntity[];
  requiredDocumentTypes: NamedEntity[];
  cargoTypes: NamedEntity[];
};

export type TruckVisit = {
  id: string;
  status: string;
  truckNumber: string;
  trailerNumber?: string | null;
  driverName: string;
  driverDocument?: string | null;
  cargoDescription?: string | null;
  referenceNumber?: string | null;
  plannedArrival?: string | null;
  arrivedAt?: string | null;
  gateInAt?: string | null;
  loadingStartedAt?: string | null;
  completedAt?: string | null;
  note?: string | null;
  client?: {
    id: string;
    name: string;
  } | null;
  slot?: {
    id: string;
    resource: string;
    startAt: string;
    endAt: string;
  } | null;
};

export type ClientPortalPort = {
  accessId?: string;
  portId: string;
  portCode: string;
  portName: string;
  plan?: string;
  portalEnabled?: boolean;
  maxUsers?: number;
};

export type ClientPortalDashboard = {
  operationsCount?: number;
  truckVisitsCount?: number;
  pendingDocumentsCount?: number;
  activeSlotsCount?: number;
  [key: string]: string | number | boolean | null | undefined | object;
};

export type ClientPortalDocument = {
  id: string;
  title: string;
  status: string;
  documentType?: {
    name?: string | null;
  } | null;
  operation?: {
    id: string;
    bargeNumber: string;
    bargeName?: string | null;
  } | null;
};

export type ClientCompanyUser = {
  id: string;
  fullName: string;
  email?: string | null;
  login: string;
  roleInCompany: string;
  isActive: boolean;
};

export type ClientCompanyUsersResponse = {
  company: {
    id: string;
    name: string;
    companyType?: string | null;
  };
  selectedPort: {
    portId: string;
    plan?: string;
    maxUsers: number;
    portalEnabled: boolean;
  };
  users: ClientCompanyUser[];
};

type AuthRole =
  | 'admin'
  | 'port_supervisor'
  | 'port_dispatcher'
  | 'terminal_operator'
  | 'gate_operator'
  | 'yard_operator'
  | 'documents_officer'
  | 'viewer'
  | 'client';

export type AuthContext =
  | {
      authSource: string;
      role: 'client';
      selectedPortId: string | null;
      clientId: string;
      clientUserId: string | null;
      login: string | null;
      availablePorts: ClientPortalPort[];
    }
  | {
      authSource: string;
      role: Exclude<AuthRole, 'client'>;
      portId?: string | null;
      clientId?: string | null;
      name?: string;
      login?: string | null;
      portUserId?: string;
      user?: {
        id: string;
        fullName: string;
        email?: string | null;
        role: string;
      };
      port?: {
        id: string;
        code: string;
        name: string;
        timezone?: string | null;
      };
    };

export type PortLoginResponse = {
  accessToken: string;
  tokenType: 'Bearer';
  expiresAt: string;
  user: {
    id: string;
    fullName: string;
    email?: string | null;
    login: string;
    role: string;
    portId: string;
    portName: string;
  };
};

export type ClientLoginResponse = {
  accessToken: string;
  tokenType: 'Bearer';
  expiresAt: string;
  selectedPortId: string | null;
  availablePorts: ClientPortalPort[];
  user: {
    id: string;
    fullName: string;
    email?: string | null;
    login: string;
    roleInCompany: string;
    clientId: string;
    clientName: string;
    companyType?: string | null;
  };
};

function getBaseUrl() {
  const raw =
    process.env.PORT_SYSTEM_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    'http://localhost:3000';

  const normalized = raw.replace(/\/$/, '');
  return normalized.endsWith('/api/v1')
    ? normalized
    : `${normalized}/api/v1`;
}

async function getAuthHeaders(options?: RequestOptions) {
  const headers = new Headers();
  const session = await getAuthSession();

  if (session) {
    if (session.mode === 'admin') {
      headers.set('x-api-key', session.token);
    } else {
      headers.set('Authorization', `Bearer ${session.token}`);
    }

    if (options?.includeSelectedPort && session.selectedPortId) {
      headers.set('x-port-id', session.selectedPortId);
    }

    return headers;
  }

  const bootstrapKey =
    process.env.PORT_SYSTEM_API_KEY ??
    process.env.PORT_SYSTEM_BOOTSTRAP_API_KEY ??
    process.env.API_KEY;

  if (bootstrapKey) {
    headers.set('x-api-key', bootstrapKey);
  }

  return headers;
}

async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  options?: RequestOptions,
): Promise<T> {
  const headers = await getAuthHeaders(options);

  if (init?.headers) {
    const extraHeaders = new Headers(init.headers);
    extraHeaders.forEach((value, key) => headers.set(key, value));
  }

  const response = await fetch(`${getBaseUrl()}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    const text = await response.text();
    throw new ApiError(
      `API ${init?.method ?? 'GET'} ${path} failed`,
      response.status,
      text,
    );
  }

  if (response.status === 204) {
    return null as T;
  }

  return response.json() as Promise<T>;
}

function buildQuery(params: Record<string, string | undefined>) {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      query.set(key, value);
    }
  }

  const queryString = query.toString();
  return queryString ? `?${queryString}` : '';
}

async function requirePortId() {
  const auth = await getCurrentAuthContext();

  const portId =
    auth && auth.role === 'client' ? auth.selectedPortId : auth?.portId;

  if (!portId) {
    throw new Error('No active port context is available for this action.');
  }

  return portId;
}

export async function loginPortUser(data: {
  login: string;
  password: string;
}) {
  return apiFetch<PortLoginResponse>(
    '/auth/port-login',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    },
  );
}

export async function loginClientUser(data: {
  login: string;
  password: string;
}) {
  return apiFetch<ClientLoginResponse>(
    '/auth/client-login',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    },
  );
}

export async function getAuthContextByApiKey(apiKey: string) {
  const response = await fetch(`${getBaseUrl()}/auth/me`, {
    headers: {
      'x-api-key': apiKey,
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Invalid admin API key: ${response.status} ${text}`);
  }

  return response.json() as Promise<AuthContext>;
}

export async function getAuthContextByToken(
  token: string,
  selectedPortId?: string | null,
) {
  const headers = new Headers({
    Authorization: `Bearer ${token}`,
  });

  if (selectedPortId) {
    headers.set('x-port-id', selectedPortId);
  }

  const response = await fetch(`${getBaseUrl()}/auth/me`, {
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    const text = await response.text();
    throw new ApiError('Unable to load auth context', response.status, text);
  }

  return response.json() as Promise<AuthContext>;
}

export async function getCurrentAuthContext(): Promise<AuthContext | null> {
  try {
    return await apiFetch<AuthContext>('/auth/me', undefined, {
      includeSelectedPort: true,
    });
  } catch {
    return null;
  }
}

export async function selectClientPort(portId: string) {
  return apiFetch<{ success: boolean; selectedPortId: string }>(
    `/auth/client/select-port/${portId}`,
    {
      method: 'POST',
    },
  );
}

export async function logoutCurrentSession(mode: 'port' | 'client') {
  return apiFetch<{ success: boolean }>(
    mode === 'client' ? '/auth/client/logout' : '/auth/port/logout',
    {
      method: 'POST',
    },
  );
}

export async function getDashboardFull(): Promise<DashboardResponse> {
  return apiFetch<DashboardResponse>('/operations/dashboard/full');
}

export async function getOperations(
  params?: GetOperationsParams,
): Promise<OperationCard[]> {
  const query = buildQuery({
    status: params?.status,
    bargeNumber: params?.bargeNumber,
    transportType: params?.transportType,
  });

  return apiFetch<OperationCard[]>(`/operations${query}`);
}

export async function getOperationFull(
  id: string,
): Promise<OperationDetailsResponse> {
  return apiFetch<OperationDetailsResponse>(`/operations/${id}/full`);
}

export async function getReferenceData(): Promise<ReferenceData> {
  return apiFetch<ReferenceData>('/reference-data');
}

export async function createOperation(data: {
  bargeNumber: string;
  bargeName?: string;
  clientId?: string;
  vesselTypeId?: string;
  note?: string;
  transportType?: 'BARGE' | 'TRUCK';
  eta?: string;
  plannedStart?: string;
  plannedEnd?: string;
}) {
  const portId = await requirePortId();

  return apiFetch<{ id: string }>(
    '/operations',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        portId,
      }),
    },
  );
}

export async function markOperationArrived(id: string) {
  return apiFetch(`/operations/${id}/arrived`, { method: 'PATCH' });
}

export async function startOperation(id: string) {
  return apiFetch(`/operations/${id}/start`, { method: 'PATCH' });
}

export async function completeOperation(id: string) {
  return apiFetch(`/operations/${id}/complete`, { method: 'PATCH' });
}

export async function holdOperation(id: string, reason?: string) {
  return apiFetch(`/operations/${id}/hold`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reason ? { reason } : {}),
  });
}

export async function getAvailableSlots(
  resource?: string,
  date?: string,
  slotType = 'BARGE',
): Promise<Slot[]> {
  const query = buildQuery({
    resource,
    date,
    slotType,
  });

  return apiFetch<Slot[]>(`/slots/available${query}`);
}

export async function assignSlotToOperation(id: string, slotId: string) {
  return apiFetch(`/operations/${id}/assign-slot`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ slotId }),
  });
}

export async function unassignSlotFromOperation(id: string) {
  return apiFetch(`/operations/${id}/unassign-slot`, { method: 'PATCH' });
}

export async function getSlots(
  status?: string,
  slotType = 'BARGE',
): Promise<Slot[]> {
  const query = buildQuery({
    status,
    slotType,
  });

  return apiFetch<Slot[]>(`/slots${query}`);
}

export async function createSlot(data: {
  resource: string;
  startAt: string;
  endAt: string;
  slotType?: 'BARGE' | 'TRUCK';
}) {
  const portId = await requirePortId();

  return apiFetch(
    '/slots',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        slotType: data.slotType ?? 'BARGE',
        portId,
      }),
    },
  );
}

export async function getDocumentTypes(): Promise<NamedEntity[]> {
  return apiFetch<NamedEntity[]>('/documents/types');
}

export async function createOperationDocument(data: {
  operationId: string;
  documentTypeId: string;
  title: string;
  comment?: string;
}) {
  return apiFetch('/documents', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function reviewOperationDocument(
  documentId: string,
  data: {
    status: 'VERIFIED' | 'REJECTED';
    comment?: string;
  },
) {
  return apiFetch(`/documents/${documentId}/review`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function updateOperationDocument(
  documentId: string,
  data: {
    documentTypeId?: string;
    title?: string;
    comment?: string;
  },
) {
  return apiFetch(`/documents/${documentId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function getCargoTypes(): Promise<NamedEntity[]> {
  return apiFetch<NamedEntity[]>('/warehouse/cargo-types');
}

export async function createCargoItem(data: {
  operationId: string;
  cargoTypeId: string;
  title: string;
  quantity?: string;
  unit?: string;
  comment?: string;
}) {
  return apiFetch('/warehouse/cargo-items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function reviewCargoItem(
  cargoItemId: string,
  data: {
    status: 'READY' | 'PENDING';
    comment?: string;
  },
) {
  return apiFetch(`/warehouse/cargo-items/${cargoItemId}/review`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function updateCargoItem(
  cargoItemId: string,
  data: {
    cargoTypeId?: string;
    title?: string;
    quantity?: string;
    unit?: string;
    comment?: string;
  },
) {
  return apiFetch(`/warehouse/cargo-items/${cargoItemId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function deleteCargoItem(cargoItemId: string) {
  return apiFetch(`/warehouse/cargo-items/${cargoItemId}/delete`, {
    method: 'PATCH',
  });
}

export async function reopenCargoItem(cargoItemId: string) {
  return apiFetch(`/warehouse/cargo-items/${cargoItemId}/reopen`, {
    method: 'PATCH',
  });
}

export async function getPorts() {
  return apiFetch<PortRecord[]>('/ports');
}

export async function getPortDetails(id: string) {
  return apiFetch<PortRecord>(`/ports/${id}`);
}

export async function getPortSummary(id: string) {
  return apiFetch<PortSummary>(`/ports/${id}/summary`);
}

export async function getPortUsers(id: string) {
  return apiFetch<PortUser[]>(`/ports/${id}/users`);
}

export async function createPort(data: {
  code: string;
  name: string;
  country?: string;
  city?: string;
  timezone?: string;
}) {
  return apiFetch('/ports', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function createPortUser(
  portId: string,
  data: {
    fullName: string;
    email?: string;
    login: string;
    role: string;
    password?: string;
  },
) {
  return apiFetch(`/ports/${portId}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function deactivatePortUser(portId: string, userId: string) {
  return apiFetch(`/ports/${portId}/users/${userId}/deactivate`, {
    method: 'PATCH',
  });
}

export async function reactivatePortUser(portId: string, userId: string) {
  return apiFetch(`/ports/${portId}/users/${userId}/reactivate`, {
    method: 'PATCH',
  });
}

export async function resetPortUserPassword(portId: string, userId: string) {
  return apiFetch<{ temporaryPassword?: string }>(
    `/ports/${portId}/users/${userId}/reset-password`,
    {
      method: 'POST',
    },
  );
}

export async function getClients() {
  return apiFetch<Company[]>('/clients');
}

export async function createClient(data: {
  name: string;
  code?: string;
  notes?: string;
  companyType?: string;
}) {
  return apiFetch('/clients', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function getCompanyPortAccesses(clientId?: string) {
  return apiFetch<CompanyPortAccess[]>(
    clientId
      ? `/auth/client-companies/${clientId}/port-access`
      : '/auth/client-companies/port-access',
  );
}

export async function createCompanyPortAccess(data: {
  clientId: string;
  portId: string;
  plan?: 'BASIC' | 'STANDARD' | 'ENTERPRISE';
  maxUsers?: number;
  portalEnabled?: boolean;
  contractNumber?: string;
}) {
  return apiFetch('/auth/client-companies/port-access', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function deactivateCompanyPortAccess(id: string) {
  return apiFetch(`/auth/client-companies/port-access/${id}/deactivate`, {
    method: 'PATCH',
  });
}

export async function reactivateCompanyPortAccess(id: string) {
  return apiFetch(`/auth/client-companies/port-access/${id}/reactivate`, {
    method: 'PATCH',
  });
}

export async function getClientRepresentatives() {
  return apiFetch<ClientRepresentative[]>('/auth/client-users');
}

export async function createClientRepresentative(data: {
  clientId: string;
  fullName: string;
  email?: string;
  login: string;
  password?: string;
  roleInCompany?: string;
}) {
  return apiFetch('/auth/client-users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
}

export async function deactivateClientRepresentative(id: string) {
  return apiFetch(`/auth/client-users/${id}/deactivate`, {
    method: 'PATCH',
  });
}

export async function reactivateClientRepresentative(id: string) {
  return apiFetch(`/auth/client-users/${id}/reactivate`, {
    method: 'PATCH',
  });
}

export async function createClientCompanyUser(data: {
  fullName: string;
  email?: string;
  login: string;
  password?: string;
  roleInCompany?: string;
}) {
  return apiFetch('/client-portal/company/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  }, {
    includeSelectedPort: true,
  });
}

export async function deactivateClientCompanyUser(id: string) {
  return apiFetch(`/client-portal/company/users/${id}/deactivate`, {
    method: 'PATCH',
  }, {
    includeSelectedPort: true,
  });
}

export async function reactivateClientCompanyUser(id: string) {
  return apiFetch(`/client-portal/company/users/${id}/reactivate`, {
    method: 'PATCH',
  }, {
    includeSelectedPort: true,
  });
}

export async function getApiClients() {
  return apiFetch<ApiClientRecord[]>('/auth/api-clients');
}

export async function getWebhookEndpoints() {
  return apiFetch<WebhookEndpoint[]>('/webhooks/endpoints');
}

export async function getWebhookDeliveries() {
  return apiFetch<WebhookDelivery[]>('/webhooks/deliveries');
}

export async function getTruckVisits(
  params?: GetTruckVisitsParams,
): Promise<TruckVisit[]> {
  const query = buildQuery({
    status: params?.status,
    clientId: params?.clientId,
    slotId: params?.slotId,
    truckNumber: params?.truckNumber,
  });

  return apiFetch<TruckVisit[]>(`/truck-visits${query}`);
}

export async function getTruckVisit(id: string): Promise<TruckVisit> {
  return apiFetch<TruckVisit>(`/truck-visits/${id}`);
}

export async function markTruckVisitArrived(id: string) {
  return apiFetch(`/truck-visits/${id}/arrived`, {
    method: 'PATCH',
  });
}

export async function markTruckVisitAtGate(id: string) {
  return apiFetch(`/truck-visits/${id}/at-gate`, {
    method: 'PATCH',
  });
}

export async function startTruckVisitLoading(id: string) {
  return apiFetch(`/truck-visits/${id}/start-loading`, {
    method: 'PATCH',
  });
}

export async function completeTruckVisit(id: string) {
  return apiFetch(`/truck-visits/${id}/complete`, {
    method: 'PATCH',
  });
}

export async function cancelTruckVisit(id: string) {
  return apiFetch(`/truck-visits/${id}/cancel`, {
    method: 'PATCH',
  });
}

export async function getClientPortalPorts() {
  return apiFetch<ClientPortalPort[]>('/client-portal/ports', undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientPortalDashboard() {
  return apiFetch<ClientPortalDashboard>('/client-portal/dashboard', undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientPortalOperations() {
  return apiFetch<OperationCard[]>('/client-portal/operations', undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientPortalTruckVisits() {
  return apiFetch<TruckVisit[]>('/client-portal/truck-visits', undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientPortalTruckVisit(id: string) {
  return apiFetch<TruckVisit>(`/client-portal/truck-visits/${id}`, undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientPortalDocuments() {
  return apiFetch<ClientPortalDocument[]>('/client-portal/documents', undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientPortalSlots() {
  return apiFetch<Slot[]>('/client-portal/slots', undefined, {
    includeSelectedPort: true,
  });
}

export async function getClientCompanyUsers() {
  return apiFetch<ClientCompanyUsersResponse>('/client-portal/company/users', undefined, {
    includeSelectedPort: true,
  });
}
