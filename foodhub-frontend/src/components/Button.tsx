import type { ButtonProps as ShadButtonProps } from './ui/button';
import { Button as ShadcnButton } from './ui/button';

type LegacyVariants = 'primary' | 'secondary' | 'danger';

type ButtonProps = Omit<ShadButtonProps, 'variant'> & {
  variant?: LegacyVariants;
};

const variantMap: Record<LegacyVariants, NonNullable<ShadButtonProps['variant']>> = {
  primary: 'default',
  secondary: 'secondary',
  danger: 'destructive',
};

export default function Button({ variant = 'primary', ...props }: ButtonProps) {
  return <ShadcnButton variant={variantMap[variant]} {...props} />;
}


