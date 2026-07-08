import { Movie } from "../../services/movie.service";

export interface MovieSectionProps {
  title: string;
  movies: Movie[];
  loading: boolean;
  error: string | null;
  onPressMovie?: (movie: Movie) => void;
}