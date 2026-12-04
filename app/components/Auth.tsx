export interface AuthProps {
  navigate: (r: { name: string; id?: string }) => void;
  onLogin: (user: { name: string } | null) => void;
}

export function Auth({ navigate, onLogin }: AuthProps) {
  return null;
}
