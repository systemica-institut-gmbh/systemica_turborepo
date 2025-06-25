import React from 'react';

export default function InfoCard({ date, title, subtitle, description, location, author, cta }:{
  date?: string;
  title: string;
  subtitle?: string;
  description?: string;
  location?: string;
  author?: string;
  cta?: string;
}) {
  return (
    <div className="mb-10">
      {date && (
        <div className="bg-gray-200 px-4 py-1 inline-block text-sm font-semibold rounded-full mb-2">
          🗓 {date}
        </div>
      )}
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-normal md:leading-loose">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-700 mt-2 text-sm md:text-base">{subtitle}</p>
      )}
      {description && (
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          {description}
        </p>
      )}
      {(location || author) && (
        <div className="flex items-center space-x-6 mt-3 text-sm text-gray-600">
          {location && (
            <div className="flex items-center gap-1">📍 {location}</div>
          )}
          {author && (
            <div className="flex items-center gap-1">👤 {author}</div>
          )}
        </div>
      )}
      {cta && (
        <button className="mt-3 text-black font-bold text-sm flex items-center hover:underline">
          {cta} <span className="ml-1">→</span>
        </button>
      )}
    </div>
  );
}
