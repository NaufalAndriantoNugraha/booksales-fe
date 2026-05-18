export default function UserDashboard() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  return (
    <div className="p-3 min-h-screen">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-black">
            {userInfo?.name || "User"}
          </h1>
          <p className="mt-2 text-xl text-gray-500">{userInfo?.email || "-"}</p>
        </div>
        <div className="border-t border-gray-200 mb-8"></div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-400">
              Username
            </p>
            <h2 className="text-lg text-black">{userInfo?.name || "-"}</h2>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-400">
              Email
            </p>
            <h2 className="text-lg text-black break-all">
              {userInfo?.email || "-"}
            </h2>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-gray-400">
              Role
            </p>

            <h2 className="text-lg text-black first-letter:uppercase">
              {userInfo?.role || "-"}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
