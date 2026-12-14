import { FOOTER_LOCATIONS, SERVICE_ITEMS } from '../data/homeData'
import { FacebookIcon } from './Icons'

export default function Footer({ onNavigate }) {
  const handleNavClick = (e, to) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(to)
  }

  return (
    <footer
      id="contact"
      className="bg-[#0f0f24] text-white/80 py-[60px] md:py-[90px] px-6 md:px-[60px]"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col gap-[48px] md:gap-[67.5px]">
        {/* Top Logo */}
        <div>
          <a
            href="/"
            aria-label="MOHINSTAL Acasă"
            onClick={(e) => handleNavClick(e, '/')}
            className="inline-block"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/Logo-Mohinstal-balanced-inverse.svg`}
              alt="MOHINSTAL logo"
              className="h-[72px] md:h-[90px] w-auto object-contain"
            />
          </a>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[45px] lg:gap-[67.5px]">
          {/* Navigation Columns */}
          <nav
            aria-label="Navigare subsol"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-[36px] md:gap-[30px]"
          >
            <div className="flex flex-col gap-[20px]">
              <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                Navigare
              </h3>
              <ul className="flex flex-col gap-[12px] list-none m-0 p-0">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleNavClick(e, '/')}
                    className="text-[18px] text-white/70 hover:text-white transition-colors no-underline"
                  >
                    Acasă
                  </a>
                </li>
                <li>
                  <a
                    href="/despre-noi"
                    onClick={(e) => handleNavClick(e, '/despre-noi')}
                    className="text-[18px] text-white/70 hover:text-white transition-colors no-underline"
                  >
                    Despre noi
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => handleNavClick(e, '/contact')}
                    className="text-[18px] text-white/70 hover:text-white transition-colors no-underline"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-[20px]">
              <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                <a
                  href="/servicii"
                  onClick={(e) => handleNavClick(e, '/servicii')}
                  className="text-white hover:text-[#f67c37] transition-colors no-underline"
                >
                  Servicii
                </a>
              </h3>
              <ul className="flex flex-col gap-[12px] list-none m-0 p-0">
                {SERVICE_ITEMS.map((service) => {
                  const targetHref = service.href.startsWith('/')
                    ? service.href
                    : `/servicii#${service.id}`
                  return (
                    <li key={service.id}>
                      <a
                        href={targetHref}
                        onClick={(e) => handleNavClick(e, targetHref)}
                        className="text-[18px] text-white/70 hover:text-white transition-colors no-underline"
                      >
                        {service.title}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div id="locatii" className="flex flex-col gap-[20px]">
              <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                Locatii
              </h3>
              <ul className="flex flex-col gap-[12px] list-none m-0 p-0">
                {FOOTER_LOCATIONS.map((loc) => (
                  <li key={loc}>
                    <a
                      href="/contact"
                      onClick={(e) => handleNavClick(e, '/contact')}
                      className="text-[18px] text-white/70 hover:text-white transition-colors no-underline"
                    >
                      {loc}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Contact Column */}
          <div className="lg:col-span-5 flex flex-col gap-[25px]">
            <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
              Contact
            </h3>
            <p className="text-[18px] leading-[23.1px] text-white/80 m-0">
              Dacă ai orice întrebare sau nevoie de informații suplimentare, nu ezita să
              ne contactezi. Suntem aici pentru a-ți oferi tot suportul necesar și pentru
              a te ajuta să faci alegerea perfectă.
            </p>
            <div className="flex flex-wrap gap-[30px] sm:gap-[45px]">
              <div className="flex flex-col gap-[6px]">
                <h4 className="text-[18px] font-bold text-white m-0">Sună-ne</h4>
                <a
                  href="tel:0768382660"
                  className="text-[13.5px] text-white/70 hover:text-white transition-colors no-underline"
                >
                  +40 768 382 660
                </a>
              </div>
              <div className="flex flex-col gap-[6px]">
                <h4 className="text-[18px] font-bold text-white m-0">Scrie-ne</h4>
                <a
                  href="mailto:moldomohinstal@gmail.com"
                  className="text-[13.5px] text-white/70 hover:text-white transition-colors no-underline"
                >
                  moldomohinstal@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/15 pt-[30px] flex items-center justify-between gap-[15px]">
          <p className="text-[13.5px] text-white/80 m-0">
            Copyright 2026 © MOHINSTAL
          </p>
          <a
            href="https://www.facebook.com/moldomohinstal/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Urmărește-ne pe Facebook"
            className="inline-flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity"
          >
            <FacebookIcon className="w-[30px] h-[30px]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
