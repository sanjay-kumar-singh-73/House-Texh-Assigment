export interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showNotification?: boolean;
  showAvatar?: boolean;
  avatarUrl?: string;
  onPressNotification?: () => void;
  onPressAvatar?: () => void;
}