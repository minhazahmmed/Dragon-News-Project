import React, { Suspense } from 'react';
import Categories from '../Categories';

const LeftAside = () => {
    return (
        <div>
            <Suspense fallback={<span class="loading loading-dots loading-xl"></span>}>
                <Categories/>
            </Suspense>
            
        </div>
    );
};

export default LeftAside;