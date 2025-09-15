import { useAuthContext } from "../contexts/AuthContext";

export default function useUserRole() {
  const { role, loading } = useAuthContext();
  return { role, loaded: !loading };
}
