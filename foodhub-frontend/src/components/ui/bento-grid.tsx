import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface BentoGridProps {
  className?: string;
  children?: ReactNode;
}

export const BentoGrid = ({ className, children }: BentoGridProps) => {
  return (
    <div
      className={cn(
        'mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3',
        className,
      )}
    >
      {children}
    </div>
  );
};

interface BentoGridItemProps {
  className?: string;
  title?: ReactNode;
  description?: ReactNode;
  header?: ReactNode;
  icon?: ReactNode;
}

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: BentoGridItemProps) => {
  return (
    <div
      className={cn(
        'group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-base-200 bg-white p-5 text-base-content shadow-lg transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl dark:bg-white dark:text-base-content',
        className,
      )}
    >
      {header}
      <div className="transition duration-200 group-hover/bento:translate-x-2">
        {icon && <div className="mb-2 text-primary">{icon}</div>}
        <div className="mt-1 mb-2 font-sans text-lg font-bold text-neutral-900">{title}</div>
        <div className="font-sans text-sm font-normal text-neutral-600">{description}</div>
      </div>
    </div>
  );
};

