'use client';

import Link from 'next/link';

type SideMenuProps = {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
};

export function SideMenu({ isOpen, setIsOpen }: SideMenuProps) {
    const links = [
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/leaderboard', label: 'Leaderboard' },
        { href: '/profile', label: 'My Profile' },
    ];

    return (
        // Wrapper div (optional — used if you want positioning context)
        <div className='fixed'>
            {/* Sidebar container */}
            <div
                className={`
                    fixed h-dvh sm:w-[400px] w-full bg-white shadow-lg p-5 text-xl
                    flex flex-col gap-3 items-center justify-start

                    /* Enable smooth animation */
                    transform transition-transform duration-300 ease-in-out

                    /* Slide in if open, slide out if closed */
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                {/* Navigation links */}
                {links.map((l, index) => (
                    <Link key={index} onClick={() => setIsOpen(false)} href={l.href} className='cursor-pointer'>
                        {l.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}
