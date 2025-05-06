import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchCompanies as fetchHeaders,
  fetchCompanyById as fetchHeaderById,
  updateCompany as updateHeaderService,
  addCompany as addHeaderService,
  deleteCompany
} from "../services/app-settings-service";

const HeaderContext = createContext();

export const useHeaderContext = () => useContext(HeaderContext);

export const HeaderProvider = ({ children }) => {
  const [headers, setHeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to ensure image URLs are complete
  const ensureCompleteImageUrl = (data) => {
    if (!data) return data;
    
    // For a single object
    if (!Array.isArray(data)) {
      return {
        ...data,
        logo: data.logo ? getFullImageUrl(data.logo) : null
      };
    }
    
    // For an array of objects
    return data.map(item => ({
      ...item,
      logo: item.logo ? getFullImageUrl(item.logo) : null
    }));
  };
  
  // Helper to get full image URL
  const getFullImageUrl = (url) => {
    if (!url) return null;
    if (url.startsWith('http')) return url;
    
    // Get API base URL from environment
    const baseUrl = import.meta.env.VITE_API_URL || '';
    return `${baseUrl}${url.startsWith('/') ? url.substring(1) : url}`;
  };

  const getAllHeaders = async () => {
    setLoading(true);
    try {
      const data = await fetchHeaders();
      
      if (data && typeof data === "object" && !Array.isArray(data)) {
        // Single object case
        setHeaders([ensureCompleteImageUrl(data)]);
      } else if (Array.isArray(data)) {
        // Array case
        setHeaders(ensureCompleteImageUrl(data));
      } else {
        throw new Error("Unexpected header data");
      }
      
      setError(null);
    } catch (error) {
      setError("Failed to load settings.");
      console.error("Fetch headers error:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateHeader = async (id, title, logo) => {
    try {
      const updatedHeader = await updateHeaderService(id, title, logo);
      let headerToUpdate = updatedHeader?.header || updatedHeader;
      
      // Ensure the logo URL is complete
      headerToUpdate = ensureCompleteImageUrl(headerToUpdate);
      
      setHeaders((prev) =>
        prev.map((h) => (h.id === id ? headerToUpdate : h))
      );
      
      return headerToUpdate;
    } catch (error) {
      setError("Failed to update settings.");
      console.error("Update header error:", error);
      throw error;
    }
  };

  const addHeader = async (title, logo) => {
    try {
      const newHeader = await addHeaderService(title, logo);
    

      setHeaders((prev) => [...prev, newHeader]);

      return newHeader;
    } catch (error) {
      setError("Failed to add settings.");
      console.error("Add header error:", error);
      throw error;
    }
  };

  const getHeaderById = async (id) => {
    try {
      const header = await fetchHeaderById(id);
      return ensureCompleteImageUrl(header);
    } catch (error) {
      console.error("Fetch header by ID error:", error);
      throw error;
    }
  };

  useEffect(() => {
    getAllHeaders();
  }, []);

  return (
    <HeaderContext.Provider
      value={{
        headers,
        updateHeader,
        addHeader,
        getHeaderById,
        loading,
        error,
        refreshHeaders: getAllHeaders,
        deleteHeader: deleteCompany,
      }}
    >
      {children}
    </HeaderContext.Provider>
  );
};
