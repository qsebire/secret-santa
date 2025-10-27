import { cn } from '../../utils/cn';
import Link from 'next/link';

export default function BorderCardLink({
    label,
    href,
    className,
}: {
    label: string;
    href: string;
    className?: string;
}) {
    return (
        <Link
            href={href}
            className='outline-16 outline-orange-200 z-50 h-8/12 aspect-[5/7] rounded-2xl overflow-hidden mx-auto shadow-[0_0_20px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(0,0,0,0.3)] cursor-pointer group relative'
        >
            <p className='text-3xl leading-tight font-extrabold text-center bg-orange-200 text-background absolute bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] min-h-0 group-hover:min-h-[calc(100%-32px)] px-2 py-4 rounded-lg flex items-center justify-center transition-all duration-800'>
                {label}
            </p>
        </Link>
    );
}
