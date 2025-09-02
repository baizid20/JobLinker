import React from 'react';
import Navbar from './Navbar';
import { AiFillSetting } from 'react-icons/ai'
const Header = () => {
    return (
        <div className='flex justify-evenly items-center'>
            <div className='flex gap-x-7 '>
             <h1 className='text-4xl font-extrabold text-[#541212]'>JobLinker</h1>
            <input className='text-xl font-bold border-2 mt-[10px] rounded-full border-[#9CAFAA] pl-5 h-8' type="search" placeholder='search' />
           </div>
           <Navbar></Navbar>
           <div className='flex items-center gap-x-10'>
           <AiFillSetting className='cursor-pointer ' size={30}/>
            <div>
               <img className='w-10' src="https://media.licdn.com/dms/image/v2/D5603AQEhj0-9nkZ7Cw/profile-displayphoto-scale_100_100/B56ZfH52cTG0Ac-/0/1751405523080?e=1759363200&v=beta&t=BOBlT0h65BQ_tqOG2MppcLsCVkAnYNDuMM6Qip58JlM" alt="" />
            </div>
           </div>
           
        </div>
    );
};

export default Header;