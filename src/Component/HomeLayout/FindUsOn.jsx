import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUsOn = () => {
    return (
        <div>
            <h2 className='font-bold text-primary mt-3 text-[18px]'>Find Us On</h2>
            <div className="join join-vertical w-full py-3  ">
  <button className="btn join-item justify-start bg-base-100"> <FaFacebook/> Facebook</button>
  <button className="btn join-item justify-start bg-base-100"> <FaTwitter/>Twitter</button>
  <button className="btn join-item justify-start bg-base-100">  <FaInstagram/>Instagram</button>
</div>
        </div>
    );
};

export default FindUsOn;