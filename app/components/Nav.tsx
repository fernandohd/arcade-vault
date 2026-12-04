export interface NavProps {
  route: { name: string; id?: string };
  navigate: (r: { name: string; id?: string }) => void;
  user: { name: string } | null;
  onSignOut: () => void;
}

export function Nav({ route, navigate, user, onSignOut }: NavProps) {
  return null;
}
