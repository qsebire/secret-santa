import { ensureAuth } from '../../../../hooks/ensureAuth';
import { ensureOnboarded } from '../../../../hooks/ensureOnboarded';

export default async function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    await ensureAuth();
    await ensureOnboarded();

    return <>{children}</>;
}
