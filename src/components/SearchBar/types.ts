export interface SearchBarProps {
  value: string;
  placeholder?: string;
  onChangeText: (text: string) => void;
  onPressFilter?: () => void;
  onSubmitEditing?: () => void;
}