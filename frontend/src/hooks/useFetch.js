import { useQuery } from "@tanstack/react-query";
import { fetcher } from "../api/client";

export const useFetch = (key, url) => {
  return useQuery([key, url], () => fetcher(url), {
    staleTime: 1000 * 60 * 2,
  });
};
