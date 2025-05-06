import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import useProduct from "../hooks/use-product";
import { Upload, Loader } from "lucide-react";

export default function ProductForm() {
  const {
    addProduct,
    updateProduct,
    editingProduct,
    mode,
    setMode,
    formVisible,
    setFormVisible,
    products,
    categories,
  } = useProduct();
  
  const [isImage1Uploading, setIsImage1Uploading] = useState(false);
  const [isImage1Uploaded, setIsImage1Uploaded] = useState(false);
  const [isImage2Uploading, setIsImage2Uploading] = useState(false);
  const [isImage2Uploaded, setIsImage2Uploaded] = useState(false);
  const [isImage3Uploading, setIsImage3Uploading] = useState(false);
  const [isImage3Uploaded, setIsImage3Uploaded] = useState(false);
  const [isImage4Uploading, setIsImage4Uploading] = useState(false);
  const [isImage4Uploaded, setIsImage4Uploaded] = useState(false); 
  const [isVideoUploading, setIsVideoUploading] = useState(false); 
  const [isVideoUploaded, setIsVideoUploaded] = useState(false);
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [count, setCount] = useState("");
  const [code, setCode] = useState("");
  const [actualPrice, setActualPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  const [video, setVideo] = useState(null);
  const [image1Url, setImage1Url] = useState("");
  const [image2Url, setImage2Url] = useState("");
  const [image3Url, setImage3Url] = useState("");
  const [image4Url, setImage4Url] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [offerPriceError, setOfferPriceError] = useState("");
  const [inputErrors, setInputErrors] = useState({
    productName: "",
    category: "",
    type: "",
    image1: "",
    image2: "",
    image3:"",
    image4:"",
    video:"",
    count: "",
    stock: "",
    actualPrice: "",
    offerPrice: "",
  });
  

  // Generate product code like MC0001
  const generateProductCode = () => {
    const nextNumber = products.length + 1;
    return `MC-${String(nextNumber).padStart(4, "0")}`;
  };

  useEffect(() => {
    if (mode === "edit" && editingProduct) {
      setProductName(editingProduct.productName || "");
      setCategory(editingProduct.category || "");
      setType(editingProduct.type || "");
      setCount(editingProduct.count || "");
      setCode(editingProduct.code || "");
      setActualPrice(editingProduct.actualPrice || "");
      setOfferPrice(editingProduct.offerPrice || "");
      setStock(editingProduct.stock || "");
      setImage1(null);
  setImage1Url(editingProduct.image1 || "");

  setImage2(null);
  setImage2Url(editingProduct.image2 || "");

  setImage3(null);
  setImage3Url(editingProduct.image3 || "");

  setImage4(null);
  setImage4Url(editingProduct.image4 || "");

  setVideo(null);
  setVideoUrl(editingProduct.video || "");
    }
  else {
      setCode(generateProductCode());
    }
  }, [mode, editingProduct]);

  const resetForm = () => {
    setProductName("");
    setCategory("");
    setType("");
    setCount("");
    setCode(generateProductCode());
    setActualPrice("");
    setOfferPrice("");
    setStock("");
    setImage1(null);
    setImage2(null);
    setImage3(null);
    setImage4(null);
    setVideo(null);
    setImage1Url("");
    setImage2Url("");
    setImage3Url("");
    setImage4Url("");
    setVideoUrl("");
    setInputErrors({
      
      productName: "",
      category: "",
      type: "",
      image1: "",
      count: "",
      stock: "",
      actualPrice: "",
      offerPrice: "",
    });
    setOfferPriceError("");
  };

  const closeModal = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Your changes will not be saved.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, close it",
    }).then((result) => {
      if (result.isConfirmed) {
        setFormVisible(false);
        setMode(null);
        resetForm();
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const errors = {};
  
    // Product Name Validation
    if (!productName || productName.trim().length < 3) {
      errors.productName = "Product name must be required.";
    }
  
    // Category Validation
    if (!category) {
      errors.category = "Category is required.";
    }
  
    // Type Validation
    if (!type) {
      errors.type = "Type is required.";
    }
  
    // Required Image in Add Mode
    if (mode !== "edit" && !image1) {
      errors.image1 = "Product image1 is required.";
    } else if (!isImage1Uploaded && image1) {
      errors.image1 = "Please upload the selected image before submitting.";
    }
    
if (image2 && !isImage2Uploaded) {
  errors.image2 = "Please upload the selected image 2 before submitting.";
}
if (image3 && !isImage3Uploaded) {
  errors.image3 = "Please upload the selected image 3 before submitting.";
}
if (image4 && !isImage4Uploaded) {
  errors.image4 = "Please upload the selected image 4 before submitting.";
}
if (video && !isVideoUploaded){
  errors.video =  "Please upload the selected video before submitting.";
}
    
  
    if (!count || parseInt(count) <= 0) errors.count = "Count must be a positive number.";
    if (!stock || parseInt(stock) <= 0) errors.stock = "Stock must be a positive number.";
    if (!actualPrice || parseFloat(actualPrice) <= 0) errors.actualPrice = "Actual price must be greater than 0.";
    if (!offerPrice || parseFloat(offerPrice) <= 0) errors.offerPrice = "Offer price must be greater than 0.";
  
    if (parseFloat(offerPrice) >= parseFloat(actualPrice)) {
      errors.offerPrice = "Offer price must be less than actual price.";
    }
  
  
    setOfferPriceError("");
    setInputErrors(errors);
  
    if (Object.keys(errors).length > 0) return;

    const formData = new FormData();
    formData.append("productName", productName);
    formData.append("category", category);
    formData.append("type", type);
    formData.append("count", count);
    formData.append("code", code);
    formData.append("actualPrice", actualPrice);
    formData.append("offerPrice", offerPrice);
    formData.append("stock", stock);
    if (image1) formData.append("image1", image1);
    if (image2) formData.append("image2", image2);
    if (image3) formData.append("image3", image3);
    if (image4) formData.append("image4", image4);
    if (video) formData.append("video", video);

    if (mode === "edit") {
      updateProduct(editingProduct.id, formData);
      Swal.fire({
        title: "Updated!",
        html: `<strong>${productName}</strong> has been updated.`,
        icon: "success"
      });
    } else {
      addProduct(formData);
      Swal.fire({
        title: "Added!",
        html: `<strong>${productName}</strong> has been added.`,
        icon: "success"
      });
    }

    setFormVisible(false);
    setMode(null);
    resetForm();
  };

   
  
  if (!formVisible) return null;

  const handleImageUpload = (e, setImage, setImageUrl) => {
    const file = e.target.files[0];
    if (!file) return;
  
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/svg+xml"];
    const fileSizeKB = file.size / 1024;
  
    if (!validTypes.includes(file.type)) {
      Swal.fire("Invalid Format", "Only JPG, PNG, and SVG are allowed.", "error");
      return;
    }
  
    if (fileSizeKB < 50 || fileSizeKB > 1024) {
      Swal.fire("Invalid Size", "Image must be between 50KB and 1MB.", "error");
      return;
    }
  
    setImage(file);
    setImageUrl(URL.createObjectURL(file));
    setIsImage1Uploaded(false);
    setIsImage2Uploaded(false);
    setIsImage3Uploaded(false);
    setIsImage4Uploaded(false);
  };
  

  const handleImage1Upload = async () => {
    if (!image1) return;
  
    setIsImage1Uploading(true);
  
    // Simulate upload delay
    await new Promise((res) => setTimeout(res, 2000));
  
    // Mark as uploaded
    setIsImage1Uploaded(true);
    setInputErrors((prev) => ({ ...prev, image1: "" }));
  
    Swal.fire("Success!", "Product Image 1 uploaded.", "success");
  
    setIsImage1Uploading(false);
  };
  
  const handleImage2Upload = async () => {
    if (!image2) {
      setInputErrors((prev) => ({ ...prev, image2: "Please select an image." }));
      return;
    }
  
    try {
      setIsImage2Uploading(true);
  
      // Simulate upload (or call API)
      await new Promise((res) => setTimeout(res, 2000));
  
      setIsImage2Uploaded(true);
      setInputErrors((prev) => ({ ...prev, image2: "" }));
  
      Swal.fire("Success!", "Product Image 2 uploaded.", "success");
    } catch (error) {
      console.error("Image 2 upload failed:", error);
      Swal.fire("Error", "Failed to upload Product Image 2.", "error");
    } finally {
      setIsImage2Uploading(false);
    }
  };

  const handleImage3Upload = async () => {
    if (!image3) {
      setInputErrors((prev) => ({ ...prev, image3: "Please select an image." }));
      return;
    }
  
    try {
      setIsImage3Uploading(true);
      await new Promise((res) => setTimeout(res, 2000));
      setIsImage3Uploaded(true);
      setInputErrors((prev) => ({ ...prev, image3: "" }));
      Swal.fire("Success!", "Product Image 3 uploaded.", "success");
    } catch (error) {
      console.error("Image 3 upload failed:", error);
      Swal.fire("Error", "Failed to upload Product Image 3.", "error");
    } finally {
      setIsImage3Uploading(false);
    }
  };
  

const handleImage4Upload = async () => {
  if (!image4) {
    setInputErrors((prev) => ({ ...prev, image4: "Please select an image." }));
    return;
  }

  try {
    setIsImage4Uploading(true);
    await new Promise((res) => setTimeout(res, 2000)); // Simulate upload delay
    setIsImage4Uploaded(true);
    setInputErrors((prev) => ({ ...prev, image4: "" }));
    Swal.fire("Success!", "Product Image 4 uploaded.", "success");
  } catch (error) {
    console.error("Image 4 upload failed:", error);
    Swal.fire("Error", "Failed to upload Product Image 4.", "error");
  } finally {
    setIsImage4Uploading(false);
  }
};

const handleVideoUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const fileSizeMB = file.size / (1024 * 1024);  // Convert size to MB
  if (fileSizeMB < 1 || fileSizeMB > 10) {
    Swal.fire("Invalid Size", "Video size must be between 1MB and 10MB.", "error");
    return;
  }

  setVideo(file);  // Set the selected video file
  const previewUrl = URL.createObjectURL(file);  // Generate a preview URL
  setVideoUrl(previewUrl);  // Set the preview URL for video preview
  setIsVideoUploaded(false);  // Reset the uploaded status in case of re-upload
};

const handleUpload = async () => {
  if (!video) return;

  setIsVideoUploading(true);

  // Simulate upload delay
  await new Promise((res) => setTimeout(res, 2000));

  // Mark as uploaded
  setIsVideoUploaded(true);
  setInputErrors((prev) => ({ ...prev, video: "" }));

  Swal.fire("Success!", "Product Video uploaded.", "success");

  setIsVideoUploading(false);
};

  return (
    <div
    className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50"
    onClick={closeModal}
  >
    <div
      className="bg-white rounded-xl shadow-2xl w-full max-w-5xl p-10 mx-8 xl:mx-16 md:mx-auto relative overflow-y-auto max-h-[90vh]"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={closeModal}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-2xl"
      >
        &times;
      </button>

        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-xl font-bold border-b pb-2">
            {mode === "edit" ? "Edit Product" : "Add Product"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
  <label className="block mb-1 font-medium">Product Name</label>
  <input
    type="text"
    placeholder="Product Name"
    value={productName}
    onChange={(e) => {
      setProductName(e.target.value);
      setInputErrors((prev) => ({ ...prev, productName: "" }));
    }}
    className={`w-full p-3 border rounded-md ${
      inputErrors.productName ? "border-red-500" : "border-gray-300"
    }`}
  />
  {inputErrors.productName && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.productName}</p>
  )}
</div>


    <div>
      <label className="block mb-1 font-medium">Product Code</label>
      <input
        type="text"
        placeholder="Product Code"
        value={code}
        readOnly
        className="w-full p-3 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
        required={mode !== "edit"}
      />
    </div>      

    <div>
  <label className="block mb-1 font-medium">Category</label>
  <select
    value={category}
    onChange={(e) => {
      setCategory(e.target.value);
      setInputErrors((prev) => ({ ...prev, category: "" }));
    }}
    className={`w-full p-3 border rounded-md ${
      inputErrors.category ? "border-red-500" : "border-gray-300"
    }`}
  >
    <option value="">Select Category</option>
    {categories.map((cat) => (
      <option key={cat.id} value={cat.name}>
        {cat.name}
      </option>
    ))}
  </select>
  {inputErrors.category && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.category}</p>
  )}
</div>


<div>
  <label className="block mb-1 font-medium">Type</label>
  <select
    value={type}
    onChange={(e) => {
      setType(e.target.value);
      setInputErrors((prev) => ({ ...prev, type: "" }));
    }}
    className={`w-full p-3 border rounded-md ${
      inputErrors.type ? "border-red-500" : "border-gray-300"
    }`}
  >
    <option value="">Select Type</option>
    <option value="box">Box</option>
    <option value="piece">Piece</option>
    <option value="packet">Packet</option>
  </select>
  {inputErrors.type && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.type}</p>
  )}
</div>


    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
    <div>
  <label className="block mb-1 font-medium">Count</label>
  <input
    type="number"
    placeholder="Count"
    value={count}
    onChange={(e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 8) value = value.slice(0, 8);
      setCount(value);
      setInputErrors((prev) => ({ ...prev, count: "" }));
    }}
    onBlur={() => {
      if (!count || parseInt(count) <= 0) {
        setInputErrors((prev) => ({ ...prev, count: "Count must be a positive number." }));
      }
    }}
    
    className={`w-full p-3 border rounded-md ${
      inputErrors.count ? "border-red-500" : "border-gray-300"
    }`}
  
  />
  {inputErrors.count && <p className="text-red-600 text-sm mt-1">{inputErrors.count}</p>}
</div>


  <div>
  <label className="block mb-1 font-medium">Stock</label>
  <input
    type="number"
    placeholder="Stock"
    value={stock}
    onChange={(e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 8) value = value.slice(0, 8);
      setStock(value);
      setInputErrors((prev) => ({ ...prev, stock: "" }));
    }}
    onBlur={() => {
      if (!stock || parseInt(stock) <= 0) {
        setInputErrors((prev) => ({ ...prev, stock: "Stock must be a positive number." }));
      }
    }}
    className={`w-full p-3 border rounded-md ${
      inputErrors.stock ? "border-red-500" : "border-gray-300"
    }`}
    
  />
  {inputErrors.stock && <p className="text-red-600 text-sm mt-1">{inputErrors.stock}</p>}
</div>


  <div>
  <label className="block mb-1 font-medium">Actual Price</label>
  <input
    type="number"
    placeholder="Actual Price"
    value={actualPrice}
    onChange={(e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 8) value = value.slice(0, 8);
      setActualPrice(value);
      setInputErrors((prev) => ({ ...prev, actualPrice: "" }));
    }}
    onBlur={() => {
      if (!actualPrice || parseFloat(actualPrice) <= 0) {
        setInputErrors((prev) => ({ ...prev, actualPrice: "Actual price must be greater than 0." }));
      }
    }}
    className={`w-full p-3 border rounded-md ${
      inputErrors.actualPrice ? "border-red-500" : "border-gray-300"
    }`}
    
  />
  {inputErrors.actualPrice && <p className="text-red-600 text-sm mt-1">{inputErrors.actualPrice}</p>}
</div>


  <div>
  <label className="block mb-1 font-medium">Offer Price</label>
  <input
    type="number"
    placeholder="Offer Price"
    value={offerPrice}
    onChange={(e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 8) value = value.slice(0, 8);
      setOfferPrice(value);
      setOfferPriceError("");
      setInputErrors((prev) => ({ ...prev, offerPrice: "" }));
    }}
    onBlur={() => {
      if (!offerPrice || parseFloat(offerPrice) <= 0) {
        setInputErrors((prev) => ({ ...prev, offerPrice: "Offer price must be greater than 0." }));
      } else if (parseFloat(offerPrice) >= parseFloat(actualPrice)) {
        setOfferPriceError("Offer price must be less than actual price.");
      }
    }}
    className={`w-full p-3 border rounded-md ${
      inputErrors.offerPrice ? "border-red-500" : "border-gray-300"
    }`}
  
  />
  {inputErrors.offerPrice && <p className="text-red-600 text-sm mt-1">{inputErrors.offerPrice}</p>}
  {offerPriceError && <p className="text-red-600 text-sm mt-1">{offerPriceError}</p>}
</div>

</div>


                  {/* Media Upload */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Image 1 */}
       {/* Product Image 1 */}
<div>
  <label className="block mb-1 font-medium">Product Image 1</label>

  {/* Hidden file input */}
  <input
    type="file"
    accept="image/jpeg,image/jpg,image/png,image/svg+xml"
    onChange={(e) => {
      handleImageUpload(e, setImage1, setImage1Url);
      setInputErrors((prev) => ({ ...prev, image1: "" }));
    }}
    className="hidden"
    id="image1-upload"
  />

  {/* Custom file selection button */}
  <label
    htmlFor="image1-upload"
    className={`flex items-center gap-2 p-3 border border-gray-300 rounded-md bg-white cursor-pointer transition text-sm text-gray-700 ${
      inputErrors.image1 ? "border-red-500" : ""
    }`}
  >
    <span className="font-semibold">Choose Image</span>
    <span className="truncate text-gray-500">
      {image1 ? image1.name : "No file chosen"}
    </span>
  </label>

  {inputErrors.image1 && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.image1}</p>
  )}

  {/* Image preview */}
  {image1Url && (
    <div className="mt-3 flex items-center gap-4">
      {/* Image preview */}
      <img
        src={image1Url}
        alt="Preview"
        className="rounded-md w-24 h-24 object-cover border"
      />

      {/* Upload button */}
      <button
        type="button"
        onClick={handleImage1Upload}
        disabled={isImage1Uploading}
        className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
          isImage1Uploading
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {isImage1Uploading ? (
          <Loader className="animate-spin text-white text-lg" />
        ) : (
          <>
            <Upload className="text-white text-lg" />
          </>
        )}
      </button>
    </div>
  )}
</div>

{/* Product Image 2 */}
<div>
  <label className="block mb-1 font-medium">Product Image 2
     <span className="text-sm text-gray-500">(Optional)</span></label>

  {/* Hidden file input */}
  <input
    type="file"
    accept="image/jpeg,image/jpg,image/png,image/svg+xml"
    onChange={(e) => {
      handleImageUpload(e, setImage2, setImage2Url);
      setInputErrors((prev) => ({ ...prev, image2: "" }));
    }}
    className="hidden"
    id="image2-upload"
  />

  {/* Custom file selection button */}
  <label
    htmlFor="image2-upload"
    className={`flex items-center gap-2 p-3 border border-gray-300 rounded-md bg-white cursor-pointer transition text-sm text-gray-700 ${
      inputErrors.image2 ? "border-red-500" : ""
    }`}
  >
    <span className="font-semibold">Choose Image</span>
    <span className="truncate text-gray-500">
      {image2 ? image2.name : "No file chosen"}
    </span>
  </label>

  {inputErrors.image2 && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.image2}</p>
  )}

  {/* Image preview */}
  {image2Url && (
    <div className="mt-3 flex items-center gap-4">
      {/* Image preview */}
      <img
        src={image2Url}
        alt="Preview"
        className="rounded-md w-24 h-24 object-cover border"
      />

      {/* Upload button */}
      <button
        type="button"
        onClick={handleImage2Upload}
        disabled={isImage2Uploading}
        className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
          isImage2Uploading
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {isImage2Uploading ? (
          <Loader className="animate-spin text-white text-lg" />
        ) : (
          <>
            <Upload className="text-white text-lg" />
          </>
        )}
      </button>
    </div>
  )}
</div>{/* Product Image 3 */}
<div>
  <label className="block mb-1 font-medium">Product Image 3
  <span className="text-sm text-gray-500">(Optional)</span>
  </label>

  {/* Hidden file input */}
  <input
    type="file"
    accept="image/jpeg,image/jpg,image/png,image/svg+xml"
    onChange={(e) => {
      handleImageUpload(e, setImage3, setImage3Url);
      setInputErrors((prev) => ({ ...prev, image3: "" }));
    }}
    className="hidden"
    id="image3-upload"
  />

  {/* Custom file selection button */}
  <label
    htmlFor="image3-upload"
    className={`flex items-center gap-2 p-3 border border-gray-300 rounded-md bg-white cursor-pointer transition text-sm text-gray-700 ${
      inputErrors.image3 ? "border-red-500" : ""
    }`}
  >
    <span className="font-semibold">Choose Image</span>
    <span className="truncate text-gray-500">
      {image3 ? image3.name : "No file chosen"}
    </span>
  </label>

  {inputErrors.image3 && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.image3}</p>
  )}

  {/* Image preview */}
  {image3Url && (
    <div className="mt-3 flex items-center gap-4">
      {/* Image preview */}
      <img
        src={image3Url}
        alt="Preview"
        className="rounded-md w-24 h-24 object-cover border"
      />

      {/* Upload button */}
      <button
        type="button"
        onClick={handleImage3Upload}
        disabled={isImage3Uploading}
        className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
          isImage3Uploading
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {isImage3Uploading ? (
          <Loader className="animate-spin text-white text-lg" />
        ) : (
          <>
            <Upload className="text-white text-lg" />
          </>
        )}
      </button>
    </div>
  )}
</div>


          {/* Product Image 4 */}
<div>
  <label className="block mb-1 font-medium">Product Image 4
  <span className="text-sm text-gray-500">(Optional)</span>
  </label>

  {/* Hidden file input */}
  <input
    type="file"
    accept="image/jpeg,image/jpg,image/png,image/svg+xml"
    onChange={(e) => {
      handleImageUpload(e, setImage4, setImage4Url);
      setInputErrors((prev) => ({ ...prev, image4: "" }));
    }}
    className="hidden"
    id="image4-upload"
  />

  {/* Custom file selection button */}
  <label
    htmlFor="image4-upload"
    className={`flex items-center gap-2 p-3 border border-gray-300 rounded-md bg-white cursor-pointer transition text-sm text-gray-700 ${
      inputErrors.image4 ? "border-red-500" : ""
    }`}
  >
    <span className="font-semibold">Choose Image</span>
    <span className="truncate text-gray-500">
      {image4 ? image4.name : "No file chosen"}
    </span>
  </label>

  {inputErrors.image4 && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.image4}</p>
  )}

  {/* Image preview */}
  {image4Url && (
    <div className="mt-3 flex items-center gap-4">
      {/* Image preview */}
      <img
        src={image4Url}
        alt="Preview"
        className="rounded-md w-24 h-24 object-cover border"
      />

      {/* Upload button */}
      <button
        type="button"
        onClick={handleImage4Upload}
        disabled={isImage4Uploading}
        className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
          isImage4Uploading
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {isImage4Uploading ? (
          <Loader className="animate-spin text-white text-lg" />
        ) : (
          <>
            <Upload className="text-white text-lg" />
          </>
        )}
      </button>
    </div>
  )}
</div>


           {/* Product Video Upload */}
           <div className="md:col-span-2">
  <label className="block mb-1 font-medium">
    Product Video <span className="text-sm text-gray-500">(Optional)</span>
  </label>

  {/* Hidden file input */}
  <input
    type="file"
    accept="video/*"
    onChange={handleVideoUpload}
    className="hidden"
    id="video-upload"
  />

  {/* Custom file selection button */}
  <label
    htmlFor="video-upload"
    className={`flex items-center gap-2 p-3 border border-gray-300 rounded-md bg-white cursor-pointer transition text-sm text-gray-700 ${
      inputErrors.video ? "border-red-500" : ""
    }`}
  >
    <span className="font-semibold">Choose Video</span>
    <span className="truncate text-gray-500">
      {video ? video.name : "No file chosen"}
    </span>
  </label>

  {inputErrors.video && (
    <p className="text-red-600 text-sm mt-1">{inputErrors.video}</p>
  )}

  {/* Video preview */}
  {videoUrl && (
    <div className="mt-3 flex items-center gap-4">
      <video
        controls
        className="rounded-md w-32 h-24 object-cover border"
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Upload button */}
      <button
        type="button"
        onClick={handleUpload}
        disabled={isVideoUploading}
        className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
          isVideoUploading
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {isVideoUploading ? (
          <Loader className="animate-spin text-white text-lg" />
        ) : (
          <>
            <Upload className="text-white text-lg" />
          
          </>
        )}
      </button>
    </div>
  )}
</div>

          </div>


          <div className="flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-sidebarBg text-white rounded-md hover:bg-gray-900"
            >
              {mode === "edit" ? "Update" : "Add"} Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
