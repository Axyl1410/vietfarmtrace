'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUserFromStorage } from '@/lib/auth';

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        const user = getUserFromStorage();
        if (user) {
            router.replace('/dashboard');
        } else {
            router.replace('/auth/login');
        }
    }, [router]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
    );
}
