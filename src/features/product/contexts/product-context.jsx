import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchProducts,fetchCategories,
  addProduct as addProductService,
  updateProduct as updateProductService,
  deleteProduct as deleteProductService,
  fetchProductById,
} from "../services/product-service";

const ProductContext = createContext();

export const useProductContext = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formVisible, setFormVisible] = useState(false);
  const [mode, setMode] = useState(null);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  const getCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const getAllProducts = async () => {
    try {
      const data = await fetchProducts();
      if (Array.isArray(data)) {
        setProducts(data);
        setError(null);
      } else {
        throw new Error("Unexpected product data");
      }
    } catch (error) {
      setError("Failed to load products.");
      console.error("Fetch products error:", error);
    }
  };

  const addProduct = async (productData) => {
    try {
      const newProduct = await addProductService(productData);
      setProducts((prev) => [...prev, newProduct]);
      setError(null);
    } catch (error) {
      setError("Failed to add product.");
      console.error("Add product error:", error);
    }
  };

  const updateProduct = async (id, updatedData) => {
    try {
      const updatedProduct = await updateProductService(id, updatedData);
      setProducts((prev) =>
        prev.map((prod) => (prod.id === id ? updatedProduct : prod))
      );
      setEditingProduct(null);
      setError(null);
    } catch (error) {
      setError("Failed to update product.");
      console.error("Update product error:", error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await deleteProductService(id);
      setProducts((prev) => prev.filter((prod) => prod.id !== id));
      setError(null);
    } catch (error) {
      setError("Failed to delete product.");
      console.error("Delete product error:", error);
    }
  };

  const getProductById = async (id) => {
    try {
      return await fetchProductById(id);
    } catch (error) {
      console.error("Fetch product by ID error:", error);
    }
  };

  useEffect(() => {
    getAllProducts();
    getCategories();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
        editingProduct,
        setEditingProduct,
        formVisible,
        setFormVisible,
        mode,
        setMode,
        error,
        categories,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
