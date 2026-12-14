import { useEffect, useState } from 'react'

export default function ServiceDetailLayout({
  title,
  image,
  imageAlt,
  lede,
  tocItems,
  onNavigate,
  children,
}) {
  const [activeId, setActiveId] = useState(tocItems[0]?.id || '')

  useEffect(() => {
    const handleScroll = () => {
      const offset = 170
      let current = tocItems[0]?.id || ''
      for (const item of tocItems) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [tocItems])

  const handleNavClick = (e, to) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(to)
  }

  const handleTocClick = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    setActiveId(id)
    const top = el.getBoundingClientRect().top + window.scrollY - 150
    window.scrollTo({ top, behavior: 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <section className="bg-[#ededf7]/45 text-[#0f0f24]">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left Sticky Column */}
        <div className="px-6 md:px-[60px] lg:pr-[45px] py-[45px] md:py-[60px] flex flex-col">
          <div className="lg:sticky lg:top-[124px] lg:max-h-[calc(100dvh-124px)] lg:overflow-y-auto lg:pr-2 lg:max-w-[615px] lg:ml-auto w-full flex flex-col gap-[22px]">
            <div className="relative pb-[8px] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-[70px] after:h-[3px] after:bg-[#f67c37]">
              <h1 className="text-[36px] sm:text-[42px] lg:text-[47.37px] font-bold leading-[1.06] text-[#0f0f24] m-0">
                {title}
              </h1>
            </div>

            <figure className="m-0 rounded-[12.5px] overflow-hidden aspect-video">
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </figure>

            <p className="text-[18px] font-normal leading-[23.1px] text-[#0f0f24] m-0">
              {lede}
            </p>

            {/* Table of Contents */}
            <div className="flex flex-col gap-[12px]">
              <p className="text-[13.5px] font-bold uppercase tracking-[0.15em] text-[#0f0f24] m-0">
                Conținutul postării
              </p>
              <nav aria-label="Conținutul postării">
                <ol className="list-none m-0 p-0 flex flex-col gap-[6px]">
                  {tocItems.map((item) => {
                    const isActive = activeId === item.id
                    return (
                      <li key={item.id} className={item.isSub ? 'pl-4' : ''}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => handleTocClick(e, item.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`inline-block py-[2px] text-[15px] leading-[20px] transition-colors no-underline ${
                            isActive
                              ? 'font-bold text-[#f67c37]'
                              : 'text-[#3f3f95] hover:text-[#f67c37]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </div>

            <div className="pt-[10px]">
              <a
                href="/servicii"
                onClick={(e) => handleNavClick(e, '/servicii')}
                className="text-[16px] font-bold text-[#3f3f95] hover:text-[#f67c37] transition-colors no-underline"
              >
                Vezi toate serviciile...
              </a>
            </div>
          </div>
        </div>

        {/* Right Article Column */}
        <div className="bg-white px-6 md:px-[60px] lg:pl-[45px] py-[60px] md:py-[90px]">
          <article className="max-w-[50ch] flex flex-col gap-[20px] text-[18px] leading-[26px] text-[#0f0f24]">
            {children}
          </article>
        </div>
      </div>
    </section>
  )
}
