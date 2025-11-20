import type { Metadata } from 'next';
import { ClientLayoutWrapper } from './ClientLayoutWrapper';

export const metadata: Metadata = {
    title: 'Pedal Rank',
    description:
        'A cycling leaderboard app that uses Strava integration to rank cyclists in their county based on weekly mileage.',
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <ClientLayoutWrapper>{children}</ClientLayoutWrapper>;
}
