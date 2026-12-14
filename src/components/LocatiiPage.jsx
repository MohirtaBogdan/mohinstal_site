import { MapLocationIcon } from './Icons'

const LOCATII_COUNTIES = ['Bacău', 'Brăila', 'București', 'Buzau', 'Galați', 'Vrancea']

export default function LocatiiPage({ onNavigate }) {
  const handleLinkClick = (e, to) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(to)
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
            src={`${import.meta.env.BASE_URL}images/locatii-hero.jpg`}
            alt="Imagine care conține o hartă"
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

        <div className="max-w-[1320px] mx-auto relative z-10 flex flex-col gap-[36px] md:gap-[45px]">
          <h1 className="text-[36px] sm:text-[42px] lg:text-[47.37px] font-semibold leading-[1.06] text-white m-0">
            Județe în care activăm
          </h1>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[30px] gap-y-[22px] list-none m-0 p-0">
            {LOCATII_COUNTIES.map((county) => (
              <li key={county}>
                <a
                  className="group inline-flex items-center gap-[12px] text-white hover:text-[#f67c37] transition-colors no-underline"
                >
                  <MapLocationIcon className="w-[24px] h-[24px] text-white group-hover:text-[#f67c37] transition-colors shrink-0" />
                  <span className="text-[22px] md:text-[26px] font-normal leading-[1.1]">
                    {county}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Coverage & Services Info Section */}
      <section className="bg-white text-[#0f0f24] py-[60px] md:py-[90px] px-6 md:px-[60px]">
        <div className="max-w-[1320px] mx-auto flex flex-col gap-[20px]">
          <h2 className="text-[30px] md:text-[35.54px] font-bold leading-[1.08] text-[#0f0f24] m-0">
            Serviciile noastre:
          </h2>
          <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] m-0">
            Toate serviciile prezentate pe site pot fi executate în orice localitate din
            județul <strong>Vrancea</strong>. În funcție de disponibilitatea echipei și de
            specificul lucrării, ne putem deplasa și în alte județe. Acest aspect este
            reflectat și de locațiile în care am desfășurat deja intervenții, menționate
            pe site ca exemplu al ariei noastre de acoperire extinse.
          </p>
          <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] m-0">
            Echipa noastră vă oferă consultanță specializată și asistență completă în
            alegerea și instalarea echipamentelor potrivite pentru sisteme de:
          </p>
          <ul className="list-disc pl-[24px] m-0 space-y-1 text-[18px] leading-[23.1px] text-[#0f0f24]">
            <li>aer condiționat</li>
            <li>centrale termice</li>
            <li>încălzire în pardoseală</li>
            <li>pompe de căldură</li>
          </ul>
        </div>
      </section>
    </>
  )
}
