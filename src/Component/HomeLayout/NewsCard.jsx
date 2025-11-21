import React from "react";
import {
  FaEye,
  FaStar,
  FaRegStar,
  FaBookmark,
  FaShareAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ newsData }) => {
  return (
    <div className="space-y-6">
      {newsData.map((news) => {
        // ------------------ Destructuring from each News ------------------
        const {
          id,
          title,
          details,
          thumbnail_url,
          total_view,
          rating,
          author,
        } = news;

        const { name, img, published_date } = author;

        return (
          <div
            key={id}
            className="card bg-base-100 shadow-md border border-gray-200 overflow-hidden"
          >
            {/* ---------- Header ---------- */}
            <div className="flex items-center justify-between px-4 py-3 bg-base-200">
              <div className="flex items-center gap-3">
                <img src={img} alt={name} className="w-10 h-10 rounded-full" />
                <div>
                  <h3 className="font-semibold text-sm">{name}</h3>
                  <p className="text-xs text-gray-500">
                    {new Date(published_date).toDateString()}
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
                src={thumbnail_url}
                alt={title}
                className="w-full h-64 object-cover"
              />
            </figure>

            {/* ---------- Content ---------- */}
            <div className="p-5 space-y-3">
              <h2 className="text-xl font-bold leading-snug">{title}</h2>

              <p className="text-gray-600 text-sm leading-relaxed">
                {details.slice(0, 200)}...
              </p>

              <Link
                to={`/news-details/${id}`}
                className="text-primary font-semibold hover:underline"
              >
                Read More
              </Link>
            </div>

            {/* ---------- Footer ---------- */}
            <div className="flex justify-between items-center px-5 py-3 border-t text-sm text-gray-500">
              {/* Rating Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) =>
                  index < rating.number ? (
                    <FaStar key={index} className="text-yellow-400" />
                  ) : (
                    <FaRegStar key={index} className="text-gray-300" />
                  )
                )}
                <span className="ml-1 font-medium text-gray-700">
                  {rating.number}
                </span>
              </div>

              {/* Views */}
              <div className="flex items-center gap-2">
                <FaEye />
                <span>{total_view}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NewsCard;
