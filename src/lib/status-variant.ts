import { Variant } from '../components/status-badge';

export function getOperationStatusVariant(status: string): Variant {
  switch (status) {
    case 'READY_FOR_QUEUE':
      return 'blue';
    case 'IN_PROGRESS':
      return 'yellow';
    case 'COMPLETED':
      return 'green';
    case 'ON_HOLD':
      return 'red';
    case 'DRAFT':
      return 'gray';
    case 'PLANNED':
      return 'purple';
    default:
      return 'neutral';
  }
}

export function getReadinessVariant(status: string): Variant {
  switch (status) {
    case 'READY':
      return 'green';
    case 'PENDING':
      return 'yellow';
    default:
      return 'neutral';
  }
}

export function getArrivalVariant(status: string): Variant {
  switch (status) {
    case 'ARRIVED':
      return 'green';
    case 'NOT_ARRIVED':
      return 'gray';
    default:
      return 'neutral';
  }
}

export function getSlotVariant(status: string): Variant {
  switch (status) {
    case 'AVAILABLE':
      return 'green';
    case 'RESERVED':
      return 'blue';
    case 'IN_USE':
      return 'yellow';
    case 'COMPLETED':
      return 'gray';
    case 'BLOCKED':
      return 'red';
    default:
      return 'neutral';
  }
}

export function getDocumentVariant(status: string): Variant {
  switch (status) {
    case 'VERIFIED':
      return 'green';
    case 'REJECTED':
      return 'red';
    case 'PENDING':
      return 'yellow';
    default:
      return 'neutral';
  }
}
