import "./WhatsAppButton.scss";

// +54 9 3417 20-3797 (Argentina, móvil) en formato internacional para wa.me
const WHATSAPP_NUMBER = "5493417203797";
const WHATSAPP_MESSAGE = "Hola, quisiera hacer una consulta sobre una obra.";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      aria-label="Escribinos por WhatsApp"
      title="Escribinos por WhatsApp"
    >
      {/* Glifo de WhatsApp de Simple Icons (CC0), pintado en blanco. Marca registrada de Meta.
          El círculo verde (#25D366) es CSS. */}
      <img
        src="/assets/Logos/whatsapp.svg"
        alt=""
        width={36}
        height={36}
        className="whatsapp-button__icon"
      />
    </a>
  );
}

export default WhatsAppButton;
