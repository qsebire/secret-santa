import { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export default function ContainerCard({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'bg-orange-200 relative z-50 h-8/12 aspect-[6/7] py-6 px-8 rounded-2xl mx-auto shadow-2xl',
                className
            )}
        >
            {children}
        </div>
    );
}
