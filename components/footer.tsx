"use client"

import Link from "next/link"
import { Instagram, MessageCircle, Mail } from "lucide-react"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/>
    </svg>
  )
}

const footerLinks = {
  productos: [
    { name: "Todos los aromas", href: "/catalogo" },
    { name: "Arma tu kit", href: "/arma-tu-kit" },
    { name: "Colección de Navidad", href: "/productos/coleccion-navidad" },
    { name: "Aroma Agua", href: "/productos/aroma-agua" },
    { name: "Para marcas", href: "/empresas" },
  ],
  empresa: [
    { name: "Nuestra Historia", href: "/nosotros" },
    { name: "Blog", href: "/blog" },
    { name: "Marcas aliadas", href: "/empresas" },
    { name: "Crea el aroma de tu marca", href: "/empresas#cotizar" },
    { name: "Distribuidores", href: "https://wa.me/573223745187?text=Hola!+Quiero+info+sobre+distribuidores" },
    // Backlink cruzado con la tienda hermana (SEO: ambas marcas se refuerzan)
    { name: "Bienestar by Cliché", href: "https://www.bienestarbycliche.com" },
  ],
  soporte: [
    { name: "WhatsApp: +57 322 374 5187", href: "https://wa.me/573223745187" },
    { name: "monica@clichecolombia.com", href: "mailto:monica@clichecolombia.com" },
    { name: "Seguimiento de pedido", href: "/pedido" },
    { name: "Preguntas Frecuentes", href: "/#preguntas" },
    { name: "Envíos y Devoluciones", href: "/terminos#envios" },
    { name: "Guía de Aromas", href: "/catalogo" },
  ],
  legal: [
    { name: "Términos y Condiciones", href: "/terminos" },
    { name: "Política de Privacidad", href: "/privacidad" },
    { name: "Política de Cookies", href: "/cookies" },
  ],
}

const socialLinks = [
  { name: "Instagram", icon: Instagram,    href: "https://www.instagram.com/clichearomasoficial" },
  { name: "TikTok",    icon: TikTokIcon,   href: "https://www.tiktok.com/@clichearomasoficial" },
  { name: "WhatsApp",  icon: MessageCircle, href: "https://wa.me/573223745187?text=Hola!+Vi+sus+productos+y+quiero+más+información" },
  { name: "Email",     icon: Mail,         href: "mailto:monica@clichecolombia.com" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand column */}
            <div className="col-span-2">
              <Link href="/" className="mb-6 inline-flex" aria-label="Cliché — Inicio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo-cliche.png"
                  alt="Cliché — Marketing Olfativo"
                  className="h-20 w-auto object-contain"
                />
              </Link>
              <p className="text-background/70 text-sm leading-relaxed mb-6 max-w-xs">
                Creamos experiencias sensoriales únicas que transforman espacios y evocan emociones. Aromas artesanales con alma colombiana.
              </p>
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Products column */}
            <div>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-background mb-4">
                Productos
              </h4>
              <ul className="space-y-3">
                {footerLinks.productos.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company column */}
            <div>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-background mb-4">
                Empresa
              </h4>
              <ul className="space-y-3">
                {footerLinks.empresa.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support column */}
            <div>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-background mb-4">
                Soporte
              </h4>
              <ul className="space-y-3">
                {footerLinks.soporte.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal column */}
            <div>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-background mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/60">
              {/* Identificación del vendedor (art. 50 lit. b Ley 1480): razón social y
                  NIT verificados en el RUES (matrícula 68456412, CC Medellín). */}
              © 2026 Cliché S.A.S. · NIT 901.432.536-8 · Calle 5A # 43B-25, Local 101, Medellín, Colombia · Todos los derechos reservados.
              {/* Crédito discreto del desarrollador, en la misma línea (16-nov-2026). */}
              <span className="text-background/35"> · </span>
              <a
                href="https://kickuptech.com"
                target="_blank"
                rel="noopener"
                className="whitespace-nowrap text-xs text-background/35 transition-colors hover:text-background/70"
              >
                Desarrollado por KickUp Technologies
              </a>
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
              {/* Visa */}
              <svg viewBox="0 0 60 20" className="h-5 opacity-70" aria-label="Visa" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="18" fontFamily="Arial, Helvetica, sans-serif" fontSize="20" fontWeight="900" fontStyle="italic" fill="#FAF8F5" letterSpacing="-0.5">VISA</text>
              </svg>
              {/* Mastercard */}
              <svg viewBox="0 0 48 30" className="h-6 opacity-70" aria-label="Mastercard" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="15" r="12" fill="#EB001B"/>
                <circle cx="30" cy="15" r="12" fill="#F79E1B"/>
                <path d="M24 5.8a12 12 0 0 1 0 18.4A12 12 0 0 1 24 5.8z" fill="#FF5F00"/>
              </svg>
              {/* Nequi */}
              <svg viewBox="0 0 64 26" className="h-6 opacity-70" aria-label="Nequi" xmlns="http://www.w3.org/2000/svg">
                <rect width="64" height="26" rx="5" fill="#6B21A8"/>
                <text x="32" y="18" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fontWeight="700" fill="white" textAnchor="middle">nequi</text>
              </svg>
              {/* PSE */}
              <svg viewBox="0 0 52 26" className="h-6 opacity-70" aria-label="PSE" xmlns="http://www.w3.org/2000/svg">
                <rect width="52" height="26" rx="5" fill="#005DA4"/>
                <text x="26" y="18" fontFamily="Arial, Helvetica, sans-serif" fontSize="13" fontWeight="900" fill="white" textAnchor="middle">PSE</text>
              </svg>
              <span className="text-xs text-background/40 ml-2">Pagos seguros</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
