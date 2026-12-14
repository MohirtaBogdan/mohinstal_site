import { SERVICE_ITEMS } from '../data/homeData'

const SERVICII_PAGE_ITEMS = [...SERVICE_ITEMS].reverse()

export default function ServiciiPage({ onNavigate }) {
  const handleCardClick = (e, href) => {
    if (!onNavigate || !href.startsWith('/')) return
    e.preventDefault()
    onNavigate(href)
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
            src={`${import.meta.env.BASE_URL}images/servicii-hero.jpg`}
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
            Serviciile noastre
          </h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white text-[#0f0f24] py-[60px] md:py-[90px] px-6 md:px-[60px]">
        <div className="max-w-[1320px] mx-auto">
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[10px] list-none m-0 p-0">
            {SERVICII_PAGE_ITEMS.map((service) => {
              const targetHref = service.href.startsWith('/')
                ? service.href
                : `#${service.id}`
              return (
                <li
                  key={service.id}
                  id={service.id}
                  className="group relative overflow-hidden rounded-[12.5px] bg-[#0f0f24] text-white min-h-[300px] md:min-h-[324px] p-[30px] flex flex-col justify-end"
                >
                  <figure className="absolute inset-0 m-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </figure>

                  <div className="relative z-10 flex flex-col gap-[10px]">
                    <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                      <a
                        href={targetHref}
                        onClick={(e) => handleCardClick(e, targetHref)}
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
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
