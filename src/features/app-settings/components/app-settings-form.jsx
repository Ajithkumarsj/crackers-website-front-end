import { useState, useEffect } from "react";
import { useSidebar } from "../../../common/hooks/sidebar-hook";
import useAppSettings from "../hooks/use-app-settings";
import { Save, PlusCircle } from "lucide-react";
import Swal from "sweetalert2";

export default function AppSettingsForm() {
  const { headers, updateHeader, refreshHeaders, addHeader } = useAppSettings();
  

  const [formData, setFormData] = useState({ title: "", logo: null });
  const [previewImage, setPreviewImage] = useState(null);
  const [logoName, setLogoName] = useState("No file chosen");
  const [inputErrors, setInputErrors] = useState({ title: "", logo: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (headers && headers.length > 0) {
      const currentHeader = headers[0];
      setFormData({
        title: currentHeader.title || "",
        logo: null,
      });

      if (currentHeader.logo) {
        setPreviewImage(currentHeader.logo);
        setLogoName(currentHeader.logo.split("/").pop());
      }

      setIsEditMode(true);
    } else {
      setIsEditMode(false);
    }
  }, [headers]);

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setFormData((prev) => ({ ...prev, title }));
    setIsDirty(true);

    setInputErrors((prev) => ({
      ...prev,
      title: !title.trim() ? "Title must not be empty." : "",
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, logo: file }));
      setPreviewImage(URL.createObjectURL(file));
      setLogoName(file.name);
      setInputErrors((prev) => ({ ...prev, logo: "" }));
      setIsDirty(true);
    } else {
      setFormData((prev) => ({ ...prev, logo: null }));
      setPreviewImage(null);
      setLogoName("No file chosen");
      setInputErrors((prev) => ({ ...prev, logo: "Logo file must not be empty." }));
    }
  };

  const saveChanges = async () => {
    if (!formData.title.trim()) {
      setInputErrors((prev) => ({ ...prev, title: "Title must not be empty." }));
      return;
    }

    setIsLoading(true);

    try {
      if (isEditMode) {
        const currentHeader = headers[0];
        const result = await updateHeader(currentHeader.id, formData.title, formData.logo);
        if (result?.logo) {
          setPreviewImage(result.logo);
          setLogoName(result.logo.split("/").pop());
        }

        Swal.fire({
          icon: "success",
          title: "Header updated!",
          html: `<strong>${formData.title}</strong> has been updated successfully.`,
          timer: 2000,
        });
      } else {
        const result = await addHeader(formData.title, formData.logo);
        if (result?.logo) {
          setPreviewImage(result.logo);
          setLogoName(result.logo.split("/").pop());
        }
        Swal.fire({
          icon: "success",
          title: "Header added!",
          html: `<strong>${formData.title}</strong> has been added successfully.`,
          timer: 2000,
        });
      }

      await refreshHeaders();
      setIsDirty(false);
    } catch (error) {
      console.error("Failed to save settings:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to save settings. Please try again.",
        timer: 3000,
        showConfirmButton: false,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-8 bg-white shadow-lg rounded-lg space-y-6">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-2">
        {isEditMode ? "Edit Header" : "Add Header"}
      </h2>

      <div className="space-y-5">
        {/* Title Field */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={handleTitleChange}
            placeholder="Enter company title"
            className={`w-full p-3 border rounded-md ${
              inputErrors.title ? "border-red-500" : "border-gray-300"
            } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition`}
          />
          {inputErrors.title && (
            <p className="text-red-600 text-sm mt-1">{inputErrors.title}</p>
          )}
        </div>

        {/* Logo Upload */}
        <div>
          <label className="block mb-1 font-medium">Logo</label>

          {/* Hidden File Input */}
          <input
            type="file"
            id="logo-upload"
            accept="image/jpeg,image/jpg,image/png,image/svg+xml"
            onChange={handleLogoChange}
            className="hidden"
          />

          {/* Custom File Button */}
          <label
            htmlFor="logo-upload"
            className={`flex items-center gap-2 p-3 border ${
              inputErrors.logo ? "border-red-500" : "border-gray-300"
            } rounded-md bg-white cursor-pointer text-sm text-gray-700`}
          >
            <span className="font-bold">Choose Logo</span>
            <span className="truncate text-gray-500">{logoName}</span>
          </label>



          {inputErrors.logo && (
            <p className="text-red-600 text-sm mt-1">{inputErrors.logo}</p>
          )}

          {/* Preview */}
          {previewImage && (
            <div className="mt-2">
              <p className="text-sm text-gray-500 mb-1">Image Preview:</p>
              <img
                src={previewImage}
                alt="Preview"
                className="w-24 h-24 object-cover border rounded"
              />
            </div>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-3 border-t">
        <button
          onClick={saveChanges}
          className={`${
            isEditMode ? "bg-sidebarHoverBg" : "bg-sidebarHoverBg"
          } text-white px-5 py-2 rounded-lg hover:bg-opacity-90 transition-all flex items-center gap-2`}
          disabled={isLoading}
        >
          {isEditMode ? (
            <>
              <Save size={16} />
              <span>Update</span>
            </>
          ) : (
            <>
              <PlusCircle size={16} />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
