import React from 'react';
import SocialLogin from './SocialLogin';
import FindUsOn from './FindUsOn';
import Qzone from './Qzone';

const RightAside = () => {
    return (
        <div className='space-y-5'>
            <SocialLogin/>
            <FindUsOn/>
            <Qzone/>
        </div>
    );
};

export default RightAside;