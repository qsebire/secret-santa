import {
    ChangeEventHandler,
    Dispatch,
    InputHTMLAttributes,
    SetStateAction,
} from 'react';
import { cn } from '../../../../utils/cn';

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    className?: string;
    description?: string;
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
};

export default function InputField({
    label,
    className,
    description,
    value,
    onChange,
    ...props
}: InputFieldProps) {
    const isCenteredText = className && /\btext-center\b/.test(className);

    return (
        <div className={cn('w-full flex flex-col space-y-2', className)}>
            {label && (
                <label className='text-background text-xl font-semibold'>
                    {label}
                </label>
            )}
            <input
                {...props}
                value={value}
                onChange={onChange}
                className={cn(
                    'text-2xl border-b border-background/60 text-background pb-1 outline-0 focus-visible:border-b-2',
                    isCenteredText ? 'text-center' : ''
                )}
            />
            {description && <p className='text-background'>{description}</p>}
        </div>
    );
}
