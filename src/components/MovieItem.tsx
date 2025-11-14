import { useMovies } from "../hooks/useMovies";
import { Card } from "flowbite-react";
import { useMovieCartContext } from "../context/MovieCartContext";

export function MovieItem() {
  const { movies, loading } = useMovies();
  const { addToCart } = useMovieCartContext();

  if (loading)
    return <p className="text-center text-gray-500">Loading...</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((m, index) => (
        <Card
          key={m.id}
          className="
            p-0! bg-transparent shadow-lg rounded-lg overflow-hidden
            group hover:scale-105 transition-transform duration-300
            flex flex-col justify-between
          "
        >
          {/* FIXED RATIO IMAGE WRAPPER */}
          <div className="w-full aspect-[2/3]">
            <img
              src={
                m.poster_path
                  ? 'https://image.tmdb.org/t/p/w342' + m.poster_path
                  : '/no-image.jpg'
              }
              alt={m.title}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="w-full aspect-[2/3]  object-cover"
            />
          </div>

          {/* FIXED HEIGHT BUTTON AREA → prevents layout shift */}
          <div className="h-[70px] flex items-center justify-center">
            <button
              onClick={() => addToCart(m)}
              className="cursor-pointer bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition"
            >
              Add to Cart
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}
