import { useEffect, useState } from "react";
import { getGenres } from "../../../_services/books";

export default function MemberGenres() {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchGenres = async () => {
      const response = await getGenres();
      setGenres(response.data ?? []);
    };
    fetchGenres();
  }, []);

  return (
    <>
      <section className="p-3 sm:p-5">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Genre Collection
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Explore the various categories of books available.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 relative shadow-md rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Nama Genre
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Deskripsi
                  </th>
                </tr>
              </thead>
              <tbody>
                {genres.length > 0 ? (
                  genres.map((genre) => (
                    <tr
                      key={genre.id}
                      className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                    >
                      <th
                        scope="row"
                        className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                        {genre.name}
                      </th>
                      <td className="px-4 py-3 text-sm">
                        {genre.description || "Tidak ada deskripsi."}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="2"
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      Data genre tidak ditemukan!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
