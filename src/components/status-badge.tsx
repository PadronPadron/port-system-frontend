export type Variant =
  | 'neutral'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'red'
  | 'purple'
  | 'gray';

type Props = {
  label: string;
  variant?: Variant;
};

function getVariantClasses(variant: Variant) {
  switch (variant) {
    case 'blue':
      return 'border-blue-200 bg-blue-50 text-blue-700';
    case 'green':
      return 'border-green-200 bg-green-50 text-green-700';
    case 'yellow':
      return 'border-yellow-200 bg-yellow-50 text-yellow-700';
    case 'red':
      return 'border-red-200 bg-red-50 text-red-700';
    case 'purple':
      return 'border-purple-200 bg-purple-50 text-purple-700';
    case 'gray':
      return 'border-gray-200 bg-gray-100 text-gray-700';
    case 'neutral':
    default:
      return 'border-gray-200 bg-white text-gray-700';
  }
}

export default function StatusBadge({
  label,
  variant = 'neutral',
}: Props) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${getVariantClasses(
        variant,
      )}`}
    >
      {label}
    </span>
  );
}
