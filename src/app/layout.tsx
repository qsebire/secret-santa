import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
    variable: '--font-montserrat',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Secret Santa',
    description:
        'Réalisé votre tirage pour votre Secret Santa entre amis ou en entreprise.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en'>
            <body className={`${montserrat.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
