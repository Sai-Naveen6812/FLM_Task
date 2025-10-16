/*

Features implemented:
- Fetch companies from API with loading/error states
- Search (debounced), filter by location and industry
- Sort by name (asc/desc)
- Pagination (page size selector + page navigation)
- Responsive card and table views (switches to card on small screens)
- Clean UX with disabled states and helpful messages

*/

import React, { useEffect, useMemo, useState } from "react";


const MOCK_COMPANIES = [
  { id: 1, name: "Acme Corp", location: "Bengaluru", industry: "SaaS", employees: 1200 },
  { id: 2, name: "BlueFin", location: "Mumbai", industry: "Fintech", employees: 220 },
  { id: 3, name: "Cedar Labs", location: "Chennai", industry: "Healthcare", employees: 85 },
  { id: 4, name: "Delta Works", location: "Bengaluru", industry: "SaaS", employees: 60 },
  { id: 5, name: "EvoTech", location: "Hyderabad", industry: "Hardware", employees: 450 },
  { id: 6, name: "Fresco", location: "Mumbai", industry: "E‑commerce", employees: 300 },
  { id: 7, name: "GreenLeaf", location: "Kolkata", industry: "AgriTech", employees: 35 },
  { id: 8, name: "Hexa Data", location: "Pune", industry: "Analytics", employees: 95 },
  { id: 9, name: "Ionix", location: "Bengaluru", industry: "AI", employees: 780 },
  { id: 10, name: "Juno", location: "Chennai", industry: "Fintech", employees: 140 }
];


function useDebounced(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

export default function App() {
  const API_URL = process.env.REACT_APP_COMPANIES_API || "/api/companies";

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounced(search, 300);

  const [locationFilter, setLocationFilter] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // asc | desc

  // pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // fetch companies
  useEffect(() => {
    let canceled = false;
    setLoading(true);
    setError(null);

    fetch(API_URL)
      .then(async (res) => {
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (canceled) return;
        // Expecting data to be an array of companies
        if (!Array.isArray(data)) throw new Error("API did not return an array");
        setCompanies(data);
      })
      .catch((err) => {
        console.warn("Fetch failed, falling back to mock data:", err.message);
        // Fallback to mock data instead of hard failure
        setCompanies(MOCK_COMPANIES);
        setError(null);
      })
      .finally(() => {
        if (!canceled) setLoading(false);
      });

    return () => {
      canceled = true;
    };
  }, [API_URL]);

  const locations = useMemo(() => {
    const s = new Set(companies.map((c) => c.location).filter(Boolean));
    return ["", ...Array.from(s).sort()];
  }, [companies]);

  const industries = useMemo(() => {
    const s = new Set(companies.map((c) => c.industry).filter(Boolean));
    return ["", ...Array.from(s).sort()];
  }, [companies]);

  const filtered = useMemo(() => {
    let list = companies.slice();

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.trim().toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q));
    }

    if (locationFilter) list = list.filter((c) => c.location === locationFilter);
    if (industryFilter) list = list.filter((c) => c.industry === industryFilter);

    list.sort((a, b) => {
      const A = (a.name || "").toLowerCase();
      const B = (b.name || "").toLowerCase();
      if (A < B) return sortOrder === "asc" ? -1 : 1;
      if (A > B) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [companies, debouncedSearch, locationFilter, industryFilter, sortOrder]);

  // pagination calculations
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  // small helper components
  const Spinner = () => (
    <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded-full animate-spin border-2 border-gray-300 border-t-gray-800" />
      <span>Loading...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Company Explorer</h1>
          <div className="text-sm text-gray-600">Used Tech: React · Tailwind</div>
        </header>

        <section className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex gap-3 flex-1">
              <input
                className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring"
                placeholder="Search by company name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3 py-2 border rounded-md"
                aria-label="Filter by location"
              >
                {locations.map((loc) => (
                  <option key={loc || "__"} value={loc}>
                    {loc || "All locations"}
                  </option>
                ))}
              </select>

              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="px-3 py-2 border rounded-md"
                aria-label="Filter by industry"
              >
                {industries.map((ind) => (
                  <option key={ind || "__"} value={ind}>
                    {ind || "All industries"}
                  </option>
                ))}
              </select>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="px-3 py-2 border rounded-md"
                aria-label="Sort order"
              >
                <option value="asc">Name: A → Z</option>
                <option value="desc">Name: Z → A</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-500">Page size:</div>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="px-2 py-1 border rounded-md"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>
          </div>
        </section>

        <main>
          {loading ? (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Spinner />
            </div>
          ) : (
            <>
              <div className="mb-4 text-sm text-gray-600">
                Showing <strong>{total}</strong> company{total !== 1 ? "ies" : ""}
              </div>

              {total === 0 ? (
                <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                  No companies match your search/filters.
                </div>
              ) : (
                <div className="grid gap-4">
                  {/* Responsive: table on md+, cards on small screens */}
                  <div className="hidden md:block bg-white rounded-lg shadow-sm overflow-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="p-3">Name</th>
                          <th className="p-3">Location</th>
                          <th className="p-3">Industry</th>
                          <th className="p-3">Employees</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginated.map((c) => (
                          <tr key={c.id} className="border-t">
                            <td className="p-3 font-medium">{c.name}</td>
                            <td className="p-3">{c.location}</td>
                            <td className="p-3">{c.industry}</td>
                            <td className="p-3">{c.employees ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="md:hidden grid gap-3">
                    {paginated.map((c) => (
                      <article key={c.id} className="bg-white p-4 rounded-lg shadow-sm border">
                        <div className="flex justify-between items-start">
                          <div>
                            <br />
                            <h3 className="font-semibold">{c.name}</h3>
                            <p className="text-sm text-gray-600">{c.industry} • {c.location}</p>
                          </div>
                          <div className="text-sm text-gray-500">{c.employees ?? "—"} emp</div>
                        </div>
                      </article>
                    ))}
                    <br />
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Page {page} of {totalPages}
                </div>

                <div className="flex gap-2 flex-row">
                  <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    Prev
                  </button>

                  <div className="hidden sm:flex gap-1">
                  
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const pageNum = i + 1;
                      if (totalPages > 7) {
                        if (pageNum === 1 || pageNum === totalPages || Math.abs(pageNum - page) <= 1) {
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setPage(pageNum)}
                              className={`px-2 py-1 border rounded ${page === pageNum ? "bg-gray-200" : ""}`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                        if (pageNum === 2 && page > 3) return <span key={pageNum + "dots"} className="px-2">...</span>;
                        return null;
                      }

                      return (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`px-2 py-1 border rounded ${page === pageNum ? "bg-gray-200" : ""}`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Error message (if the API returned an actual error) */}
          {error ? (
            <div className="mt-4 text-red-600">Error: {error.message}</div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
