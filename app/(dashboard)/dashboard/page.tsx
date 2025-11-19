import { RefreshCw } from "lucide-react";

export default function Dashboard() {
    return (
        <div className='flex flex-col gap-5'>
            {/* Week Label */}
            <div className='flex flex-col justify-between border border-none shadow gap-5 p-2 text-xs rounded'>
                <h2 className='text-lg'>Week of November 16 - 22, 2025</h2>
                {/* Grouped data in County */}
                <div className='flex justify-between items-center text-[10px]'>
                    <div className='flex flex-row gap-2'>
                        <p>
                            <strong>22 Cyclists</strong> in Orange County
                        </p>
                        <p>Last Updated: 2 mins ago</p>
                    </div>
                    {/* Refresh button */}
                    <button className='flex items-center gap-1 border border-slate-200 px-2 py-1 rounded cursor-pointer'>
                        <RefreshCw size={10} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* 4 summary cards - User: Rank, Mikes (current Week), Gap (opponent above user), last Ride */}
            <div className='grid grid-cols-2 gap-3'>
                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-4 '>
                    <p className='text-[10px] text-gray-500 uppercase tracking-wide mb-1'>
                        Your Rank
                    </p>
                    <p className='text-2xl font-bold'>#5</p>
                    <p className='text-[10px] text-gray-500 mt-1'>out of 22</p>
                </div>

                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-4 '>
                    <p className='text-[10px] text-gray-500 uppercase tracking-wide mb-1'>
                        Miles This Week
                    </p>
                    <p className='text-2xl font-bold'>47.3</p>
                    <p className='text-[10px] text-gray-500 mt-1'>miles</p>
                </div>

                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-4 '>
                    <p className='text-[10px] text-gray-500 uppercase tracking-wide mb-1'>
                        Gap to #4
                    </p>
                    <p className='text-2xl font-bold'>8.2</p>
                    <p className='text-[10px] text-gray-500 mt-1'>
                        miles behind
                    </p>
                </div>

                <div className='flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-4 '>
                    <p className='text-[10px] text-gray-500 uppercase tracking-wide mb-1'>
                        Last Ride
                    </p>
                    <p className='text-2xl font-bold'>12.4</p>
                    <p className='text-[10px] text-gray-500 mt-1'>
                        miles, 2h ago
                    </p>
                </div>
            </div>

            {/* Leaderboard - top 10 */}
            <div className='text-xs border rounded border-slate-200'>
                {/* Column names */}
                <div className='bg-gray-100 p-2'>
                    <div className='grid grid-cols-4 gap-3'>
                        <p>RANK</p>
                        <p>RIDER NAME</p>
                        <p>MILES</p>
                        <p>LAST RIDE</p>
                    </div>
                </div>

                {/* Row data */}
                <div className='grid grid-cols-4 gap-3 p-2'>
                    {/* first row of data */}
                    <p>1</p>
                    <p>Waddle</p>
                    <p>112.3</p>
                    <p>30 mins ago</p>

                    {/* second */}
                    <p>2</p>
                    <p>munch</p>
                    <p>50.2</p>
                    <p>10 hrs ago</p>
                </div>

                <div className="flex items-center justify-center bg-gray-100 p-2">
                    <p>View Full Leaderboard -&gt;</p>
                </div>
            </div>
        </div>
    );
}