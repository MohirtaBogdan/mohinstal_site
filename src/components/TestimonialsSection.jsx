import { TESTIMONIALS } from '../data/homeData'
import { PhoneIcon } from './Icons'

export default function TestimonialsSection() {
  const repeatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section
      id="recenzii"
      className="bg-white text-[#0f0f24] py-[60px] md:py-[90px] px-6 md:px-[60px]"
    >
      <div className="max-w-[1320px] mx-auto flex flex-col gap-[48px] md:gap-[67.5px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-[45px] lg:gap-[90px]">
          {/* Left Content */}
          <div className="flex flex-col items-start gap-[24px] md:gap-[30px]">
            <div className="flex flex-col items-start gap-[15px]">
              <p className="text-[13.5px] font-bold uppercase tracking-[5px] leading-[14.85px] text-[#f67c37] pl-[5px] m-0">
                CUI FACEM
              </p>
              <h2 className="text-[30px] md:text-[35.54px] font-bold leading-[1.08] text-[#0f0f24] m-0">
                Recenziile clientilor
              </h2>
            </div>

            <div className="flex flex-col gap-[16px] text-[18px] leading-[23.1px] text-[#0f0f24]">
              <p className="m-0">
                Ne mândrim cu încrederea celor care au ales serviciile noastre.
              </p>
              <p className="m-0">
                Recenziile reflectă angajamentul nostru pentru calitate, promptitudine
                și profesionalism.
              </p>
              <p className="m-0">
                Feedbackul clienților ne motivează să fim mai buni în fiecare zi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[20px] md:gap-[30px] mt-[10px]">
              <a
                href="tel:0768382660"
                className="inline-flex items-center justify-center gap-[10px] bg-[#3f3f95] hover:bg-[#33337c] text-[#ededf7] font-bold text-[18px] leading-[18px] rounded-[12.5px] border-2 border-[#3f3f95] hover:border-[#33337c] px-[27px] py-[13.5px] transition-colors no-underline w-full sm:w-auto"
              >
                <PhoneIcon className="w-[18px] h-[18px] shrink-0" />
                <span>Cu ce te putem ajuta?</span>
              </a>

              <a
                href="#servicii"
                className="text-[18px] font-normal leading-[23.1px] text-[#3f3f95] hover:text-[#f67c37] transition-colors no-underline mx-auto sm:mx-0"
              >
                Vezi toate serviciile
              </a>
            </div>
          </div>

          {/* Right Vertical Marquee */}
          <div
            className="relative h-[480px] sm:h-[580px] lg:h-[720px] overflow-hidden"
            aria-label="Recenzii clienți"
          >
            {/* Top & Bottom Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[100px] lg:h-[144px] z-10 bg-gradient-to-b from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[100px] lg:h-[144px] z-10 bg-gradient-to-t from-white to-transparent"
            />

            <div className="testimonials-marquee-track flex flex-col">
              {repeatedTestimonials.map((item, idx) => (
                <article
                  key={`${item.author}-${idx}`}
                  aria-hidden={idx >= TESTIMONIALS.length}
                  className="pb-[30px] flex flex-col gap-[8px]"
                >
                  <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] m-0">
                    {item.text}
                  </p>
                  <p className="text-[13.5px] italic font-normal leading-[18.83px] text-[#0f0f24] m-0">
                    {item.author}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Partners Bar */}
        <div className="flex flex-col items-start lg:items-end text-left lg:text-right gap-[15px]">
          <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] m-0">
            Materiale de cea mai bună calitate de la partenerii noștri
          </p>
          <img
            src={`${import.meta.env.BASE_URL}images/romstal-logo.png`}
            alt="Logo Romstal"
            className="h-[36px] w-auto object-contain"
          />
        </div>
      </div>
    </section>
  )
}
