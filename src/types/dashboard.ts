export type OperationStatus =
  | 'DRAFT'
  | 'PLANNED'
  | 'READY_FOR_QUEUE'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'ON_HOLD';

export type ReadinessStatus = 'PENDING' | 'READY';
export type ArrivalStatus = 'NOT_ARRIVED' | 'ARRIVED';

export type OperationCard = {
  id: string;
  bargeNumber: string;
  bargeName: string | null;
  status: OperationStatus;
  cargoStatus: ReadinessStatus;
  documentsStatus: ReadinessStatus;
  arrivalStatus: ArrivalStatus;
  plannedStart: string | null;
  plannedEnd: string | null;
  actualStart: string | null;
  actualFinish: string | null;
  arrivedAt: string | null;
  note: string | null;
  client?: {
    id: string;
    name: string;
  } | null;
  slot?: {
    id: string;
    resource: string;
    startAt: string;
    endAt: string;
    status: string;
  } | null;
};

export type DashboardResponse = {
  summary: {
    awaitingArrival: number;
    awaitingReadiness: number;
    readyForQueue: number;
    inProgress: number;
    onHold: number;
    completed: number;
  };
  groups: {
    awaitingArrival: OperationCard[];
    awaitingReadiness: OperationCard[];
    readyForQueue: OperationCard[];
    inProgress: OperationCard[];
    onHold: OperationCard[];
    completed: OperationCard[];
  };
  alerts: {
    missingDocuments: {
      count: number;
      items: OperationCard[];
    };
    missingCargo: {
      count: number;
      items: OperationCard[];
    };
    slotAssignedButNotArrived: {
      count: number;
      items: OperationCard[];
    };
    overduePlannedStart: {
      count: number;
      items: OperationCard[];
    };
  };
};