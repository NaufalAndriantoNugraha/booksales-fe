import { useEffect, useState } from "react";
import { getPublicBooks, getPublicGenres } from "../../../_services/books";
import { Link } from "react-router-dom";
import { STORAGE } from "../../../_api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [booksData, genresData] = await Promise.all([
        getPublicBooks(),
        getPublicGenres(),
      ]);
      setBooks(booksData.data?.slice(0, 10) || []);
      setGenres(genresData.data || []);
    };
    fetchData();
  }, []);

  const getGenreName = (id) => {
    const genre = genres.find((g) => g.id === id);
    return genre ? genre.name : "Genre";
  };

  return (
    <section className="bg-gray-50 py-4 antialiased dark:bg-gray-900 md:py-8 min-h-screen">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
          {books.length > 0 ? (
            books.map((book) => (
              <div
                key={book.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
              >
                <Link to={`show/${book.id}`} className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={`${STORAGE}/books/${book.cover_photos}`}
                    alt={book.title}
                    onError={(e) => {
                      e.target.src =
                        "https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front.svg";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/5 transition-colors group-hover:bg-black/0" />
                </Link>
                
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2">
                    <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                      {getGenreName(book.genre_id)}
                    </span>
                  </div>
                  
                  <Link
                    to={`show/${book.id}`}
                    className="mb-3 flex-1 text-lg font-bold leading-tight text-gray-900 transition-colors hover:text-black dark:text-white dark:hover:text-gray-300"
                  >
                    <span className="line-clamp-2">{book.title}</span>
                  </Link>
                  
                  <div className="flex items-center justify-between gap-2 border-t border-gray-50 pt-4 dark:border-gray-700">
                    <p className="text-xl font-black text-gray-900 dark:text-white">
                      {`Rp ${Number(book.price).toLocaleString("id-ID")}`}
                    </p>
                    <Link
                      to={`show/${book.id}`}
                      className="inline-flex h-9 items-center justify-center rounded-lg bg-black px-4 text-sm font-bold text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300"
                    >
                      Detail
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No books found!</p>
          )}
        </div>
      </div>
    </section>
  );
}
