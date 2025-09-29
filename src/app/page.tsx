'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';
import { getUserFromStorage } from '@/lib/auth';

export default function Home() {
    useEffect(() => {
        const user = getUserFromStorage();
        if (user) {
            redirect('/dashboard');
        } else {
            redirect('/auth/login');
        }
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
    );
}
