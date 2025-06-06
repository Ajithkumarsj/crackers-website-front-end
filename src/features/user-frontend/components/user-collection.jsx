import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCategories } from "../../product-category/services/category-service";

function Collection() {
  const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
  
    useEffect(() => {
      const loadCategories = async () => {
        try {
          const data = await fetchCategories();
          setCategories(data);
        } catch (err) {
          console.error("Failed to fetch categories", err);
          setError("Failed to load categories.");
        }
      };
  
      loadCategories();
    }, []);
  
    const handleCategoryClick = (name) => {
      navigate(`/product?category=${encodeURIComponent(name)}`);
    };
  
    return (
      <div className="my-10 px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          ---- Our Collections ----
        </h2>
  
        {error && (
          <div className="text-center text-red-600 font-semibold mb-4">
            {error}
          </div>
        )}
  
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
          {categories.length > 0 ? (
            categories.map((collection) => (
              <div
                key={collection.id}
                className="bg-white p-6 rounded-sm shadow-md w-64 transform hover:scale-105 transition-transform duration-300 cursor-pointer border"
                onClick={() => handleCategoryClick(collection.name)}
              >
                <h3 className="text-xl font-bold text-center text-black">
                  {collection.name}
                </h3>
              </div>
            ))
          ) : (
            !error && (
              <p className="text-gray-600 text-center col-span-full">
                No categories available.
              </p>
            )
          )}
        </div>
      </div>
    );
  }

export default Collection;
