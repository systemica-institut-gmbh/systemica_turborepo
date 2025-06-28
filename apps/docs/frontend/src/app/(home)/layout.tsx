'use client';

import React from 'react';
import LayoutContent from '@components/layoutContent';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <LayoutContent>
            {children}
        </LayoutContent>
    );
};

export default MainLayout;
