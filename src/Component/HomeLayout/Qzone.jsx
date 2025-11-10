import React from 'react';
import swimming from '../../assets/swimming.png';
import classes from '../../assets/class.png';
import playground from '../../assets/playground.png';

const Qzone = () => {
    return (
        <div className='bg-base-200  p-4'>
            <h2 className='font-bold text-primary text-[18px]'>Q-Zone</h2>
            <img src={swimming} alt="" />
            <img src={classes} alt="" />
            <img src={playground} alt="" />


        </div>
    );
};

export default Qzone;