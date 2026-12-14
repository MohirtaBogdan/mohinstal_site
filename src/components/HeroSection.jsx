import { HERO_FEATURES } from '../data/homeData'

export default function HeroSection() {
  return (
    <section
      id="top"
      className="bg-[#0f0f24] text-white/80 py-[60px] md:py-[90px] px-6 md:px-[60px]"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col gap-[48px] md:gap-[67.5px]">
        {/* Main Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-[30px]">
          <div className="flex flex-col items-start gap-[24px] md:gap-[30px]">
            <h1 className="text-[36px] sm:text-[42px] lg:text-[47.37px] font-bold leading-[1.06] text-white m-0">
              Instalăm confortul în casa ta.
            </h1>

            <p className="text-[20px] md:text-[24px] font-normal leading-[1.2] text-white/80 m-0">
              Panouri solare, centrale termice, aparate de aer condiționat – totul cu
              echipă specializată, lucrări rapide și consultanță de încredere.
            </p>

            <a
              href="#servicii"
              className="inline-flex items-center justify-center bg-[#3f3f95] hover:bg-[#33337c] text-[#ededf7] font-bold text-[18px] leading-[18px] rounded-[12.5px] border-2 border-[#3f3f95] hover:border-[#33337c] px-[27px] py-[13.5px] transition-colors no-underline"
            >
              Vezi toate serviciile
            </a>
          </div>

          <div className="w-full">
            <figure className="m-0 rounded-[12.5px] overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}images/481106949_3924838104428589_6296520927854816098_n.jpg`}
                alt="Instalator autorizat centrala termica"
                className="w-full h-[360px] sm:h-[440px] lg:h-[516px] object-cover rounded-[12.5px] block"
                fetchPriority="high"
              />
            </figure>
          </div>
        </div>

        {/* 3 Feature Columns */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-[30px] list-none m-0 p-0">
          {HERO_FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="border-t border-[#404040] pt-[30px] flex flex-col gap-[15px]"
            >
              <h2 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                {feature.title}
              </h2>
              <p className="text-[18px] font-normal leading-[23.1px] text-white/80 m-0">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
