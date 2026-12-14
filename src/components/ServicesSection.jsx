import { SERVICE_ITEMS } from '../data/homeData'

export default function ServicesSection({ onNavigate }) {
  const handleCardClick = (e, href) => {
    if (!onNavigate || !href.startsWith('/')) return
    e.preventDefault()
    onNavigate(href)
  }

  return (
    <section
      id="servicii"
      className="bg-white text-[#0f0f24] py-[60px] md:py-[90px] px-6 md:px-[60px]"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col gap-[45px]">
        {/* Section Intro */}
        <div className="flex flex-col items-center text-center gap-[15px]">
          <p className="text-[13.5px] font-bold uppercase tracking-[5px] leading-[14.85px] text-[#f67c37] pl-[5px] m-0">
            CE FACEM
          </p>
          <h2 className="text-[30px] md:text-[35.54px] font-bold leading-[1.08] text-[#0f0f24] m-0">
            Gama de servicii
          </h2>
          <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] max-w-[1320px] text-center m-0">
            Oferim o gamă completă de servicii de instalații termice și climatizare, de
            la consultanță și montaj, până la întreținere și reparații. Echipa noastră
            calificată asigură soluții personalizate, eficiente și durabile, adaptate
            nevoilor fiecărui client.
          </p>
        </div>

        {/* 6 Service Cards */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[10px] list-none m-0 p-0">
          {SERVICE_ITEMS.map((service) => (
            <li
              key={service.id}
              id={service.id}
              className="group relative overflow-hidden rounded-[12.5px] bg-[#0f0f24] text-white min-h-[300px] md:min-h-[324px] p-[30px] flex flex-col justify-end"
            >
              <figure className="absolute inset-0 m-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </figure>

              <div className="relative z-10 flex flex-col gap-[10px]">
                <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                  <a
                    href={service.href}
                    onClick={(e) => handleCardClick(e, service.href)}
                    className="text-white hover:text-[#f67c37] transition-colors no-underline after:content-[''] after:absolute after:inset-0"
                  >
                    {service.title}
                  </a>
                </h3>
                <p className="text-[13.5px] font-normal leading-[18.83px] text-white/80 m-0">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
