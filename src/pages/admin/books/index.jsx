import { useEffect, useMemo, useState } from "react";
import {
  deleteBook,
  getAuthors,
  getBooks,
  getGenres,
} from "../../../_services/books";
import { Link } from "react-router-dom";

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [openDropDownId, setOpenDropDownId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const [booksData, genresData, authorsData] = await Promise.all([
        getBooks(),
        getGenres(),
        getAuthors(),
      ]);

      setBooks(booksData.data ?? []);
      setGenres(genresData.data);
      setAuthors(authorsData.data);
    };

    fetchData();
  }, []);

  const getGenreName = (id) => {
    const genre = genres.find((genre) => genre.id === id);
    return genre ? genre.name : "Unknown genre";
  };

  const getAuthorName = (id) => {
    const author = authors.find((author) => author.id == id);
    return author ? author.name : "Unknown author";
  };

  const toggleDropDown = (id) => {
    setOpenDropDownId(openDropDownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure want to delete this book?",
    );

    if (confirmDelete) {
      await deleteBook(id);
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  const filteredBooks = useMemo(() => {
    return books.filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [books, search]);

  return (
    <section className="bg-gray-50 p-3 dark:bg-gray-900 sm:p-5">
      <div className="relative overflow-hidden rounded-lg bg-white shadow-md dark:bg-gray-800">
        <div className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Book Management
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage your book collection here.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
            <div className="w-full md:w-80">
              <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition focus:border-black dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />
            </div>

            <Link to={"add"}>
              <button
                type="button"
                className="flex items-center justify-center rounded-lg bg-black px-4 py-3 text-sm font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-800"
              >
                <svg
                  className="mr-2 h-3.5 w-3.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    clipRule="evenodd"
                    fillRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  />
                </svg>
                Add Book
              </button>
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Title
                </th>

                <th scope="col" className="px-4 py-3">
                  Price
                </th>

                <th scope="col" className="px-4 py-3">
                  Stock
                </th>

                <th scope="col" className="px-4 py-3">
                  Cover
                </th>

                <th scope="col" className="px-4 py-3">
                  Genre
                </th>

                <th scope="col" className="px-4 py-3">
                  Author
                </th>

                <th scope="col" className="px-4 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  <tr key={book.id} className="border-b dark:border-gray-700">
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-3 font-medium text-gray-900 dark:text-white"
                    >
                      {book.title}
                    </th>

                    <td className="px-4 py-3">
                      Rp {Number(book.price).toLocaleString("id-ID")}
                    </td>

                    <td className="px-4 py-3">{book.stock}</td>

                    <td className="px-4 py-3">{book.cover_photos}</td>

                    <td className="px-4 py-3">{getGenreName(book.genre_id)}</td>

                    <td className="px-4 py-3">
                      {getAuthorName(book.author_id)}
                    </td>

                    <td className="relative flex items-center justify-end px-4 py-3">
                      <button
                        id={`dropdown-button-${book.id}`}
                        onClick={() => toggleDropDown(book.id)}
                        className="inline-flex items-center rounded-lg p-0.5 text-sm font-medium text-gray-500 hover:text-gray-800 focus:outline-none dark:text-gray-400 dark:hover:text-gray-100"
                        type="button"
                      >
                        <svg
                          className="h-5 w-5"
                          aria-hidden="true"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                        </svg>
                      </button>

                      {openDropDownId === book.id && (
                        <div
                          id="dropdown"
                          className="absolute right-0 top-full z-10 mt-2 w-44 divide-y divide-gray-100 rounded bg-white shadow dark:divide-gray-600 dark:bg-gray-700"
                        >
                          <ul
                            className="py-1 text-sm text-gray-700 dark:text-gray-200"
                            aria-labelledby={`dropdown-button-${book.id}`}
                          >
                            <li>
                              <Link
                                to={`/admin/books/edit/${book.id}`}
                                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                              >
                                Edit
                              </Link>
                            </li>
                          </ul>

                          <div className="py-1">
                            <button
                              onClick={() => handleDelete(book.id)}
                              className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-600 dark:hover:text-white"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    Buku tidak ditemukan!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
