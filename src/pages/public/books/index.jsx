import { useEffect, useState } from "react";
import { getPublicBooks } from "../../../_services/books";
import { Link } from "react-router-dom";
import { STORAGE } from "../../../_api";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const booksData = await getPublicBooks();
      setBooks(booksData.data);
    };
    fetchData();
  }, []);

  return (
    <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
          {books.length > 0 ? (
            books.map((book) => (
              <div
                key={book.id}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="h-56 w-full">
                  <img
                    className="mx-auto h-full object-cover"
                    src={`${STORAGE}/books/${book.cover_photos}`}
                    alt={book.title}
                    onError={(e) => {
                      e.target.src =
                        "https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front.svg";
                    }}
                  />
                </div>
                <div className="pt-6">
                  <Link
                    to={`show/${book.id}`}
                    className="text-lg font-semibold leading-tight text-gray-900 hover:underline dark:text-white"
                  >
                    {book.title}
                  </Link>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <p className="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white">
                      {`Rp ${Number(book.price).toLocaleString("id-ID")}`}
                    </p>
                    <Link
                      to={`show/${book.id}`}
                      className="inline-flex items-center rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-300"
                    >
                      View Detail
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
