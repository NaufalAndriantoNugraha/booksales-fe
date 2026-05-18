import { useEffect, useMemo, useState } from "react";
import { getGenres } from "../../../_services/books";

export default function PublicGenres() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const genresData = await getGenres();
      setGenres(genresData.data ?? []);
    };

    fetchData();
  }, []);

  const filteredGenres = useMemo(() => {
    return genres.filter((genre) =>
      genre.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [genres, search]);

  return (
    <section className="relative min-h-screen bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Book Genres
            </h2>

            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Explore our collection by categories to find your next favorite
              read.
            </p>
          </div>

          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="Search genres..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition focus:border-black dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>
        </div>

        <div className="mb-4 grid gap-6 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
          {filteredGenres.length > 0 ? (
            filteredGenres.map((genre) => (
              <div
                key={genre.id}
                onClick={() => setSelectedGenre(genre)}
                className="group relative flex min-h-[120px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="absolute left-0 top-0 h-1 w-full bg-black transition-all duration-300 group-hover:h-2" />

                <h3 className="text-center text-xl font-bold text-gray-900 dark:text-white">
                  {genre.name}
                </h3>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              Genre tidak ditemukan!
            </p>
          )}
        </div>
      </div>

      {selectedGenre && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 transition-opacity"
          onClick={() => setSelectedGenre(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl transition-all dark:bg-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedGenre(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-900 dark:hover:text-white"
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

            <div className="flex flex-col items-center pt-2 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
                <svg
                  className="h-8 w-8 text-black dark:text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                </svg>
              </div>

              <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                {selectedGenre.name}
              </h3>

              <div className="max-h-64 w-full overflow-y-auto rounded-lg bg-gray-50 p-4 text-left text-gray-500 dark:bg-gray-900 dark:text-gray-400">
                <p className="whitespace-pre-wrap">
                  {selectedGenre.description ||
                    "No description available for this genre."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
