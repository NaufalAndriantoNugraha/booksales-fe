export default function Dashboard() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Welcome back, {userInfo?.name || "Admin"}!</p>
      </div>

      <div className="max-w-2xl">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white flex items-center">
            <svg className="w-5 h-5 mr-2 text-black" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            Admin Profile
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-700">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{userInfo?.name || "-"}</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-700">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{userInfo?.email || "-"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</span>
              <span className="inline-flex items-center rounded-full bg-black px-2.5 py-0.5 text-xs font-bold text-white uppercase tracking-wider">
                {userInfo?.role || "Admin"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

