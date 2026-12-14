import { useState } from 'react'
import { ChevronRightIcon, MailIcon, MapLocationIcon, PhoneIcon } from './Icons'

const FAQ_ITEMS = [
  {
    question: 'În ce zone efectuați serviciile de montaj și mentenanță?',
    answer:
      'Serviciile noastre acoperă principalele orașe și zone din județul Vrancea însă în funcție de posibilități ne putem deplasa și în alte zone din țară. Pentru detalii specifice, vă rugăm să ne contactați și vă vom oferi informații precise privind aria de acoperire.',
  },
  {
    question:
      'Care este procesul standard de instalare pentru o centrală termică sau un aparat de aer condiționat prin MohInstal?',
    answer:
      'Procesul începe cu o consultanță gratuită în care evaluăm nevoile și spațiul dvs. Ulterior, stabilim împreună soluția optimă. Instalarea este realizată de echipa noastră specializată, cu respectarea tuturor normelor de siguranță și calitate. La final, oferim punerea în funcțiune și instruire privind utilizarea echipamentului.',
  },
  {
    question: 'Cum pot solicita o ofertă sau programarea unei intervenții tehnice?',
    answer:
      'Ne puteți contacta telefonic, prin email sau direct pe WhatsApp. Un consultant vă va răspunde prompt pentru a vă oferi o ofertă personalizată sau pentru a programa o vizită la domiciliu.',
  },
  {
    question: 'Ce fac daca nu îmi răspundeți la telefon?',
    answer:
      'Din cauza faptului că echipa noastră desfășoară frecvent activități în zone cu semnal mobil limitat sau inexistent, recomandăm clienților care nu reușesc să ne contacteze prin apel telefonic să ne trimită un mesaj text sau un mesaj prin WhatsApp. Vă asigurăm că veți fi contactați telefonic în cel mai scurt timp posibil.',
  },
]

export default function ContactPage() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <>
      {/* Secondary Hero Banner */}
      <section className="relative overflow-hidden bg-black py-[90px] md:py-[135px] px-6 md:px-[60px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/photo-1552973315-27072571ee52-960x640.avif`}
            alt=""
            className="w-full h-full object-cover object-center blur-[4px] scale-105"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 opacity-75"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgb(16, 16, 37), rgb(16, 16, 37), rgba(0, 0, 0, 0))',
            }}
          />
        </div>

        <div className="max-w-[1320px] mx-auto relative z-10">
          <h1 className="text-[36px] sm:text-[42px] lg:text-[47.37px] font-semibold leading-[1.06] text-white m-0">
            Contact
          </h1>
        </div>
      </section>

      {/* Contact Info & FAQ Section */}
      <section className="bg-white text-[#0f0f24] py-[60px] md:py-[90px] px-6 md:px-[60px]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[45px] lg:gap-[67.5px]">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-4">
            <address className="not-italic flex flex-col gap-[30px]">
              <div className="flex items-center gap-[20px]">
                <div className="w-[56px] h-[56px] rounded-full bg-[#0f0f24] text-white flex items-center justify-center shrink-0">
                  <MapLocationIcon className="w-[24px] h-[24px]" />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <h4 className="text-[18px] font-bold leading-[23.1px] text-[#0f0f24] m-0">
                    Adresă
                  </h4>
                  <p className="text-[13.5px] leading-[18.83px] text-[#0f0f24]/80 m-0">
                    Bulevardul Independenței 5, Focșani 620015
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-[20px]">
                <div className="w-[56px] h-[56px] rounded-full bg-[#0f0f24] text-white flex items-center justify-center shrink-0">
                  <PhoneIcon className="w-[24px] h-[24px]" />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <h4 className="text-[18px] font-bold leading-[23.1px] text-[#0f0f24] m-0">
                    Telefon
                  </h4>
                  <a
                    href="tel:+40768382660"
                    className="text-[13.5px] leading-[18.83px] text-[#3f3f95] hover:text-[#f67c37] transition-colors no-underline"
                  >
                    +40 768 382 660
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-[20px]">
                <div className="w-[56px] h-[56px] rounded-full bg-[#0f0f24] text-white flex items-center justify-center shrink-0">
                  <MailIcon className="w-[24px] h-[24px]" />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <h4 className="text-[18px] font-bold leading-[23.1px] text-[#0f0f24] m-0">
                    Email
                  </h4>
                  <a
                    href="mailto:moldomohinstal@gmail.com"
                    className="text-[13.5px] leading-[18.83px] text-[#3f3f95] hover:text-[#f67c37] transition-colors no-underline"
                  >
                    moldomohinstal@gmail.com
                  </a>
                </div>
              </div>
            </address>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-8 flex flex-col">
            <h2 className="text-[30px] md:text-[35.54px] font-bold leading-[1.08] text-[#0f0f24] m-0 mb-[18px]">
              Ce ai vrea să aflii?
            </h2>
            <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] m-0 mb-[30px]">
              Mai jos regăsiți câteva dintre cele mai frecvente întrebări adresate de
              clienții noștri:
            </p>

            <div className="flex flex-col">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div
                    key={item.question}
                    className="border-b border-[#0f0f24]/10 last:border-b-0"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(idx)}
                      className="w-full py-[18px] flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer group"
                    >
                      <span className="text-[18px] font-bold leading-[24px] text-[#0f0f24] group-hover:text-[#3f3f95] transition-colors">
                        {item.question}
                      </span>
                      <ChevronRightIcon
                        className={`w-4 h-4 text-[#0f0f24] shrink-0 transition-transform duration-[250ms] ease-in-out ${
                          isOpen ? 'rotate-90 text-[#3f3f95]' : ''
                        }`}
                      />
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-[250ms] ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-[18px] pr-6 text-[17px] leading-[24px] text-[#0f0f24]/80">
                          <p className="m-0">{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
