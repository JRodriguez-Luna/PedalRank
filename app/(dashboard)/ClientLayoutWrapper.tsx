'use client';

import { useState } from 'react';
import { NavBar } from '../components/NavBar';
import { SideMenu } from '../components/SideMenu';

export function ClientLayoutWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <NavBar isOpen={isOpen} setIsOpen={setIsOpen} />
            <SideMenu setIsOpen={setIsOpen} isOpen={isOpen} />
            <main className='m-5'>{children}</main>
        </div>
    );
}
