import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    return (
        <div className='space-y-3'>
           <img src={news.image_url} className='w-full h-[350px] object-cover' alt="" />

           <h1 className='text-xl font-semibold'>{news.title}</h1>
a
           <p className='text-gray-500'>{news.details}</p>

           <Link className='btn btn-secondary' to={`/category/${news.category_id}`}>
            All news in this category
           </Link>
        </div>
    );
};

export default NewsDetailsCard;