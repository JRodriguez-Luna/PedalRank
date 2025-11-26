import { RefreshCw } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className='flex flex-col gap-5 p-4'>
            {/* Week Label */}
            <div className='flex flex-col gap-4 p-4 rounded-lg border border-slate-200 shadow-md bg-white'>
                <h2 className='text-lg font-semibold'>
                    Week of November 16 - 22, 2025
                </h2>
                <div className='flex justify-between items-center text-xs text-gray-600'>
                    <div className='flex flex-row gap-3'>
                        <p>
                            <strong className='text-gray-900'>
                                22 Cyclists
                            </strong>{' '}
                            in Orange County
                        </p>
                        <p>Last Updated: 2 mins ago</p>
                    </div>
                    <button className='flex items-center gap-1 border border-slate-300 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors cursor-pointer'>
                        <RefreshCw size={12} />
                        <span>Refresh</span>
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6'>
                    <p className='text-xs text-gray-500 uppercase tracking-wide mb-2'>
                        Your Rank
                    </p>
                    <p className='text-3xl font-bold text-gray-900'>#5</p>
                    <p className='text-xs text-gray-500 mt-1'>out of 22</p>
                </div>

                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6'>
                    <p className='text-xs text-gray-500 uppercase tracking-wide mb-2'>
                        Miles This Week
                    </p>
                    <p className='text-3xl font-bold text-gray-900'>47.3</p>
                    <p className='text-xs text-gray-500 mt-1'>miles</p>
                </div>

                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6'>
                    <p className='text-xs text-gray-500 uppercase tracking-wide mb-2'>
                        Gap to #4
                    </p>
                    <p className='text-3xl font-bold text-gray-900'>8.2</p>
                    <p className='text-xs text-gray-500 mt-1'>miles behind</p>
                </div>

                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6'>
                    <p className='text-xs text-gray-500 uppercase tracking-wide mb-2'>
                        Last Ride
                    </p>
                    <p className='text-3xl font-bold text-gray-900'>12.4</p>
                    <p className='text-xs text-gray-500 mt-1'>miles, 2h ago</p>
                </div>
            </div>

            {/* Leaderboard */}
            <div className='bg-white rounded-lg border border-slate-200 shadow-md overflow-hidden'>
                {/* Header */}
                <div className='bg-gray-100 p-4'>
                    <div className='grid grid-cols-4 gap-4 text-xs font-semibold text-gray-700'>
                        <p>RANK</p>
                        <p>RIDER NAME</p>
                        <p>MILES</p>
                        <p>LAST RIDE</p>
                    </div>
                </div>

                {/* Rows */}
                <div className='divide-y divide-gray-200'>
                    {/* use map to distripute the data, top 10 only */}
                    <div className='grid grid-cols-4 gap-4 p-4 text-sm hover:bg-gray-50'>
                        <p className='font-semibold'>1</p>
                        <p>Waddle</p>
                        <p>112.3</p>
                        <p className='text-gray-600'>30 mins ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4 text-sm hover:bg-gray-50'>
                        <p className='font-semibold'>2</p>
                        <p>munch</p>
                        <p>50.2</p>
                        <p className='text-gray-600'>10 hrs ago</p>
                    </div>
                </div>

                {/* Footer */}
                <div className='bg-gray-100 p-4 text-center'>
                    <button className='text-sm hover:underline font-medium cursor-pointer'>
                        View Full Leaderboard →
                    </button>
                </div>
            </div>

            {/* Quick Actions */}
            <div className='grid grid-cols-3 gap-4'>
                <div className='flex flex-col justify-center items-center bg-white border border-slate-200 rounded-lg shadow-md p-6 gap-2'>
                    <h4 className='text-sm font-semibold text-gray-900'>
                        My Ride History
                    </h4>
                    <p className='text-xs text-gray-600 text-center'>
                        View all your rides this week
                    </p>
                    <button className='mt-2 px-4 py-2 border border-slate-200 text-xs rounded  cursor-pointer'>
                        View
                    </button>
                </div>

                <div className='flex flex-col justify-center items-center bg-white border border-slate-200 rounded-lg shadow-md p-6 gap-2'>
                    <h4 className='text-sm font-semibold text-gray-900'>
                        Weekly Stats
                    </h4>
                    <p className='text-xs text-gray-600 text-center'>
                        Compare your performance
                    </p>
                    <button className='mt-2 px-4 py-2 border border-slate-200 text-xs rounded cursor-pointer'>
                        View
                    </button>
                </div>

                <div className='flex flex-col justify-center items-center bg-white border border-slate-200 rounded-lg shadow-md p-6 gap-2'>
                    <h4 className='text-sm font-semibold text-gray-900'>
                        Log New Ride
                    </h4>
                    <p className='text-xs text-gray-600 text-center'>
                        Add your latest cycling activity
                    </p>
                    <button className='mt-2 px-4 py-2 border border-slate-200 text-xs rounded cursor-pointer'>
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}
