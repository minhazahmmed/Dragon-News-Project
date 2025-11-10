import React from "react";
import { FaEye, FaStar, FaRegStar, FaBookmark, FaShareAlt } from "react-icons/fa";

const NewsDetails = ({ newsData }) => {
  return (
    <div className="space-y-6">
      {newsData.map((news) => (
        <div
          key={news.id}
          className="card bg-base-100 shadow-md border border-gray-200 overflow-hidden"
        >
          {/* ---------- Header (Author + Icons) ---------- */}
          <div className="flex items-center justify-between px-4 py-3 bg-base-200">
            <div className="flex items-center gap-3">
              <img
                src={news.author.img}
                alt={news.author.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-sm">{news.author.name}</h3>
                <p className="text-xs text-gray-500">
                  {new Date(news.author.published_date).toDateString()}
                </p>
              </div>
            </div>
            <div className="flex gap-3 text-gray-600 text-lg">
              <FaBookmark className="hover:text-primary cursor-pointer transition" />
              <FaShareAlt className="hover:text-primary cursor-pointer transition" />
            </div>
          </div>

          {/* ---------- Thumbnail ---------- */}
          <figure>
            <img
              src={news.thumbnail_url}
              alt={news.title}
              className="w-full h-64 object-cover"
            />
          </figure>

          {/* ---------- Content ---------- */}
          <div className="p-5 space-y-3">
            <h2 className="text-xl font-bold leading-snug">{news.title}</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {news.details.slice(0, 200)}...
            </p>
            <a href="#" className="text-primary font-semibold hover:underline">
              Read More
            </a>
          </div>

          {/* ---------- Footer ---------- */}
          <div className="flex justify-between items-center px-5 py-3 border-t text-sm text-gray-500">
            {/* Dynamic Rating Stars */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) =>
                index < news.rating.number ? (
                  <FaStar key={index} className="text-yellow-400" />
                ) : (
                  <FaRegStar key={index} className="text-gray-300" />
                )
              )}
              <span className="ml-1 font-medium text-gray-700">
                {news.rating.number}
              </span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-2">
              <FaEye />
              <span>{news.total_view}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsDetails;
