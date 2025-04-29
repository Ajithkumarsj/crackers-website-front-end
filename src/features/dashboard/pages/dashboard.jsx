import React from 'react';


const Dashboard = () => {
    return (
        <>
            <div className='bg-white shadow-md rounded-lg p-4'>
            <div>
                <h1 className='text-2xl font-bold'>Dashboard</h1>
                <p className='mt-2'>Welcome to the dashboard!</p>
            </div>
            <div className='mt-4'>
                <h2 className='text-xl font-semibold'>Statistics</h2>
                <p className='mt-2'>Here you can see your statistics.</p>
            </div>
            <div className='mt-4'>
                <h2 className='text-xl font-semibold'>Recent Activity</h2>
                <p className='mt-2'>Here you can see your recent activity.</p>
            </div>
            <div className='mt-4'>
                <h2 className='text-xl font-semibold'>Settings</h2>
                <p className='mt-2'>Here you can change your settings.</p>
            </div>
            <div className='mt-4'>
                <h2 className='text-xl font-semibold'>Support</h2>
                <p className='mt-2'>Here you can get support.</p>
            </div>
            <div className='mt-4'>
                <h2 className='text-xl font-semibold'>Logout</h2>
                <p className='mt-2'>Here you can logout.</p>
            </div>
            </div>
        </>
    );
};

export default Dashboard;
