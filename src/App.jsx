import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);

  const ACCESS_KEY = "OJUt9JKKVfgDaajWTHGJIEW8pAFFueg1NxkNnb8JPdE";

  const searchImages = async () => {
    const url = `https://api.unsplash.com/search/photos?page=1&query=${encodeURIComponent(
      query
    )}&client_id=${ACCESS_KEY}&per_page=30`;

    const response = await fetch(url);
    const data = await response.json();
    setImages(data.results);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Image Search App</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search for images..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border border-gray-400 px-4 py-2 rounded-l-lg w-80"
        />
        <button
          onClick={searchImages}
          className="bg-blue-500 text-white px-6 py-2 rounded-r-lg"
        >
          Search
        </button>
      </div>

      {/* ✅ Responsive Grid of images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img) => (
          <div key={img.id} className="overflow-hidden rounded-lg shadow-md">
            <img
              src={img.urls.regular} // ✅ badi image
              alt={img.alt_description}
              className="w-full h-64 object-cover hover:scale-105 transition-transform"
            />
            {/* ❌ User ka name hata diya */}
            <p className="p-2 text-center text-gray-700 text-sm">
              {img.alt_description || "No description"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
