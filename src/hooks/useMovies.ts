import { useState, useEffect } from "react";
import { api } from "../api/axios";
import type { Movie } from "../types/movie";


export function useMovies(){
    const [movies, setMovies] = useState<Movie[]>([])
    const [loading, setLoading] = useState(false)

    async function fetchMovies(){
        setLoading(true)
        try{
            const res = await api.get<{results: Movie[]}>("/movie/popular")
            setMovies(res.data.results)
        }finally{
            setLoading(false)
        }
    }
    async function addMovies(data: {title: string; overview: string}){
        const res = await api.post("/movie/popular", data)
        fetchMovies()
        return res
    }

    async function deleteMovies(id:number) {
        await api.delete(`/movie/popular/${id}`)
        fetchMovies()
    }

    useEffect(() => {
        fetchMovies()
    }, [])

    return {movies, loading, fetchMovies, addMovies, deleteMovies}
}