import Image from "next/image"
import Link from "next/link"
import { ArrowRight, RotateCcw, ShieldCheck, Truck, Zap } from "lucide-react"
import { ENTREGA_EN_LINEA } from "@/lib/entrega"
import { PRICE_TIERS, UNIT_PRICE, tierSavings } from "@/lib/pricing"

/**
 * Portada del inicio (7-nov-2026, como la de Bienestar by Cliché): foto real
 * de los frascos y el mensaje en texto HTML, en lugar de los banners del panel
 * con fotos generadas. En celular va la foto primero y debajo el título y los
 * botones; en escritorio, mitad y mitad.
 */
export function PortadaCliche() {
  return (
    <section className="portada-cl" aria-labelledby="portada-titulo">
      <div className="portada-cl-foto">
        <Image src="/images/landing/kit-aromas-cliche.jpg" alt="Cuatro aromas Cliché en spray de 250 ml: Eternamente Índigo, Brillos de Seda, Calor de Lana y Sello de Dios" fill priority sizes="(max-width:820px) 100vw, 50vw" />
      </div>
      <div className="portada-cl-texto">
        <span className="portada-cl-eyebrow">Para marcas, tiendas y hogares · Hechos en Colombia</span>
        <h1 id="portada-titulo">El aroma de tu marca, en spray de 250 ml</h1>
        <p>Para tu local, tus prendas y cada pedido que despachas, y también para tu casa. 25 aromas en 5 familias.</p>
        <p className="portada-cl-formato"><b>${UNIT_PRICE.toLocaleString("es-CO")}</b><span>el frasco de 250 ml · envío gratis</span></p>
        <div className="portada-cl-botones">
          <Link className="portada-cl-btn is-primario" href="/empresas">Para mi marca</Link>
          <Link className="portada-cl-btn" href="/catalogo">Ver aromas</Link>
        </div>
        <small className="portada-cl-nota">Cotización por volumen y aroma exclusivo para tu marca</small>
      </div>
    </section>
  )
}

const PARA_QUE = [
  { titulo: "Para tu tienda o marca", texto: "Un aroma propio para tu local, tus empaques y cada prenda que vendes.", foto: "/images/segments/femeninas.jpg", href: "/empresas" },
  { titulo: "Para tu casa", texto: "La sala, el baño, el estudio o el cuarto: que todo huela a cuidado.", foto: "/images/segments/hogar.jpg", href: "/catalogo?categoria=hogar" },
  { titulo: "Para tu ropa", texto: "Prendas, sábanas y clósets con un aroma que se queda.", foto: "/images/category-ropa.png", href: "/catalogo?categoria=ropa" },
  { titulo: "Para regalar", texto: "Arma tu kit x3, x4 o x6 con los aromas que quieras.", foto: "/images/segments/accesorios.jpg", href: "/arma-tu-kit" },
]

/** "¿Para qué lo buscas?": cuatro mosaicos grandes, como "Elige por momento" de Bienestar. */
export function ParaQueCliche() {
  return (
    <section className="paraque-cl" aria-labelledby="paraque-titulo">
      <div className="paraque-cl-cabeza">
        <span className="portada-cl-eyebrow">Elige por uso</span>
        <h2 id="paraque-titulo">¿Para qué lo buscas?</h2>
      </div>
      <div className="paraque-cl-grid">
        {PARA_QUE.map((m) => (
          <Link key={m.titulo} className="paraque-cl-mosaico" href={m.href}>
            <Image src={m.foto} alt="" fill sizes="(max-width:820px) 50vw, 25vw" />
            <span className="paraque-cl-texto">
              <b>{m.titulo}</b>
              <small>{m.texto}</small>
            </span>
            <span className="paraque-cl-flecha" aria-hidden="true"><ArrowRight size={16} /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/**
 * Kits con el precio real de cada uno y lo que se ahorra frente a comprar
 * por unidad (sin precios tachados). Lleva a "Arma tu kit", donde se eligen
 * los aromas.
 */
export function KitsCliche() {
  const kits = PRICE_TIERS.filter((t) => t.units > 1)
  return (
    <section className="kits-cl" aria-labelledby="kits-titulo">
      <div className="kits-cl-cabeza">
        <span className="portada-cl-eyebrow">Arma tu kit</span>
        <h2 id="kits-titulo">Mezcla los aromas que quieras y ahorra</h2>
        <p>Elige 3, 4 o 6 frascos de 250 ml, del mismo aroma o combinados: para surtir tu tienda o para regalar. Llega en una sola caja.</p>
      </div>
      <div className="kits-cl-grid">
        {kits.map((t) => (
          <Link key={t.id} href="/arma-tu-kit" className={`kits-cl-kit${t.badge === "Recomendado" ? " is-destacado" : ""}`}>
            {t.badge && <span className="kits-cl-cinta">{t.badge}</span>}
            <b>{t.label}</b>
            <strong>${t.price.toLocaleString("es-CO")}</strong>
            <small>${Math.round(t.price / t.units).toLocaleString("es-CO")} c/u · ahorras ${tierSavings(t).toLocaleString("es-CO")}</small>
            <span className="kits-cl-cta">Elegir aromas <ArrowRight size={14} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

/** Garantías en una sola fila (reemplaza las cuatro pantallas fijas). */
export function GarantiasCliche() {
  const items = [
    { Icono: Zap, titulo: `Llega en ${ENTREGA_EN_LINEA}`, texto: "Desde Medellín a toda Colombia." },
    { Icono: Truck, titulo: "Envío gratis", texto: "A toda Colombia, en todos los aromas." },
    { Icono: RotateCcw, titulo: "Garantía de 30 días", texto: "Para cambios y devoluciones." },
    { Icono: ShieldCheck, titulo: "Pagas al recibir", texto: "En efectivo cuando llega, o en línea con tarjeta, PSE o Nequi." },
  ]
  return (
    <section className="garantias-cl" aria-label="Garantías de Cliché">
      <ul>
        {items.map(({ Icono, titulo, texto }) => (
          <li key={titulo}><Icono size={22} aria-hidden="true" /><b>{titulo}</b><small>{texto}</small></li>
        ))}
      </ul>
    </section>
  )
}
