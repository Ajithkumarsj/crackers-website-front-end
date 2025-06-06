import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import Layout from "../../../common/layouts/layouts";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { UserAuthContext } from "../../auth/contexts/user-context";
import {
  fetchProducts,
  fetchProductById,
} from "../../../features/product/services/product-service";
import { useCart } from '../../user-frontend/contexts/card-context';

function ProductComponent() {
  const [products, setProducts] = useState([]);
  const [productDetail, setProductDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { user } = useContext(UserAuthContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const { addToCart } = useCart();

  const isDetailPage = location.pathname.includes("/product/");

  
  useEffect(() => {
    if (!isDetailPage) {
      const queryParams = new URLSearchParams(location.search);
      const categoryFromUrl = queryParams.get("category");

      const loadProducts = async () => {
        try {
          const data = await fetchProducts();
          console.log("Fetched Products:", data);
          console.log("Category from URL:", categoryFromUrl);

          const filtered = categoryFromUrl
            ? data.filter(
                (p) =>
                  p.category &&
                  p.category.toLowerCase() === categoryFromUrl.toLowerCase()
              )
            : data;

          if (filtered.length === 0) {
            setError("No products found for this collection.");
          } else {
            setError("");
          }

          setProducts(filtered);
        } catch (err) {
          console.error("Error loading products:", err.message);
          setError("Something went wrong while loading products.");
        }
      };

      loadProducts();
    }
  }, [isDetailPage, location.search]);

  // ✅ Fetch single product detail by ID
  useEffect(() => {
    if (id) {
      const loadProductById = async () => {
        setLoading(true);
        setError("");
        try {
          const data = await fetchProductById(id);
          setProductDetail(data);
          setCurrentImageIndex(0);
        } catch (err) {
          console.error(err.message);
          setError("Failed to load product details.");
        } finally {
          setLoading(false);
        }
      };
      loadProductById();
    }
  }, [id]);

 const handleAddToCart = (product) => {
  if (!user) {
    Swal.fire({
      icon: "warning",
      title: "Login Required",
      text: "Please log in to add products to your cart.",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "Go to Login",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/login");
      }
    });
    return;
  }

  addToCart(product);

  Swal.fire({
    icon: "success",
    title: "Added!",
    html: `<strong>${product.productName}</strong> added to cart!`,
    timer: 1500,
    showConfirmButton: false,
  });
};

  // === 🧾 Product Detail View ===
  if (isDetailPage) {
    if (loading)
      return <div className="p-8 text-center">Loading product details...</div>;
    if (error)
      return <div className="p-8 text-center text-red-500">{error}</div>;

    if (productDetail) {
      const productImages = [
        productDetail.image1,
        productDetail.image2,
        productDetail.image3,
        productDetail.image4,
      ].filter(Boolean);

      const handlePrevImage = () => {
        setCurrentImageIndex((prev) =>
          prev === 0 ? productImages.length - 1 : prev - 1
        );
      };

      const handleNextImage = () => {
        setCurrentImageIndex((prev) =>
          prev === productImages.length - 1 ? 0 : prev + 1
        );
      };

      return (
        <Layout>
          <div className="p-6 flex justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
              <div className="relative mb-6 flex justify-center items-center">
                {productImages.length > 1 && (
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-0 z-10 text-white px-2 py-1 rounded-l hover:bg-gray-800"
                  >
                    <ArrowLeft />
                  </button>
                )}

                <img
                  src={productImages[currentImageIndex] || "/default-image.jpg"}
                  alt={`Product image ${currentImageIndex + 1}`}
                  onError={(e) => (e.target.src = "/default-image.jpg")}
                  className="w-full h-64 object-contain rounded-md"
                />

                {productImages.length > 1 && (
                  <button
                    onClick={handleNextImage}
                    className="absolute right-0 z-10 text-white px-2 py-1 rounded-r hover:bg-gray-800"
                  >
                    <ArrowRight />
                  </button>
                )}
              </div>

              <h1 className="text-2xl font-bold mb-2 text-center">
                {productDetail.productName}
              </h1>
              <p className="text-gray-700 text-center mb-2">
                {productDetail.category}
              </p>
              <p className="text-center text-lg font-semibold text-gray-700 mb-4">
                <span className="text-red-500">
                  ₹{productDetail.offerPrice}
                </span>{" "}
                <span className="line-through text-sm text-gray-500 ml-2">
                  ₹{productDetail.actualPrice}
                </span>
              </p>

              <div className="flex justify-center mt-4">
                <button
                  onClick={() => handleAddToCart(productDetail)}
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </Layout>
      );
    }
  }

  // === 🧾 Product List View ===
  return (
    <div className="my-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-8 pb-2">
        ---- Our Products ----
      </h2>

      {error && (
        <p className="text-center text-red-500 font-medium mb-4">{error}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-lg shadow-lg w-64 transform hover:scale-105 transition-transform duration-300"
          >
            <img
              src={product.image1 || "/default-image.jpg"}
              alt={product.productName}
              onError={(e) => (e.target.src = "/default-image.jpg")}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-center mb-2">
              {product.productName}
            </h3>
            <p className="text-gray-700 text-center mb-2">{product.category}</p>
            <p className="text-center text-lg font-semibold text-gray-700 mb-4">
              <span className="text-red-500">₹{product.offerPrice}</span>{" "}
              <span className="line-through text-sm text-gray-500 ml-2">
                ₹{product.actualPrice}
              </span>
            </p>

            <div className="flex justify-between">
              <button
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-blue-500 text-white text-sm py-1 px-2 rounded-sm hover:bg-blue-700 transition"
              >
                View Detail
              </button>
              <button
                onClick={() => handleAddToCart(product)}
                className="bg-green-500 text-white text-sm py-1 px-2 rounded-sm hover:bg-green-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductComponent;
