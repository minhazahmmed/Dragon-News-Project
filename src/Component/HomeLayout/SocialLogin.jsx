import React from 'react';
import { BsGithub } from 'react-icons/bs';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    return (
        <div>
           <h2 className='my-3 font-bold text-primary text-[18px]'>Login With</h2>
           <div className='space-y-3'>
            <button className='btn btn-outline w-full btn-secondary'> <FcGoogle size={20}/> Login with Google</button>
            <button className='btn btn-outline w-full btn-primary'> <BsGithub size={20}/> Login with Github</button>
           </div>
        </div>
    );
};

export default SocialLogin;