import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchCategories,
  addCategory as addCategoryService,
  updateCategory as updateCategoryService,
  deleteCategory as deleteCategoryService,
  fetchCategoryById,
} from "../services/category-service";

const CategoryContext = createContext();

export const useCategoryContext = () => useContext(CategoryContext);

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formVisible, setFormVisible] = useState(false);
  const [mode, setMode] = useState(null);
  const [error, setError] = useState(null); 

  const getAllCategories = async () => {
    try {
      const data = await fetchCategories();
      if (Array.isArray(data)) {
        setCategories(data);
        setError(null); 
      } else {
        throw new Error("Unexpected data structure");
      }
    } catch (error) {
      setError("Failed to load categories. Please try again later.");
      console.error("Error fetching categories:", error);
    }
  };

  const addCategory = async ({ name }) => {
    try {
      const newCategory = await addCategoryService(name);
      setCategories((prev) => [...prev, newCategory]);
      setError(null); 
    } catch (error) {
      setError("Error adding category. Please try again.");
      console.error("Error adding category:", error);
    }
  };

  const updateCategory = async (id, { name }) => {
    try {
      const updatedCategory = await updateCategoryService(id, name);
      setCategories((prev) =>
        prev.map((category) => (category.id === id ? updatedCategory : category))
      );
      setEditingCategory(null);
      setError(null);
    } catch (error) {
      setError("Error updating category. Please try again.");
      console.error("Error updating category:", error);
    }
  };

  const deleteCategory = async (id) => {
    try {
      await deleteCategoryService(id);
      setCategories((prev) => prev.filter((category) => category.id !== id));
      setError(null);
    } catch (error) {
      const message = error.message || "Error deleting category. Please try again.";
      setError(message); // Optional if you're showing via alert
      throw new Error(message); // ⬅️ Forward it to the component (e.g. for SweetAlert)
    }
  };
  

  const getCategoryById = async (id) => {
    try {
      const category = await fetchCategoryById(id);
      return category;
    } catch (error) {
      setError("Error fetching category details.");
      console.error("Error fetching category by ID:", error);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []); 

  return (
    <CategoryContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        getCategoryById,
        editingCategory,
        setEditingCategory,
        formVisible,
        setFormVisible,
        mode,
        setMode,
        error, 
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};
