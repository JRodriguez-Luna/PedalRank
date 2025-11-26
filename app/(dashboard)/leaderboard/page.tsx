export default function LeaderboardPage() {
    return (
        <div className='flex flex-col text-center gap-5'>
            <h2 className='text-2xl'>Leaderboard of the Week</h2>
            {/* Leaderboard - top 3 */}
            <div className='flex justify-between px-5 mb-5'>
                {/* 2nd place */}
                <div className='flex flex-col mt-10'>
                    {/* picture */}
                    <div
                        className='
                        h-20
                        w-20
                        sm:h-40 sm:w-40 rounded-full bg-gray-600'
                    ></div>
                    {/* name */}
                    <p>Leo</p>
                    {/* miles */}
                    <p>112 miles</p>
                </div>

                {/* 1st place */}
                <div className='flex flex-col'>
                    {/* picture */}
                    <div
                        className='
                        h-20
                        w-20
                        sm:h-40 sm:w-40 rounded-full bg-gray-600'
                    ></div>
                    {/* name */}
                    <p>Jesus</p>
                    {/* miles */}
                    <p>120 miles</p>
                </div>

                {/* 3rd place */}
                <div className='flex flex-col mt-15'>
                    {/* picture */}
                    <div
                        className='
                        h-20
                        w-20
                        sm:h-40 sm:w-40 rounded-full bg-gray-600'
                    ></div>
                    {/* name */}
                    <p>Eder</p>
                    {/* miles */}
                    <p>29 miles</p>
                </div>
            </div>

            {/* Remaining top 10 - 4 to 10 */}
            <div className='bg-gray-200 rounded-2xl p-2'>
                <div className='flex flex-col bg-white rounded-2xl divide-y divide-slate-200'>
                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>4</p>
                        <p>Maria</p>
                        <p>25</p>
                        <p>2 hrs ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>5</p>
                        <p>Carlos</p>
                        <p>22</p>
                        <p>3 hrs ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>6</p>
                        <p>Sofia</p>
                        <p>20</p>
                        <p>5 hrs ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>7</p>
                        <p>Diego</p>
                        <p>18</p>
                        <p>6 hrs ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>8</p>
                        <p>Ana</p>
                        <p>15</p>
                        <p>8 hrs ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>9</p>
                        <p>Miguel</p>
                        <p>12</p>
                        <p>10 hrs ago</p>
                    </div>

                    <div className='grid grid-cols-4 gap-4 p-4'>
                        <p>10</p>
                        <p>Luna</p>
                        <p>10</p>
                        <p>1 day ago</p>
                    </div>

                    {/* View Leaderboard */}
                    <div className='bg-gray-100 p-4 text-center'>
                        <button className='text-sm hover:underline font-medium cursor-pointer'>
                            Load more
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
