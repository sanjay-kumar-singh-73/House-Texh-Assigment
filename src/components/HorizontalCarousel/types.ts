import { Movie } from "../../services/movie.service";

export interface HorizontalCarouselProps {
  data: Movie[];
  onPressItem?: (movie: Movie) => void;
}