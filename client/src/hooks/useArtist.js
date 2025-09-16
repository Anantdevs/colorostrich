import { useQuery } from "@tanstack/react-query";
import { authFetch } from "../lib/authFetch";

const fetchArtists = async ({ queryKey }) => {
  //artist ,id
  console.log("fetchartist fun is working");
  const [, id] = queryKey;
  if (!id) throw new Error("No artist id provided");
  const data = await authFetch(`/api/artists/${id}`, {
    method: "GET",
  });
  console.log(data);

  return data;
};

export function useArtist(id) {
  console.log(id);
  return useQuery({
    queryKey: ["artist", id],
    queryFn: fetchArtists,
    enabled: !!id,
    staleTime: 1000 * 30,
    retry: 1,
  });
}
