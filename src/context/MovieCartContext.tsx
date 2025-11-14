import { useContext, createContext } from "react";
import { useMovieCarts } from "../hooks/useMovieCarts";

const MovieCartContext = createContext<ReturnType<typeof useMovieCarts> | null>(null)

export const MovieCartProvider = ({children}: {children: React.ReactNode}) => {
    const value = useMovieCarts()
    return <MovieCartContext.Provider value={value}>{children}</MovieCartContext.Provider>
}

export const useMovieCartContext = () => {
    const ctx = useContext(MovieCartContext)
    if (!ctx) throw new Error("useMovieCartContext must be used within MovieCartProvider")
    return ctx;
}