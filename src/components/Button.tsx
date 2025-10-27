import { ButtonHTMLAttributes } from 'react';
import { cva, VariantProps } from 'class-variance-authority';
import { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

const buttonVariants = cva('cursor-pointer', {
    variants: {
        variant: {
            default: 'bg-white text-background hover:bg-foreground',
            red: 'bg-background text-white hover:text-foredround',
        },
        size: {
            sm: 'py-1 px-2 text-sm rounded-md font-medium',
            md: 'py-1.5 px-3 text-base rounded-lg font-medium',
            lg: 'py-2 px-4 text-lg rounded-xl font-semibold',
            xl: 'py-3 px-6 text-xl rounded-2xl font-semibold',
            '2xl': 'py-4 px-8 text-2xl font-bold rounded-2xl',
            '3xl': 'py-5 px-10 text-3xl font-bold rounded-3xl',
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'xl',
    },
});

interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    label: string;
}

export default function Button({
    variant,
    size,
    label,
    className,
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        >
            {label}
        </button>
    );
}
