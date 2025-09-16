// src/hooks/useArtistProjects.js
import { useQuery } from "@tanstack/react-query";
import { authFetch } from "../lib/authFetch.js";
import { API_BASE } from "../lib/apiBase";

const fetchArtistProjects = async ({ queryKey }) => {
  // queryKey = ['artistProjects', { id, page, limit }]
  const [, { id, page = 1, limit = 12 } = {}] = queryKey;
  if (!id) throw new Error("No artist id provided");
  const qs = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  }).toString();
  const data = await authFetch(`/api/artists/${id}/projects?${qs}`, {
    method: "GET",
  });
  console.log(data);

  // normalize like useArtists: accept array or paged result
  if (Array.isArray(data)) {
    return { items: data, total: data.length, page, limit };
  }
  return {
    items: data.items ?? data ?? [],
    total: data.total ?? (Array.isArray(data.items) ? data.items.length : 0),
    page: data.page ?? page,
    limit: data.limit ?? limit,
  };
};

export function useArtistProjects(id, page = 1, limit = 12) {
  return useQuery({
    queryKey: ["artistProjects", { id, page, limit }],
    queryFn: fetchArtistProjects,
    enabled: !!id,
    keepPreviousData: true,
    staleTime: 1000 * 20,
    retry: 1,
  });
}
