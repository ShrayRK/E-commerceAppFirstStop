import React, { createContext, useContext, useState } from "react";
import { useEffect } from "react";

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
   const [searchQuery, setSearchQuery] = useState(
    localStorage.getItem("searchQuery") || "");

    useEffect(() => {
        localStorage.setItem("searchQuery", searchQuery);
    }, [searchQuery]);
    
return (
    <SearchContext.Provider value={{searchQuery, setSearchQuery}}>
        {children}
    </SearchContext.Provider>
)
};

export const useSearch = () => {
    return useContext(SearchContext);
};