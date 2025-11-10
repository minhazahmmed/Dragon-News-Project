import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/user.png'

const Navbar = () => {
    return (
        <div className='max-w-[1200px] mx-auto py-5 flex items-center justify-between '>
           <section className='section-left'></section>
           <section className='section-middle flex gap-5 text-accent'>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/career'>Career</NavLink>
           </section>
           <section className='section-right flex items-center gap-3'>
                <img src={user} alt="" />
                <button className='btn btn-primary px-10 font-semibold'>Login</button>
            </section> 
        </div>
    );
};

export default Navbar;