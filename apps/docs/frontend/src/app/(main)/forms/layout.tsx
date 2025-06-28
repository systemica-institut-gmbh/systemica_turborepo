'use client';

import React from 'react';
import LayoutContent from '@components/layoutContent';

interface FormsLayoutProps {
    children: React.ReactNode;
}

const FormsLayout: React.FC<FormsLayoutProps> = ({ children }) => {
    return (
        <LayoutContent>
            {children}
        </LayoutContent>
    );
};

export default FormsLayout;
