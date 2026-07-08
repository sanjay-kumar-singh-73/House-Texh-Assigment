export interface DetailHeaderProps {
  title?: string;
  isFavorite?: boolean;
  onBack?: () => void;
  onFavorite?: () => void;
  onShare?: () => void;
}