export default function Dashboard() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  return (
    <div className="p-3 min-h-screen">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-black dark:text-white">
            {userInfo?.name || "Admin"}
          </h1>

          <p className="mt-2 text-xl text-gray-500 dark:text-gray-400">
            {userInfo?.email || "-"}
          </p>
        </div>

        <div className="mb-8 border-t border-gray-200 dark:border-gray-700"></div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-400">
              Username
            </p>

            <h2 className="text-lg text-black dark:text-white">
              {userInfo?.name || "-"}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-400">
              Email
            </p>

            <h2 className="break-all text-lg text-black dark:text-white">
              {userInfo?.email || "-"}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-400">
              Role
            </p>

            <h2 className="text-lg text-black first-letter:uppercase dark:text-white">
              {userInfo?.role || "-"}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
