import { createElement } from 'react';
import type { LucideProps } from 'lucide-react';
import { iconFor } from '../lib/icons';

interface Props extends LucideProps {
  name: string;
}

/** A Lucide icon by the name the data uses. Decorative: hidden from assistive tech. */
function Icon({ name, ...rest }: Props) {
  return createElement(iconFor(name), { 'aria-hidden': true, ...rest });
}

export default Icon;
