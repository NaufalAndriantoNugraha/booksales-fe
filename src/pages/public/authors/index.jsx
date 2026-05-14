import { useEffect, useState } from "react";
import { getAuthors } from "../../../_services/books";
import { STORAGE } from "../../../_api";

export default function PublicAuthors() {
  const [authors, setAuthors] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const authorsData = await getAuthors();
      setAuthors(authorsData.data ?? []);
    };
    fetchData();
  }, []);

  return (
    <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12 min-h-screen relative">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Our Authors
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Discover the brilliant minds behind our collection of books.
          </p>
        </div>
        <div className="mb-4 grid gap-6 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
          {authors.length > 0 ? (
            authors.map((author) => (
              <div
                key={author.id}
                onClick={() => setSelectedAuthor(author)}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 cursor-pointer"
              >
                <div className="mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-red-50 dark:border-gray-700 transition-transform duration-300 group-hover:scale-105">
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
                <div className="mt-6 text-center flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {author.name}
                  </h3>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No authors found!
            </p>
          )}
        </div>
      </div>

      {/* Modal Popup */}
      {selectedAuthor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 transition-opacity" onClick={() => setSelectedAuthor(null)}>
          <div 
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800 transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedAuthor(null)}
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
              <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-red-50 dark:border-gray-700 mb-4">
                <img
                  className="h-full w-full object-cover"
                  src={
                    selectedAuthor.photo
                      ? `${STORAGE}/authors/${selectedAuthor.photo}`
                      : "https://ui-avatars.com/api/?name=" + selectedAuthor.name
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
              <div className="max-h-64 w-full overflow-y-auto text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-left">
                <p className="whitespace-pre-wrap">{selectedAuthor.bio || "No biography available."}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
