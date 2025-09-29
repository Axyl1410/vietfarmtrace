'use client';

import { Sidebar } from '@/components/dashboard/sidebar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <main className="flex-1 overflow-auto">
                <div className="container mx-auto p-4 md:p-6 space-y-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
