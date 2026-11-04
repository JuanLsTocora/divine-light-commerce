import { useState } from "react";
import { STORE_NAME, whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const [isHovered, setIsHovered] = useState(false);

  const message = `¡Hola! Quisiera más información y asesoría sobre los productos de ${STORE_NAME}.`;
  const url = whatsappUrl(message);

  return (
    <aside
      aria-label="Contacto por WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-5 md:bottom-8 md:right-8 z-50 flex items-center gap-3 select-none group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip / Cartel flotante en escritorio */}
      <div
        className={`hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-lg border border-gold/30 text-xs font-medium text-burgundy transition-all duration-300 transform origin-right ${
          isHovered
            ? "opacity-100 translate-x-0 scale-100"
            : "opacity-0 translate-x-2 scale-95 pointer-events-none"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>¿Tienes dudas? <strong>¡Escríbenos por WhatsApp!</strong></span>
      </div>

      {/* Botón flotante principal */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chatear por WhatsApp con Getsemaní"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-xl hover:shadow-2xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
      >
        {/* Onda de pulso sutil detrás del botón */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none"
          style={{ animationDuration: "3s" }}
        />

        {/* Punto de estado 'En línea' en la esquina */}
        <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white"></span>
        </span>

        {/* Icono oficial de WhatsApp en SVG de alta fidelidad */}
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current drop-shadow-sm transition-transform duration-300 group-hover:rotate-6"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.067-2.029-.485-1.708-.706-2.8-2.454-2.885-2.57-.086-.115-.688-.915-.688-1.746 0-.832.435-1.242.59-1.411.155-.17.34-.213.454-.213.114 0 .228.001.328.006.105.006.246-.04.385.293.144.346.49 1.196.533 1.282.043.086.072.187.014.303-.058.115-.087.187-.172.287-.086.101-.18.225-.258.303-.086.086-.176.18-.076.353.1.172.444.733.953 1.186.656.584 1.209.765 1.382.851.173.086.273.072.374-.043.101-.116.432-.504.547-.677.115-.173.231-.144.388-.086.158.058 1.002.472 1.175.559.173.086.288.13.331.202.043.072.043.418-.101.823z" />
          <path d="M12.04 2c-5.523 0-10 4.477-10 10 0 1.769.459 3.498 1.332 5.025l-1.417 5.178 5.304-1.391c1.474.805 3.136 1.228 4.781 1.228 5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.254c-1.493 0-2.955-.401-4.23-1.161l-.303-.18-3.146.825.84-3.067-.197-.314c-.832-1.324-1.272-2.854-1.272-4.357 0-4.551 3.703-8.254 8.308-8.254 4.551 0 8.254 3.703 8.254 8.254 0 4.551-3.703 8.254-8.206 8.254z" />
        </svg>
      </a>
    </aside>
  );
}
