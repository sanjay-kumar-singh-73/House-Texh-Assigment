export type MovieCardVariant =
  | "small"
  | "medium"
  | "large";

export interface MovieCardProps {
  id: string;
  title: string;
  subtitle: string;
  poster: string;
  rating: number;
  duration: string;
  variant?: MovieCardVariant;
  onPress?: () => void;
}