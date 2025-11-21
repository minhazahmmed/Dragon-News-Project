import React, { useEffect, useState } from 'react';
import Header from '../../Header';
import RightAside from '../RightAside';
import NewsDetailsCard from '../NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';


const NewsDetails = () => {
    const data = useLoaderData();
    const {id} = useParams();
    const[news, setNews] = useState({});
    // console.log(data, id, news)

    useEffect(()=> {
        const newsDetails = data.find(singleNews => singleNews.id == id);
        setNews(newsDetails);

    }, [data,id]);
    
    return (
        <div className='max-w-[1200px] mx-auto'> 
            <header className='py-5'>
                <Header/>
            </header>

            <main className='grid grid-cols-12 gap-10 py-2'>
                <section className='col-span-9'>
                    <h2 className='font-semibold mb-3 text-xl'>News Details</h2>
                    <NewsDetailsCard news={news}/>
                </section>

                <aside className='col-span-3'>
                    <RightAside/>
                </aside>
            </main>
        </div>
    );
};

export default NewsDetails;