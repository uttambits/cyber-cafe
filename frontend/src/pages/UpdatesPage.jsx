import { useState, useEffect } from "react";
import { updatesAPI } from "../api";
import { getErrorMessage } from "../utils/helpers";
import LoadingSpinner from "../components/common/LoadingSpinner";
import UpdateCard from "../components/user/UpdateCard";
import { Search, Filter, AlertTriangle, Bell } from "lucide-react";

const CATEGORIES = [
  "All",
  "Govt Forms",
  "Jobs",
  "Admit Cards",
  "Results",
  "Services",
  "Impt Notice",
];

export default function UpdatesPage() {
  const [updates, setUpdates] = useState([]);
  const [importantOnes, setImportant] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpdates = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { page, per_page: 12 };
        if (search) params.search = search;
        if (category !== "All") params.category = category;

        const res = await updatesAPI.getAll(params);
        setUpdates(res?.data[0]?.data?.updates);
        setPagination(res?.data[0]?.data?.pagination);

        if (page === 1 && !search && category === "All") {
          const impRes = await updatesAPI.getAll({
            important: true,
            per_page: 5,
          });
          setImportant(impRes?.data[0]?.data.updates);
        }
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchUpdates();
  }, [search, category, page]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };
  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-surface-50 animate-fade-in">
      <div className="max-w-4xl mx-auto text-center py-4 px-4 mt-8">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-500 font-display mb-3">
          Daily Updates
        </h1>
        <p className="section-subtitle">
          Latest notifications, job alerts, results & announcements
        </p>
      </div>

      {importantOnes.length > 0 && (
        <div className=" max-w-6xl mx-auto mt-8 ">
          <div className="flex items-center gap-3 bg-brand-400 text-white py-2 px-4 mx-4 overflow-hidden rounded-xl">
            <span className="flex-shrink-0 flex items-center gap-1.5 font-medium text-sm text-white px-2.5 py-1">
              <AlertTriangle size={12} /> IMPORTANT
            </span>
            <div className="overflow-hidden flex-1">
              <div className="whitespace-nowrap text-sm font-medium animate-[marquee_25s_linear_infinite]">
                {importantOnes.map((u, i) => (
                  <span key={u.id}>
                    {u.title}
                    {i < importantOnes.length - 1 && (
                      <span className="mx-6 opacity-60">•</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400"
            />
            <input
              type="text"
              placeholder="Search updates..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="input pl-10"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter
              size={16}
              className="text-surface-500 self-center flex-shrink-0"
            />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  category === cat
                    ? "bg-brand-500 text-white shadow-brand"
                    : "bg-white border border-surface-200 text-surface-500 hover:border-brand-300"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="card border border-red-300 bg-red-50 text-red-500 text-sm py-4 text-center mt-14 mb-6">
            {error}
          </div>
        )}

        {loading && <LoadingSpinner size="lg" className="py-20" />}

        {!loading && !error && (
          <>
            {updates.length === 0 ? (
              <div className="card text-center py-20 text-surface-400">
                <Bell size={40} className="mx-auto mb-3 opacity-30" />
                <p className="font-medium">No updates found</p>
                <p className="text-sm mt-1">
                  Try a different search or category
                </p>
              </div>
            ) : (
              <>
                <p className="text-light mb-4">
                  {pagination?.total ?? updates.length} update
                  {pagination?.total !== 1 ? "s" : ""} found
                </p>
                <div className="grid grid-cols-1 gap-5">
                  {updates.map((u) => (
                    <UpdateCard key={u.id} update={u} />
                  ))}
                </div>
              </>
            )}

            {pagination && pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  disabled={!pagination.has_prev}
                  onClick={() => setPage((p) => p - 1)}
                  className="btn-secondary text-sm py-1.5 px-4 disabled:opacity-40"
                >
                  ← Prev
                </button>
                <span className="px-4 py-1.5 text-sm text-surface-500 font-medium">
                  {pagination.current_page} / {pagination.pages}
                </span>
                <button
                  disabled={!pagination.has_next}
                  onClick={() => setPage((p) => p + 1)}
                  className="btn-secondary text-sm py-1.5 px-4 disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}
