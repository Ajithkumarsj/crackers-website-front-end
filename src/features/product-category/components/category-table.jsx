import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { Trash2, Pencil } from "lucide-react";
import Swal from "sweetalert2";
import useCategories from "../hooks/use-category";

export default function CategoryList() {
  const {
    categories,
    deleteCategory,
    setEditingCategory,
    setFormVisible,
    setMode,
  } = useCategories();

  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    if (Array.isArray(categories)) {
      setLoading(false);
    }
  }, [categories]);

  const handleEdit = (category) => {
    setEditingCategory(category);
    setMode("edit");
    setFormVisible(true);
  };

  const handleDelete = (category) => {
    Swal.fire({
      title: "Are you sure?",
      html: `<strong>${category.name}</strong> will be permanently deleted.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCategory(category.id);
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            html: `<strong>${category.name}</strong> has been deleted.`,
            confirmButtonText: "OK",
          });
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Cannot Delete",
            text:
              error?.message ||
              "This category is linked to products, so you can't delete it.",
          });
        }
      }
    });
  };

  const columns = [
    {
      name: "Category Name",
      selector: (row) => row.name,
      sortable: true,
      sortFunction: (a, b) => {
        const numA = a.name.match(/^(\d+)/);
        const numB = b.name.match(/^(\d+)/);

        if (numA && numB) {
          return parseFloat(numA[0]) - parseFloat(numB[0]);
        }

        if (numA) return -1;
        if (numB) return 1;

        return a.name.localeCompare(b.name);
      },
    },
    {
      name: <div className="w-full text-right font-bold">Actions</div>,
      cell: (row) => (
        <div className="flex justify-end items-center space-x-3 w-full">
          <button
            onClick={() => handleEdit(row)}
            className="text-blue-600 hover:text-blue-800 transition"
            title="Edit"
          >
            <Pencil size={22} />
          </button>
          <button
            onClick={() => handleDelete(row)}
            className="text-red-600 hover:text-red-800 transition"
            title="Delete"
          >
            <Trash2 size={22} />
          </button>
        </div>
      ),
      ignoreRowClick: true,
    },
  ];

  const filteredCategories = categories.filter((item) =>
    item.name?.toLowerCase().includes(filterText.toLowerCase())
  );

  if (loading)
    return <p className="text-gray-500">Loading categories...</p>;

  if (!categories.length)
    return <p className="text-gray-500">No categories found.</p>;

  return (
    <div className="mt-8 bg-white p-4 rounded-md shadow-lg max-w-full overflow-x-auto">
      <DataTable
        columns={columns}
        data={filteredCategories}
        pagination
        paginationPerPage={5}
        paginationRowsPerPageOptions={[5, 10, 15, 20]}
        highlightOnHover
        striped
        responsive
        noDataComponent="No matching categories found."
        subHeader
        subHeaderComponent={
          <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="w-full flex justify-end">
              <input
                type="text"
                placeholder="Search by name..."
                className="w-full sm:w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>
          </div>
        }
        customStyles={{
          rows: {
            style: {
              minHeight: "60px",
            },
          },
          headCells: {
            style: {
              backgroundColor: "#374151",
              color: "white",
              fontWeight: "700",
              fontSize: "15px",
              paddingLeft: "20px",
              paddingRight: "20px",
            },
          },
          cells: {
            style: {
              paddingLeft: "16px",
              paddingRight: "16px",
            },
          },
        }}
      />
    </div>
  );
}
