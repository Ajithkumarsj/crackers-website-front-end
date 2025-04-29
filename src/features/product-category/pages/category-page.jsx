import CategoryForm from "../components/category-form";
import CategoryList from "../components/category-table";
import useCategories from "../hooks/use-category";
import { CirclePlus } from 'lucide-react';
export default function CategoryPage() {
  const { formVisible, setFormVisible, setMode } = useCategories();

  const handleAddClick = () => {
    setFormVisible(true);
    setMode("add");
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-6 px-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Product Categories</h1>
        <button
          onClick={handleAddClick}
         className="bg-sidebarBg text-white px-5 py-2 rounded-lg hover:text-sidebarIcon group transition-all duration-200 ease-in-out shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sidebarIcon flex items-center gap-2"

        >
          <CirclePlus className="text-white group-hover:text-sidebarIcon transition-colors duration-200" />
          <span className="font-semibold text-lg">Add Category</span>
        </button>
      </div>

      {formVisible && <CategoryForm />}
      <CategoryList />
    </div>
  );
}
