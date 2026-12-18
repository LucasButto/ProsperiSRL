import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToSection } from "../../utils/scrollTo";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./Header.scss";

const NAV_LINKS = [
  { id: "proyectos", label: "Proyectos" },
  { id: "filosofia", label: "Filosofía" },
  { id: "contacto", label: "Contacto" },
];

// Mientras el header está sobre la foto del hero se ve oscuro en ambos temas;
// al pasarla toma los colores del tema activo.
function useOverHero() {
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: "-76px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return overHero;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const overHero = useOverHero();
  const onPhoto = overHero && !menuOpen;

  const handleNavigate = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`header${onPhoto ? " header--on-photo theme-dark" : ""}`}>
        <div className="header__inner">
          <button
            className="header__logo-btn logo-swap"
            onClick={() => handleNavigate("home")}
            aria-label="PROSPERI — ir al inicio"
          >
            <img
              src="/assets/Logos/prosperi-horizontal-color-light.webp"
              alt="PROSPERI"
              width={413}
              height={80}
              className="header__logo logo-on-dark"
            />
            <img
              src="/assets/Logos/prosperi-horizontal-color-dark.webp"
              alt=""
              aria-hidden="true"
              width={413}
              height={80}
              className="header__logo logo-on-light"
            />
          </button>

          <div className="header__actions">
            <nav className="header__nav">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  className="header__nav-link"
                  onClick={() => handleNavigate(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <ThemeToggle className="header__theme-toggle" />

            <button
              className="header__menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              <span className={`header__menu-icon${menuOpen ? " header__menu-icon--open" : ""}`}>
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="header__mobile-menu"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="header__mobile-link"
                  onClick={() => handleNavigate(link.id)}
                >
                  {link.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

export default Header;
