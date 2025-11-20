'use client';

import { Menu, ArrowLeftToLine } from 'lucide-react';

type NavBarProps = {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
};

export function NavBar({ isOpen, setIsOpen }: NavBarProps) {
    return (
        <div className='flex h-20 justify-center items-center text-2xl p-5 shadow-sm bg-white'>
            {!isOpen ? (
                <Menu
                    className='cursor-pointer'
                    onClick={() => setIsOpen(true)}
                />
            ) : (
                <ArrowLeftToLine
                    className='cursor-pointer'
                    onClick={() => setIsOpen(false)}
                />
            )}
            <h1 className='flex flex-1 items-center justify-center'>
                PedalRank
            </h1>
        </div>
    );
}
