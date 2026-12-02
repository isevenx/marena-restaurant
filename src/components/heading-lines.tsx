import { Text } from 'fimo-next';
import type { FimoString } from 'fimo-next';

/** A heading line that rises out of a mask when it scrolls into view. */
export function MaskLine({ value, className = '' }: { value: FimoString; className?: string }) {
  return (
    <span className={`line-mask ${className}`}>
      <Text value={value} as="span" data-line="" />
    </span>
  );
}
