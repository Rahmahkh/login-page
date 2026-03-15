import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";

const CARDS = [
  { icon: "📁", title: "My Projects", value: "12" },
  { icon: "✅", title: "Tasks Done", value: "48" },
  { icon: "🔔", title: "Notifications", value: "3" },
  { icon: "⭐", title: "Favorites", value: "7" },
];

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.welcome}>
            Welcome back, <span>{user?.name || user?.email}</span> 👋
          </h1>
          <p className={styles.date}>{new Date().toDateString()}</p>
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className={styles.grid}>
        {CARDS.map((card) => (
          <div className={styles.card} key={card.title}>
            <div className={styles.cardIcon}>{card.icon}</div>
            <div className={styles.cardValue}>{card.value}</div>
            <div className={styles.cardTitle}>{card.title}</div>
          </div>
        ))}
      </section>

      <section className={styles.activity}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        <ul className={styles.activityList}>
          <li>🟢 Logged in successfully</li>
          <li>📝 Account created</li>
          <li>🔐 Password saved securely</li>
        </ul>
      </section>
    </div>
  );
}
