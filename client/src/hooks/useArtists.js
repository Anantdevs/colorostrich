// src/hooks/useArtists.js
import { useQuery } from "@tanstack/react-query";
import { authFetch } from "../lib/authFetch.js";

/**
 * Normalize a single artist object so frontend code can safely assume fields exist.
 * This maps common backend field names to the shape the UI expects and provides defaults.
 */
function normalizeArtist(a = {}) {
  return {
    // canonical ids
    _id: a._id ?? a.id ?? null,
    id: a.id ?? a._id ?? null,

    // display fields
    name: a.name ?? a.fullName ?? a.username ?? "Unknown Artist",
    username:
      a.username ??
      (a.name ? String(a.name).split(" ").join("").toLowerCase() : "unknown"),
    // pick image fields commonly used
    image: a.image ?? a.avatarUrl ?? a.profileImage ?? "/default-avatar.png",
    location: a.location ?? a.city ?? a.locationString ?? "",

    // numeric values with safe defaults
    followers:
      a.followers !== undefined && a.followers !== null
        ? Number(a.followers)
        : 0,
    rating: a.rating !== undefined && a.rating !== null ? Number(a.rating) : 0,
    artworksCount:
      a.artworksCount !== undefined && a.artworksCount !== null
        ? Number(a.artworksCount)
        : 0,
    rank: a.rank !== undefined && a.rank !== null ? Number(a.rank) : 0,

    // category / bio
    category: a.category ?? a.genre ?? "Unknown",
    bio: a.bio ?? a.about ?? "",

    // keep all original properties as well (so nothing is lost)
    original: a,
  };
}

/**
 * Worker that actually fetches artists. React Query will call this.
 * Expects queryKey like ['artists', { page, limit, search, category, sort }]
 */
const fetchArtists = async ({ queryKey }) => {
  const [_key, params] = queryKey;
  const {
    page = 1,
    limit = 12,
    search = "",
    category = "",
    sort = "",
  } = params || {};

  const qs = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search: search || "",
    category: category || "",
    sort: sort || "",
  }).toString();

  // call backend; authFetch attaches Authorization header and API_BASE
  const data = await authFetch(`/api/artists?${qs}`, { method: "GET" });

  // Normalize both array responses and paged-object responses
  if (Array.isArray(data)) {
    const items = data.map(normalizeArtist);
    return { items, total: items.length, page, limit };
  }

  // If backend returned paged object, ensure items exist then normalize
  const rawItems = data.items ?? data ?? [];
  const items = Array.isArray(rawItems) ? rawItems.map(normalizeArtist) : [];
  const total = data.total ?? (rawItems ? rawItems.length : 0);

  return {
    items,
    total,
    page: data.page ?? page,
    limit: data.limit ?? limit,
  };
};

export function useArtists({
  page = 1,
  limit = 12,
  search = "",
  category = "",
  sort = "",
}) {
  return useQuery({
    queryKey: ["artists", { page, limit, search, category, sort }],
    queryFn: fetchArtists,
    keepPreviousData: true,
    staleTime: 1000 * 20,
    retry: 1,
  });
}
