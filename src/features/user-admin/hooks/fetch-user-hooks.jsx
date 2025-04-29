import { useContext } from "react";
import { FetchUserContext } from "../contexts/fetch-user-context";

export const useFetchUser = () => {
    const context = useContext(FetchUserContext);
    
    if (!context) {
        throw new Error("FetchUserContext must be used within a FetchUserProvider");
    }
    
    return context;
}