import { useEffect, useCallback } from "react";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import {
    fetchHomeMovies,
    setRefreshing,
} from "../redux/slices/homeSlice";

import { RootState } from "../redux/store";

export default function useHome() {

    const dispatch = useDispatch<any>();

    const {

        loading,

        movies,

        refreshing,

        error,

    } = useSelector(

        (state: RootState) => state.home

    );

    useEffect(() => {

        dispatch(fetchHomeMovies());

    }, []);

    const onRefresh = useCallback(async () => {

        dispatch(setRefreshing(true));

        await dispatch(fetchHomeMovies());

        dispatch(setRefreshing(false));

    }, []);

    return {

        loading,

        movies,

        error,

        refreshing,

        onRefresh,

    };

}