import { PROCESS_STEPS } from '../data/homeData'

export default function ProcessSection() {
  return (
    <section
      id="proces"
      className="bg-[#0f0f24] text-white/80 py-[60px] md:py-[90px] px-6 md:px-[60px]"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col gap-[48px] md:gap-[67.5px]">
        {/* Section Intro */}
        <div className="flex flex-col items-center text-center gap-[15px]">
          <p className="text-[13.5px] font-bold uppercase tracking-[5px] leading-[14.85px] text-[#f67c37] pl-[5px] m-0">
            CUM FACEM
          </p>
          <h2 className="text-[30px] md:text-[35.54px] font-bold leading-[1.08] text-white m-0">
            Procesul nostru
          </h2>
          <p className="text-[18px] font-normal leading-[23.1px] text-white/80 max-w-[1320px] text-center m-0">
            Lucrăm simplu, clar și eficient. De la primul contact până la finalizarea
            lucrării, ne asigurăm că fiecare etapă este transparentă și orientată spre
            rezultate. Identificăm nevoile tale, propunem soluția optimă și intervenim
            rapid, cu profesionalism.
          </p>
        </div>

        {/* 3 Process Steps */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-[30px] md:gap-[18.75px] list-none m-0 p-0">
          {PROCESS_STEPS.map((item) => (
            <li key={item.step} className="flex flex-col">
              <figure className="m-0 rounded-[12.5px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-[240px] lg:h-[288px] object-cover rounded-[12.5px] block"
                />
              </figure>

              <div className="flex flex-col gap-[12px] pt-[24px]">
                <span className="text-[35.54px] font-bold leading-[1] text-[#f67c37]">
                  {item.step}
                </span>
                <h3 className="text-[24px] md:text-[26.66px] font-bold leading-[1.12] text-white m-0">
                  {item.title}
                </h3>
                <p className="text-[18px] font-normal leading-[23.1px] text-white/80 m-0">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
