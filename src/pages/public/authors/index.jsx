import { useEffect, useMemo, useState } from "react";
import { getAuthors } from "../../../_services/books";
import { STORAGE } from "../../../_api";

export default function PublicAuthors() {
  const [authors, setAuthors] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const authorsData = await getAuthors();
      setAuthors(authorsData.data ?? []);
    };

    fetchData();
  }, []);

  const filteredAuthors = useMemo(() => {
    return authors.filter((author) =>
      author.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [authors, search]);

  return (
    <section className="relative min-h-screen bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Our Authors
            </h2>

            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Discover the brilliant minds behind our collection of books.
            </p>
          </div>

          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="Search authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition focus:border-black dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>
        </div>

        <div className="mb-4 grid gap-6 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAuthors.length > 0 ? (
            filteredAuthors.map((author) => (
              <div
                key={author.id}
                onClick={() => setSelectedAuthor(author)}
                className="group flex cursor-pointer flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-red-50 transition-transform duration-300 group-hover:scale-105 dark:border-gray-700">
                  <img
                    className="h-full w-full object-cover"
                    src={
                      author.photo
                        ? `${STORAGE}/authors/${author.photo}`
                        : "https://ui-avatars.com/api/?name=" + author.name
                    }
                    alt={author.name}
                    onError={(e) => {
                      e.target.src =
                        "https://ui-avatars.com/api/?name=" + author.name;
                    }}
                  />
                </div>

                <div className="mt-6 flex flex-grow flex-col text-center">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {author.name}
                  </h3>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              Author tidak ditemukan!
            </p>
          )}
        </div>
      </div>

      {selectedAuthor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 transition-opacity"
          onClick={() => setSelectedAuthor(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl transition-all dark:bg-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedAuthor(null)}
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
              <div className="mb-4 h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-red-50 dark:border-gray-700">
                <img
                  className="h-full w-full object-cover"
                  src={
                    selectedAuthor.photo
                      ? `${STORAGE}/authors/${selectedAuthor.photo}`
                      : "https://ui-avatars.com/api/?name=" +
                        selectedAuthor.name
                  }
                  alt={selectedAuthor.name}
                  onError={(e) => {
                    e.target.src =
                      "https://ui-avatars.com/api/?name=" + selectedAuthor.name;
                  }}
                />
              </div>

              <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                {selectedAuthor.name}
              </h3>

              <div className="max-h-64 w-full overflow-y-auto rounded-lg bg-gray-50 p-4 text-left text-gray-500 dark:bg-gray-900 dark:text-gray-400">
                <p className="whitespace-pre-wrap">
                  {selectedAuthor.bio || "No biography available."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
