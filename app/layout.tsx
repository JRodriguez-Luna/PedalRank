import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Pedal Rank',
    description:
        'A cycling leaderboard app that uses Strava integration to rank cyclists in their county based on weekly mileage.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en'>
            <body className='antialiased '>
                {children}
            </body>
        </html>
    );
}
