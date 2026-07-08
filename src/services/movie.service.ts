import movies from "../mocks/movies.json";

import { delay } from "./delay";
import { ApiResponse } from "./api";

export interface Movie {
  id: string;
  title: string;
  subtitle: string;
  poster: string;
  rating: number;
  genres: string[];
  duration: string;
}

class MovieService {
  async getTrendingMovies(): Promise<ApiResponse<Movie[]>> {
    await delay(1200);

    return {
      success: true,
      data: movies as Movie[],
      message: "Movies fetched successfully",
    };
  }

  async getMovieById(id: string): Promise<ApiResponse<Movie | null>> {
    await delay(800);

    const movie =
      (movies as Movie[]).find(item => item.id === id) ?? null;

    return {
      success: true,
      data: movie,
      message: "Movie fetched successfully",
    };
  }
}

export default new MovieService();