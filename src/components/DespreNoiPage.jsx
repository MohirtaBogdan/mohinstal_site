export default function DespreNoiPage() {
  return (
    <>
      {/* Secondary Hero Banner */}
      <section className="relative overflow-hidden bg-black py-[90px] md:py-[135px] px-6 md:px-[60px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/480727290_3924837837761949_7612726599081651570_n-720x960.jpg`}
            alt="Echipa MOHINSTAL"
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
            Despre noi
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white text-[#0f0f24] px-5 md:px-[60px] pt-[70px] md:pt-[90px] pb-[70px] md:pb-[90px]">
        <div className="max-w-[1320px] mx-auto text-[18px] leading-[23.1px] text-[#0f0f24]">
          <p className="mb-[32px]">
            La <strong>Mohinstal</strong>, suntem dedicați furnizării de soluții
            eficiente și sustenabile pentru încălzirea și climatizarea locuințelor și
            spațiilor comerciale. Cu o experiență solidă în domeniu, echipa noastră de
            profesioniști oferă servicii complete de instalare, întreținere și asistență
            tehnică pentru:
          </p>

          <ul className="list-disc pl-[24px] mb-[32px] space-y-1">
            <li>
              <strong className="text-[#222222]">Centrale termice</strong> – instalare
              și revizie pentru sisteme pe gaz, pe peleți sau electrice, adaptate
              nevoilor fiecărui client.
            </li>
            <li>
              <strong className="text-[#222222]">Aparate de aer condiționat</strong> –
              montaj și service pentru unități de perete, tip split sau multisplit,
              asigurând confortul termic pe tot parcursul anului.
            </li>
            <li>
              <strong className="text-[#222222]">Pompe de căldură</strong> – soluții
              ecologice și economice pentru încălzire și apă caldă menajeră, cu
              eficiență energetică ridicată.
            </li>
          </ul>

          <p className="mb-[32px]">
            Ne mândrim cu profesionalismul echipei noastre, care utilizează echipamente
            moderne și respectă cele mai înalte standarde de calitate și siguranță.
            Colaborăm cu branduri de renume pentru a oferi clienților noștri produse
            fiabile și performante.
          </p>

          <p className="mb-[80px]">
            La <strong>MOHINSTAL</strong>, fiecare proiect este tratat cu seriozitate și
            atenție la detalii, asigurându-ne că soluțiile oferite sunt personalizate și
            eficiente. Scopul nostru este să contribuim la crearea unui mediu confortabil
            și sustenabil pentru toți clienții noștri.
          </p>

          <div className="flex flex-col gap-[32px]">
            <p>
              INFOMRATII LEGALE - SC. <strong>MOLDOMOHINSTAL</strong> SRL
            </p>
            <p>CUI: 35641911</p>
            <p>Adresa: Vrancea, Focsani, Bulevardul Independentei</p>
            <p>Registrul comertului: J39/109/12.02.2016</p>
            <p>Codul IBAN: RO83BTRLRONCRT0337602201</p>
            <p>
              Banca: BANCA TRANSILVANIA
              <br />
              Telefon: 0768382660
            </p>
            <p>
              Email:{' '}
              <a
                href="mailto:moldomohinstal@gmail.com"
                className="text-[#0f0f24] hover:text-[#3f3f95] transition-colors no-underline"
              >
                moldomohinstal@gmail.com
              </a>
            </p>
            <p>Website: www.mohinstal.ro</p>
            <p>Reprezentant legal: MOHÎRȚĂ Auraș – Administrator</p>
          </div>
        </div>
      </section>
    </>
  )
}
