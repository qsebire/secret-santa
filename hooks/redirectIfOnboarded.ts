import { stackServerApp } from '@/stack/server';
import { redirect } from 'next/navigation';

export async function redirectIfOnboarded() {
    const user = await stackServerApp.getUser();
    if (user && user.clientMetadata?.onboarded) {
        redirect('/dashboard');
    }
}
