import { encodeAssetPath } from "../../utils/encodeAssetPath";
import "./PhilosophySection.scss";

// Foto decorativa en forma de arco (eco del isotipo). Solo desktop.
const ARCH_PHOTO = encodeAssetPath("/assets/Fotos/Revestimientos/Pujato/Foto portada.webp");

const SPECS = [
  { label: "Enfoque", value: "Calidad constructiva" },
  { label: "Escala", value: "Albañilería · Pintura · Revestimientos · Trabajos de Altura" },
  { label: "Ubicación", value: "Rosario y zona" },
];

function PhilosophySection() {
  return (
    <section id="filosofia" className="philosophy">
      <div className="philosophy__container">
        <div className="philosophy__body">
          <p className="philosophy__lead">
            Entendemos la construcción como un acto de{" "}
            <em className="accent-word">precisión</em> y responsabilidad. Cada obra es única y se
            ejecuta con el mismo estándar de calidad, sin atajos.
          </p>

          <div className="philosophy__text">
            <p>
              Trabajamos con materiales de primer nivel, mano de obra calificada y un control de
              obra exhaustivo. El objetivo no es solo entregar una obra, sino un producto que se
              sienta impecable en el tiempo.
            </p>
            <p>
              Combinamos experiencia técnica con una mirada estética contemporánea. Desde
              residencias de alto estándar hasta espacios comerciales y remodelaciones integrales,
              buscamos que cada proyecto eleve la calidad del entorno donde se encuentra.
            </p>
          </div>

          <dl className="philosophy__facts">
            {SPECS.map((spec) => (
              <div key={spec.label} className="philosophy__fact">
                <dt className="kicker">{spec.label}</dt>
                <dd className="philosophy__value">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="philosophy__arch" aria-hidden="true">
          <img
            src={ARCH_PHOTO}
            alt=""
            width={721}
            height={1280}
            loading="lazy"
            decoding="async"
            className="philosophy__arch-img"
          />
        </figure>
      </div>
    </section>
  );
}

export default PhilosophySection;
