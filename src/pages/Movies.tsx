import { MovieItem } from "../components/MovieItem";

export default function Movies() {
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-red-400">Popular Movies</h1>
      <MovieItem/>
    </div>
  );
}
