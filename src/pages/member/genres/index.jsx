import { useEffect, useMemo, useState } from "react";
import { getGenres } from "../../../_services/books";

export default function MemberGenres() {
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchGenres = async () => {
      const response = await getGenres();
      setGenres(response.data ?? []);
    };

    fetchGenres();
  }, []);

  const filteredGenres = useMemo(() => {
    return genres.filter((genre) =>
      genre.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [genres, search]);

  return (
    <section className="p-3 sm:p-5">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Genre Collection
          </h1>

          <p className="text-gray-600 dark:text-gray-400">
            Explore the various categories of books available.
          </p>
        </div>

        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Search genres..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm outline-none transition focus:border-black dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-700 dark:text-gray-400">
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
              {filteredGenres.length > 0 ? (
                filteredGenres.map((genre) => (
                  <tr
                    key={genre.id}
                    className="border-b hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/50"
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-3 font-medium text-gray-900 dark:text-white"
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
                    Genre tidak ditemukan!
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
