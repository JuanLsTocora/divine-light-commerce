import { createFileRoute } from "@tanstack/react-router";
import { Ornament } from "@/components/site/Ornament";
import hero from "@/assets/hero.jpg";
import { BackHome } from "@/components/site/BackHome";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nuestra historia · Artículos Religiosos Getsemaní" },
      { name: "description", content: "Más de sesenta años acompañando la fe de miles de familias con artículos religiosos cuidadosamente elaborados." },
      { property: "og:title", content: "Nuestra historia · Artículos Religiosos Getsemaní" },
      { property: "og:description", content: "Una historia de fe, tradición y devoción al servicio de la oración cotidiana." },
      { property: "og:image", content: hero },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="relative h-[60vh] overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy/90 to-burgundy/40" />
        <div className="relative h-full flex items-end max-w-7xl mx-auto px-6 pb-16">
          <div className="text-ivory">
            <p className="text-gold tracking-[0.4em] text-xs uppercase mb-4">Nuestra historia</p>
            <h1 className="font-serif text-5xl md:text-6xl">Una luz que ilumina desde 1962</h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-burgundy">
        <Ornament />
        <p className="mt-10 font-serif text-2xl leading-relaxed text-center text-burgundy/90">
          "La fe necesita lugares donde encontrar reposo, gestos donde encarnarse, objetos que recuerden al alma su destino."
        </p>

        <div className="mt-14 space-y-6 text-foreground/85 leading-relaxed text-lg">
          <p>
            Artículos Religiosos Getsemaní nació en un pequeño taller familiar a las afueras de Toledo, cuando Don Esteban
            Valverde decidió dedicar su oficio de tallista a las imágenes religiosas que su comunidad
            necesitaba. Lo que comenzó como un servicio a la parroquia se convirtió, con los años, en
            una casa reconocida por la finura de sus piezas y por el cuidado puesto en cada detalle.
          </p>
          <p>
            Hoy, tres generaciones después, seguimos eligiendo a mano cada artículo que ofrecemos.
            Trabajamos con artesanos creyentes, con talleres de monjas carmelitas, con orfebres que
            mantienen viva la tradición del repujado y con encuadernadores que aún cosen las Biblias a
            la antigua usanza. Nada en nuestro catálogo es industrial sin alma: todo lleva la huella de
            unas manos que oraron mientras trabajaban.
          </p>
        </div>

        <div className="mt-16 p-10 rounded-lg bg-gradient-warm border border-gold/40 shadow-warm text-center">
          <p className="text-gold tracking-[0.3em] text-xs uppercase mb-3">Nuestra misión</p>
          <p className="font-serif text-2xl text-burgundy leading-relaxed">
            Acompañar la vida espiritual de cada hogar y cada comunidad ofreciendo objetos sagrados
            elaborados con belleza, verdad y devoción.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-8 text-center">
          {[
            { n: "60+", l: "Años de tradición" },
            { n: "1.200", l: "Familias acompañadas cada mes" },
            { n: "40", l: "Artesanos colaboradores" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-serif text-5xl text-gold">{s.n}</div>
              <div className="text-xs uppercase tracking-widest text-burgundy/70 mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    <BackHome />
    </div>
  );
}
