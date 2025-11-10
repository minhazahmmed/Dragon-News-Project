import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='max-w-[1200px] mx-auto flex gap-5 bg-base-200 p-3'>
            <p className='py-2 px-4 text-white bg-secondary font-medium'>Latest</p>

            <Marquee speed={60} pauseOnHover>
                <p className='font-semibold'>
                NASA prepares for next Moon mission under Artemis program | AI researchers develop a new brain-inspired learning model | OpenAI releases improved GPT model for advanced education tools | SpaceX successfully launches 25th batch of Starlink satellites | Global coding literacy among students rises by 40% in 2025 | Scientists discover new eco-friendly method for producing hydrogen | React 19 introduces faster rendering and smarter hooks | Bangladesh achieves record growth in digital education platforms | Python 3.13 released with major performance upgrades | Smart weather sensors improve accuracy of climate data collection

            </p>
            </Marquee>
        </div>
    );
};

export default LatestNews;