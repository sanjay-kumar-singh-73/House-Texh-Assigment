import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../redux/store";
import {
  fetchHomeMovies,
  setRefreshing,
} from "../../redux/slices/homeSlice";

export default function useHome() {
  const dispatch = useDispatch<AppDispatch>();

  const {
    movies,
    loading,
    refreshing,
    error,
  } = useSelector((state: RootState) => state.home);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchHomeMovies());
  }, [dispatch]);

  const onRefresh = useCallback(async () => {
    dispatch(setRefreshing(true));

    await dispatch(fetchHomeMovies());

    dispatch(setRefreshing(false));
  }, [dispatch]);

  const filteredMovies = movies.filter(movie =>
    movie.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return {
    loading,
    movies: filteredMovies,
    refreshing,
    error,
    search,
    setSearch,
    onRefresh,
  };
}