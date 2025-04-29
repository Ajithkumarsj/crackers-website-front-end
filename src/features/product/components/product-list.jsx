import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { Trash2, Pencil } from "lucide-react";
import Swal from "sweetalert2";
import useProduct from "../hooks/use-product";

export default function ProductList() {
  const {
    products,
    deleteProduct,
    setEditingProduct,
    setFormVisible,
    setMode,
  } = useProduct();

  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  
  useEffect(() => {
    if (Array.isArray(products)) {
      setLoading(false);
    }
  }, [products]);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setMode("edit");
    setFormVisible(true);
  };

  const handleDelete = (product) => {
    Swal.fire({
      title: "Are you sure?",
      html: `<strong>${product.productName}</strong> will be permanently deleted.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteProduct(product.id);
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          html: `<strong>${product.productName}</strong> has been deleted.`,
          confirmButtonText: "OK",
        });
      }
    });
  };

  const columns = [

    {
      name: "Product Name",
      selector: (row) => row.productName,
      sortable: true,
      // cell: (row) => <span className="text-gray-800 font-semibold">{row.productName}</span>
    },
    {
      name: "Code",
      sortable: true,
      selector: (row) => row.code,
    },
    {
      name: "Category",
      selector: (row) => row.category,
      sortable: true,
    },
   
    {
      name: "Type",
      sortable: true,
      selector: (row) => row.type,
    },
  
    {
      name: "Stock",
      selector: (row) => row.stock,
    },
    {
      name: "Actual Price",
      selector: (row) => `₹${row.actualPrice}`,
    },
    {
      name: "Offer Price",
      selector: (row) => `₹${row.offerPrice}`,
    },
   
    {
      name: "Image 1",
      selector: (row) => row.image1,
      cell: (row) =>
        row.image1 ? (
          <img
            src={row.image1}
            alt="product image 1"
            className="w-[60px] h-[60px] object-cover rounded cursor-pointer"
            onClick={() => setSelectedImage(row.image1)}
          />
        ) : "No Image",
    },
    {
      name: "Image 2",
      selector: (row) => row.image2,
      cell: (row) =>
        row.image2 ? (
          <img
            src={row.image2}
            alt="product image 2"
            className="w-[60px] h-[60px] object-cover rounded cursor-pointer"
            onClick={() => setSelectedImage(row.image2)}
          />
        ) : "No Image",
    },
    {
      name: "Image 3",
      selector: (row) => row.image3,
      cell: (row) =>
        row.image3 ? (
          <img
            src={row.image3}
            alt="product image 3"
            className="w-[60px] h-[60px] object-cover rounded cursor-pointer"
            onClick={() => setSelectedImage(row.image3)}
          />
        ) : "No Image",
    },
    {
      name: "Image 4",
      selector: (row) => row.image4,
      cell: (row) =>
        row.image4 ? (
          <img
            src={row.image4}
            alt="product image 4"
            className="w-[60px] h-[60px] object-cover rounded cursor-pointer"
            onClick={() => setSelectedImage(row.image4)}
          />
        ) : "No Image",
    },
    {
      name: "Video",
      selector: (row) => row.video,
      cell: (row) =>
        row.video ? (
          <video
            className="w-[100px] h-[60px] rounded-md shadow-sm object-cover cursor-pointer"
            controls
            preload="none"
            onClick={() => setSelectedVideo(row.video)}
          >
            <source src={row.video} type="video/mp4"/>
            Your browser does not support the video tag.
          </video>
        ) : "No Video",
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex space-x-3 items-center">
          <button
            onClick={() => handleEdit(row)}
            className="text-blue-600 hover:text-blue-800 transition"
            title="Edit"
          >
            <Pencil size={20} />
          </button>
          <button
            onClick={() => handleDelete(row)}
            className="text-red-600 hover:text-red-800 transition"
            title="Delete"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ),
      ignoreRowClick: true,
    },
  ];

  const filteredProducts = products.filter((item) =>
    item.productName?.toLowerCase().includes(filterText.toLowerCase())
  );

  if (loading) return <p className="text-gray-500">Loading products...</p>;
  if (!products.length) return <p className="text-gray-500">No products found.</p>;

  return (
    <div className="mt-8 bg-white p-4 rounded-md shadow-lg max-w-full overflow-x-auto">
      <DataTable
        columns={columns}
        data={filteredProducts}
        pagination
        paginationPerPage={5}
        paginationRowsPerPageOptions={[5, 10, 15]}
        highlightOnHover
        striped
        responsive
        noDataComponent="No matching products found."
        subHeader
        subHeaderComponent={
          <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            {/* <h2 className="text-lg sm:text-xl font-bold text-gray-800">
              Product List
            </h2> */}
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
          rows: { style: { minHeight: "60px" } },
          headCells: {
            style: {
              backgroundColor: "#374151",
              color: "white",
              fontWeight: "700",
              fontSize: "15px",
            },
          },
          cells: {
            style: { paddingLeft: "16px", paddingRight: "16px" },
          },
        }}
      />

     
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black backdrop-blur-sm bg-opacity-40"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-0 right-1 text-black text-3xl font-bold z-10"
            >
              &times;
            </button>
            <img
              src={selectedImage}
              alt="Full View"
              className="max-w-[90vw] max-h-[90vh] object-contain rounded shadow-lg"
            />
          </div>
        </div>
      )}
    
{selectedVideo && (
  <div
    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center"
    onClick={() => setSelectedVideo(null)}
  >
    <div className="relative max-w-[90vw] max-h-[90vh]">
      <button
        onClick={() => setSelectedVideo(null)}
        className="absolute top-2 right-2 text-white hover:text-red-400 text-3xl font-bold z-10"
      >
        &times;
      </button>
      <video
        controls
        autoPlay
        className="w-full h-full object-contain rounded shadow-lg"
      >
        <source src={selectedVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  </div>
)}

    </div>
  );
}
