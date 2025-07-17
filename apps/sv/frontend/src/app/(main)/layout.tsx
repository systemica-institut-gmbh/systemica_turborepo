'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@context/auth.context';
import { useLoading } from '@context/loading.context';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const router = useRouter();
    const { state } = useAuth();
    const { setLoading } = useLoading();

    useEffect(() => {
        const checkAuth = async () => {
            setLoading(true);
            const isLoggedIn = localStorage.getItem('sv-loggedin') === 'true';
            const isAdmin = localStorage.getItem('sv-is-admin') === '1';

            if (!isLoggedIn || isAdmin) {
                await router.push('/');
            }
            setLoading(false);
        };

        checkAuth();
    }, [router, setLoading]);

    // If user is logged in, render the protected content
    if (state.isLoggedin) {
        return <>{children}</>;
    }

    // Return null while checking authentication
    return null;
};

export default MainLayout; 