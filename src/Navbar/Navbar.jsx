import React from 'react';
import { BiHomeCircle } from 'react-icons/bi'
import { ImConnection } from 'react-icons/im'
import { FiMail } from 'react-icons/fi'
import { RiSuitcaseLine } from 'react-icons/ri'
import { RiNotificationBadgeLine } from 'react-icons/ri'
import { NavLink } from 'react-router';
const Navbar = () => {
    return (
        <div className='flex font-bold gap-x-7 items-center'>
            <NavLink to='/' className='cursor-pointer'>
               < BiHomeCircle size={30}/>
            </NavLink>

            <NavLink to='network'  className='cursor-pointer'>
               <ImConnection size={30}/>
            </NavLink>

            <NavLink to='job' className='cursor-pointer'>
            <RiSuitcaseLine size={30}/>
            </NavLink>

            <NavLink to='inbox' className='cursor-pointer'>
               <FiMail size={30}/>
            </NavLink>

            <NavLink to='notification' className='cursor-pointer '>
               <RiNotificationBadgeLine size={30} />
            </NavLink>

        </div>
    );
};

export default Navbar;