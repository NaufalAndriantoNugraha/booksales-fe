import { useEffect, useState } from "react";
import { getGenres } from "../../../_services/books";

export default function PublicGenres() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const genresData = await getGenres();
      setGenres(genresData.data ?? []);
    };
    fetchData();
  }, []);

  return (
    <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12 min-h-screen relative">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Book Genres
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Explore our collection by categories to find your next favorite read.
          </p>
        </div>
        <div className="mb-4 grid gap-6 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
          {genres.length > 0 ? (
            genres.map((genre) => (
              <div
                key={genre.id}
                onClick={() => setSelectedGenre(genre)}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 cursor-pointer flex flex-col justify-center items-center min-h-[120px]"
              >
                <div className="absolute top-0 left-0 h-1 w-full bg-black transition-all duration-300 group-hover:h-2" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">
                  {genre.name}
                </h3>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No genres found!
            </p>
          )}
        </div>
      </div>

      {/* Modal Popup */}
      {selectedGenre && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 transition-opacity" onClick={() => setSelectedGenre(null)}>
          <div 
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800 transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedGenre(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="flex flex-col items-center text-center pt-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
                <svg className="h-8 w-8 text-black dark:text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                </svg>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                {selectedGenre.name}
              </h3>
              <div className="max-h-64 w-full overflow-y-auto text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-left">
                <p className="whitespace-pre-wrap">{selectedGenre.description || "No description available for this genre."}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
