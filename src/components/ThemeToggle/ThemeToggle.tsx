import { useTheme } from "../../theme/useTheme";
import "./ThemeToggle.scss";

interface ThemeToggleProps {
  className?: string;
}

// Switch: sol a la izquierda (claro), luna a la derecha (oscuro). La perilla
// se desliza hasta el tema activo y lleva su ícono.
function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Tema oscuro"
      title={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      className={`theme-toggle${isDark ? " theme-toggle--dark" : ""} ${className}`.trim()}
      onClick={toggleTheme}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <svg className="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" />
        </svg>
        <svg className="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24">
          <path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z" />
        </svg>
        <span className="theme-toggle__thumb" />
      </span>
    </button>
  );
}

export default ThemeToggle;
