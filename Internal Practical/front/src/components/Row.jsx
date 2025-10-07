import React, { useEffect, useState } from "react";
import { fetchMovies, fetchDetails } from "../tmdb";

export default function Row({ title, searchTerm }) {
  const [items, setItems] = useState([]);
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetchMovies(searchTerm).then(res => setItems(res.data.Search || []));
  }, [searchTerm]);

  const handleClick = async (imdbID) => {
    const res = await fetchDetails(imdbID);
    setDetails(res.data);
  };

  return (
    <div className="my-8">
      <h2 className="text-2xl font-semibold text-white mb-4 px-8 border-4">{title}</h2>
      <div className="flex overflow-x-auto space-x-4 px-8 scrollbar-thin scrollbar-thumb-red-600 scrollbar-track-black transition-all duration-300 border-3">
        {items.map(item => (
          <img
            key={item.imdbID}
            src={item.Poster !== "N/A" ? item.Poster : "Not Found"}
            alt={item.Title}
            onClick={() => handleClick(item.imdbID)}
            className="h-48 w-32 object-cover rounded-lg shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-200 border-2 border-transparent hover:border-red-600 "
            />
            
        ))}
        
      </div>
      {details && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-black rounded-lg p-6 relative max-w-lg w-full text-white">
            <h3 className="text-2xl font-bold mb-2">{details.Title}</h3>
            <p className="mb-2">{details.Year} | {details.Type}</p>
            <p className="mb-4">{details.Plot}</p>
            <p className="mb-4">{details.imdbRating}</p>
            <img src={details.Poster !== "N/A" ? details.Poster : "Not Found"} alt={details.Title} className="w-32 h-48 object-cover rounded mb-4" />
            <button
              onClick={() => setDetails(null)}
              className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );

}