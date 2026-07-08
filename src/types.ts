import { Movie } from "./services/movie.service";

export interface TrendingSectionProps {
  loading: boolean;
  error: string | null;
  movies: Movie[];
  onPressMovie?: (movie: Movie) => void;
}