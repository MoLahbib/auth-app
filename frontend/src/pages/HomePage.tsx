import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
export default function HomePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  async function handleLogout() {
    await logout();
    navigate("/login");
  }
  return (
    <main>
      <h1>Hallo, {user?.name}!</h1>
      <p>Du bist angemeldet als {user?.email}.</p>
      <button onClick={handleLogout}>Abmelden</button>
    </main>
  );
}
