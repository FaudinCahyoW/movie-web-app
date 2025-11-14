import { useMovieCartContext } from "../context/MovieCartContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

export const MovieCartList = () => {
  const { cart, removeFromCart } = useMovieCartContext();

  return (
    <div className="w-[70%] mx-auto">
      {cart.length === 0 ? (
        <p className="text-gray-300">No movies added yet.</p>
      ) : (
        <Table className="w-full">
          <TableHead>
            <TableRow className="bg-gray-700 text-white">
              <TableHeadCell className="w-32 text-center">Poster</TableHeadCell>
              <TableHeadCell className="text-center">Title</TableHeadCell>
              <TableHeadCell className="text-center w-32">Action</TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {cart.map((movie) => (
              <TableRow
                key={movie.id}
                className="bg-gray-800 hover:bg-gray-700 transition"
              >
                {/* Poster */}
                <TableCell className="py-3 flex justify-center">
                  <img
                    src={
                      movie.poster_path
                        ? "https://image.tmdb.org/t/p/w92" + movie.poster_path
                        : "/no-image.jpg"
                    }
                    alt={movie.title}
                    className="w-14 h-auto rounded shadow-md"
                  />
                </TableCell>

                {/* Title */}
                <TableCell className="text-white font-medium text-center">
                  {movie.title}
                </TableCell>

                {/* Button */}
                <TableCell className="text-center">
                  <button
                    onClick={() => removeFromCart(movie.id)}
                    className="bg-red-600 text-white hover:bg-red-700 px-4 py-1 rounded-md text-sm"
                  >
                    Remove
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};
