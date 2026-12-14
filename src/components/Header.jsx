import { useState } from 'react'
import { NAV_SERVICII_DROPDOWN } from '../data/homeData'
import { ChevronDownIcon, PhoneIcon } from './Icons'

export default function Header({ currentPath = '/', onNavigate }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileServiciiOpen, setMobileServiciiOpen] = useState(false)

  const handleNavClick = (e, to) => {
    if (!onNavigate) return
    e.preventDefault()
    setDropdownOpen(false)
    setMobileMenuOpen(false)
    onNavigate(to)
  }

  const desktopLinkClass = (isActive) =>
    isActive
      ? 'inline-block py-[13.5px] text-[18px] leading-[18px] font-bold text-[#3f3f95] border-b-2 border-[#f67c37] no-underline'
      : 'inline-block py-[13.5px] text-[18px] leading-[18px] font-normal text-[#0f0f24] hover:text-[#3f3f95] transition-colors no-underline'

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#0f0f24]/30 px-6 md:px-[60px] py-[16px] md:py-[20px]">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-[30px]">
        <a
          href="/"
          aria-label="MOHINSTAL Acasă"
          onClick={(e) => handleNavClick(e, '/')}
          className="shrink-0"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/Logo-Mohinstal-balanced.svg`}
            alt="MOHINSTAL logo"
            className="h-[52px] md:h-[83px] w-auto object-contain"
          />
        </a>

        <div className="flex items-center gap-4 lg:gap-[30px]">
          <nav aria-label="Meniu principal" className="hidden lg:block">
            <ul className="flex items-center gap-[30px] list-none m-0 p-0">
              <li>
                <a
                  href="/"
                  aria-current={currentPath === '/' ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, '/')}
                  className={desktopLinkClass(currentPath === '/')}
                >
                  Acasă
                </a>
              </li>

              <li
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="flex items-center gap-1.5">
                  <a
                    href="/servicii"
                    aria-current={currentPath === '/servicii' ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, '/servicii')}
                    className={desktopLinkClass(currentPath === '/servicii')}
                  >
                    Servicii
                  </a>
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-label="Servicii submeniu"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="p-1 text-[#0f0f24] hover:text-[#3f3f95] transition-colors cursor-pointer bg-transparent border-0"
                  >
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {dropdownOpen && (
                  <ul className="absolute left-0 top-full min-w-[230px] bg-white rounded-[12.5px] shadow-[0_0_40px_rgba(0,0,0,0.1)] py-3 px-5 list-none z-50 border border-[#0f0f24]/10">
                    {NAV_SERVICII_DROPDOWN.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className="block py-[10px] text-[17px] leading-[22px] font-normal text-[#3f3f95] hover:text-[#f67c37] transition-colors no-underline"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <a
                  href="/despre-noi"
                  aria-current={currentPath === '/despre-noi' ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, '/despre-noi')}
                  className={desktopLinkClass(currentPath === '/despre-noi')}
                >
                  Despre noi
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  aria-current={currentPath === '/contact' ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, '/contact')}
                  className={desktopLinkClass(currentPath === '/contact')}
                >
                  Contact
                </a>
              </li>

              <li>
                <a
                  href="/locatii"
                  aria-current={currentPath === '/locatii' ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, '/locatii')}
                  className={desktopLinkClass(currentPath === '/locatii')}
                >
                  Locații
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] bg-transparent border-0 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Închide meniul' : 'Deschide meniul'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span
              className={`w-6 h-[2.5px] bg-[#0f0f24] rounded-full transition-transform duration-200 ${
                mobileMenuOpen ? 'translate-y-[7.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`w-6 h-[2.5px] bg-[#0f0f24] rounded-full transition-opacity duration-200 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-6 h-[2.5px] bg-[#0f0f24] rounded-full transition-transform duration-200 ${
                mobileMenuOpen ? '-translate-y-[7.5px] -rotate-45' : ''
              }`}
            />
          </button>

          {/* Phone CTA button */}
          <a
            href="tel:0768382660"
            aria-label="Sună la 0768 382 660"
            className="inline-flex items-center justify-center gap-[10px] bg-[#3f3f95] hover:bg-[#33337c] text-[#ededf7] font-bold text-[18px] leading-[18px] rounded-[12.5px] border-2 border-[#3f3f95] hover:border-[#33337c] px-4 md:px-[27px] py-3 md:py-[13.5px] transition-colors no-underline shrink-0"
          >
            <PhoneIcon className="w-[18px] h-[18px] shrink-0" />
            <span className="hidden sm:inline">0768 382 660</span>
          </a>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Meniu mobil"
          className="lg:hidden mt-4 pt-4 border-t border-[#0f0f24]/15"
        >
          <ul className="flex flex-col gap-2 list-none m-0 p-0">
            <li>
              <a
                href="/"
                onClick={(e) => handleNavClick(e, '/')}
                className={`block py-2.5 text-[18px] no-underline ${
                  currentPath === '/' ? 'font-bold text-[#3f3f95]' : 'text-[#0f0f24]'
                }`}
              >
                Acasă
              </a>
            </li>
            <li>
              <div className="flex items-center justify-between">
                <a
                  href="/servicii"
                  onClick={(e) => handleNavClick(e, '/servicii')}
                  className={`block py-2.5 text-[18px] no-underline ${
                    currentPath === '/servicii'
                      ? 'font-bold text-[#3f3f95]'
                      : 'text-[#0f0f24]'
                  }`}
                >
                  Servicii
                </a>
                <button
                  type="button"
                  aria-expanded={mobileServiciiOpen}
                  aria-label="Extinde servicii"
                  onClick={() => setMobileServiciiOpen((prev) => !prev)}
                  className="p-2 text-[#0f0f24] bg-transparent border-0 cursor-pointer"
                >
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform ${
                      mobileServiciiOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileServiciiOpen && (
                <ul className="pl-4 pb-2 flex flex-col gap-1 list-none m-0">
                  {NAV_SERVICII_DROPDOWN.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="block py-1.5 text-[16px] text-[#3f3f95] no-underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <a
                href="/despre-noi"
                onClick={(e) => handleNavClick(e, '/despre-noi')}
                className={`block py-2.5 text-[18px] no-underline ${
                  currentPath === '/despre-noi'
                    ? 'font-bold text-[#3f3f95]'
                    : 'text-[#0f0f24]'
                }`}
              >
                Despre noi
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className={`block py-2.5 text-[18px] no-underline ${
                  currentPath === '/contact'
                    ? 'font-bold text-[#3f3f95]'
                    : 'text-[#0f0f24]'
                }`}
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="/locatii"
                onClick={(e) => handleNavClick(e, '/locatii')}
                className={`block py-2.5 text-[18px] no-underline ${
                  currentPath === '/locatii'
                    ? 'font-bold text-[#3f3f95]'
                    : 'text-[#0f0f24]'
                }`}
              >
                Locații
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
