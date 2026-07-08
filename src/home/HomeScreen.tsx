import React from "react";

import {
    RefreshControl,
    ScrollView,
} from "react-native";

import ScreenWrapper from "../common/ScreenWrapper";

import AppHeader from "../components/AppHeader";

import SearchBar from "../components/SearchBar";

import HeroBanner from "../components/HeroBanner";

import SectionTitle from "../components/SectionTitle";

import HorizontalCarousel from "../components/HorizontalCarousel";

import MovieSkeleton from "../components/MovieSkeleton";

import useHome from "./useHome";

export default function HomeScreen() {

    const {

        loading,

        movies,

        refreshing,

        onRefresh,

    } = useHome();

    return (

        <ScreenWrapper>

            <ScrollView

                showsVerticalScrollIndicator={false}

                refreshControl={

                    <RefreshControl

                        refreshing={refreshing}

                        onRefresh={onRefresh}

                    />

                }

            >

                <AppHeader />

                <SearchBar

                    value=""

                    onChangeText={() => { }}

                />

                <HeroBanner

                    data={movies}

                />

                <SectionTitle

                    title="Trending"

                />

                {

                    loading ?

                        <MovieSkeleton />

                        :

                        <HorizontalCarousel

                            data={movies}

                        />

                }

                <SectionTitle

                    title="Popular"

                />

                {

                    loading ?

                        <MovieSkeleton />

                        :

                        <HorizontalCarousel

                            data={movies}

                        />

                }

                <SectionTitle

                    title="Continue Watching"

                />

                {

                    loading ?

                        <MovieSkeleton />

                        :

                        <HorizontalCarousel

                            data={movies}

                        />

                }

            </ScrollView>

        </ScreenWrapper>

    );

}