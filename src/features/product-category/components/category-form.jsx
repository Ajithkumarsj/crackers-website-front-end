import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import useCategories from "../hooks/use-category";

export default function CategoryForm() {
  const {
    addCategory,
    updateCategory,
    editingCategory,
    mode,
    setMode,
    formVisible,
    setFormVisible,
  } = useCategories();

  const [name, setName] = useState("");
  const [inputErrors, setInputErrors] = useState({ name: "" });

  useEffect(() => {
    if (mode === "edit" && editingCategory) {
      setName(editingCategory.name);
      setInputErrors({ name: "" });
    } else {
      setName("");
      setInputErrors({ name: "" });
    }
  }, [mode, editingCategory]);

  const closeModal = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Your changes will not be saved.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, close it",
      cancelButtonText: "Keep editing",
    }).then((result) => {
      if (result.isConfirmed) {
        setFormVisible(false);
        setMode(null);
        setName("");
        setInputErrors({ name: "" });
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setInputErrors({ name: "Category name must not be empty." });
      return;
    }

    if (mode === "edit") {
      updateCategory(editingCategory.id, { name });
      Swal.fire({
        icon: "success",
        title: "Category updated!",
        html: `<strong>${name}</strong> has been updated successfully.`,
        timer: 2000,
        confirmButtonText: "OK",
      });
    } else {
      addCategory({ name });
      Swal.fire({
        icon: "success",
        title: "Category added!",
        html: `<strong>${name}</strong> has been added successfully.`,
        timer: 2000,
        confirmButtonText: "OK",
      });
    }

    setFormVisible(false);
    setMode(null);
    setName("");
    setInputErrors({ name: "" });
  };

  if (!formVisible) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={closeModal}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl"
        >
          &times;
        </button>

        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="text-xl font-bold text-gray-800 border-b pb-2">
            {mode === "edit" ? "Edit Category" : "Add Category"}
          </h2>

          <div>
            <label className="block mb-1 font-medium">Category Name</label>
            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setInputErrors((prev) => ({ ...prev, name: "" }));
              }}
              onBlur={() => {
                if (!name.trim()) {
                  setInputErrors((prev) => ({
                    ...prev,
                    name: "Category name must not be empty.",
                  }));
                }
              }}
              className={`w-full p-3 border rounded-md ${
                inputErrors.name ? "border-red-500" : "border-gray-300"
              }`}
              
            />
            
            {inputErrors.name && (
              <p className="text-red-600 text-sm mt-1">{inputErrors.name}</p>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 border border-gray-300 text-gray-600 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-sidebarBg text-white rounded-md hover:bg-gray-900 transition"
            >
              {mode === "edit" ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
