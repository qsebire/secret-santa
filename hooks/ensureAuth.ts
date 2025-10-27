import { stackServerApp } from '@/stack/server';
import { redirect } from 'next/navigation';

export async function ensureAuth() {
    const user = await stackServerApp.getUser();
    if (!user) {
        redirect('/connexion');
    }
}
