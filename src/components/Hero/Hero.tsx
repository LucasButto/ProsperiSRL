import { useState } from "react";
import { motion } from "framer-motion";
import { scrollToSection } from "../../utils/scrollTo";
import { HERO_LQIP, HERO_SRC } from "../../config/heroImage";
import "./Hero.scss";

function Hero() {
  const [loaded, setLoaded] = useState(false);

  // El hero va sobre foto oscura en ambos temas: .theme-dark fija sus tokens.
  return (
    <section id="home" className="hero theme-dark">
      <div className="hero__backdrop">
        <div className="hero__backdrop-media">
          <div
            className="hero__backdrop-lqip"
            style={{ backgroundImage: `url("${HERO_LQIP}")` }}
          />
          <img
            src={HERO_SRC}
            alt=""
            fetchPriority="high"
            decoding="async"
            // A cached image can finish before React attaches onLoad, which would
            // otherwise leave it stuck at opacity 0 over the placeholder.
            ref={(node) => {
              if (node?.complete) setLoaded(true);
            }}
            onLoad={() => setLoaded(true)}
            className={`hero__backdrop-img${loaded ? " hero__backdrop-img--loaded" : ""}`}
          />
        </div>
        <div className="hero__backdrop-overlay" />
      </div>

      <div className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="hero__logo-wrap"
        >
          <picture>
            <source
              media="(max-width: 639px)"
              srcSet="/assets/Logos/prosperi-sc-vertical-color-light.webp"
              width={720}
              height={346}
            />
            <img
              src="/assets/Logos/prosperi-sc-horizontal-color-light.webp"
              alt="PROSPERI — soluciones constructivas"
              width={1240}
              height={240}
              className="hero__logo"
            />
          </picture>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="hero__headline"
        >
          Cada obra, un <em className="accent-word">estándar</em> propio.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="hero__cta-wrap"
        >
          <button
            className="btn-primary hero__cta"
            onClick={() => scrollToSection("proyectos")}
          >
            <span className="hero__cta-label">Ver proyectos</span>
            <span className="btn-primary__arrow" aria-hidden="true">→</span>
            <span className="hero__cta-down" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M9 2v14M3.5 10.5 9 16l5.5-5.5" />
              </svg>
            </span>
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="hero__scroll"
      >
        <span />
      </motion.div>
    </section>
  );
}

export default Hero;
