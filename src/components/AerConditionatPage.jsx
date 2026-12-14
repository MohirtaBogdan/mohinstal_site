import ServiceDetailLayout from './ServiceDetailLayout'

const TOC_ITEMS = [
  { id: 'de-ce-este-necesar', label: 'De ce este necesar un aparat de aer condiționat?' },
  { id: 'confort-termic', label: '1. Confort termic constant, indiferent de anotimp', isSub: true },
  { id: 'protectie-sanatate', label: '2. Protecție pentru sănătate', isSub: true },
  { id: 'cresterea-productivitatii', label: '3. Creșterea productivității', isSub: true },
  {
    id: 'proces-montaj',
    label: 'Cum funcționează procesul de montaj al aerului condiționat (pas cu pas):',
  },
  { id: 'contactarea-echipei', label: '1. Contactarea echipei noastre', isSub: true },
  {
    id: 'consultanta-tehnica',
    label: '2. Consultanță tehnică / Evaluare la fața locului (opțional)',
    isSub: true,
  },
  { id: 'programarea-montajului', label: '3. Programarea montajului', isSub: true },
  { id: 'montajul-aparatului', label: '4. Montajul aparatului de aer condiționat', isSub: true },
  { id: 'curatenie-predare', label: '5. Curățenie și predarea lucrării', isSub: true },
  { id: 'garantie-service', label: '6. Garanție și service post-montaj', isSub: true },
]

export default function AerConditionatPage({ onNavigate }) {
  return (
    <ServiceDetailLayout
      title="Aer condiționat"
      image={`${import.meta.env.BASE_URL}images/getty-images-kpZiPQqZSpc-unsplash-1536x1024.jpg`}
      imageAlt="Montaj aparat de aer condiționat"
      lede="Sistemele de aer condiționat moderne asigură răcire eficientă vara și încălzire suplimentară iarna, oferind un climat interior optim. Silențioase, economice și ușor de controlat, ele aduc confort și aer curat în orice spațiu."
      tocItems={TOC_ITEMS}
      onNavigate={onNavigate}
    >
      <h2
        id="de-ce-este-necesar"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>De ce este necesar un aparat de aer condiționat?</strong>
      </h2>

      <p className="m-0 first-letter:text-[300%] text-justify first-letter:float-left first-letter:font-bold first-letter:leading-[0.95] first-letter:mr-[0.5ex] first-letter:text-[#3f3f95]">
        Într-o lume în care confortul personal și eficiența spațiilor în care trăim sau
        muncim devin tot mai importante, <strong>montajul</strong>{' '}
        <strong>aerul condiționat nu mai este un lux, ci o necesitate.</strong>{' '}
        Temperaturile extreme, umiditatea crescută sau calitatea scăzută a aerului pot
        influența direct starea de bine, productivitatea și chiar sănătatea noastră.
      </p>

      <h3
        id="confort-termic"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>1. Confort termic constant, indiferent de anotimp</strong>
      </h3>
      <p className="m-0 text-justify">
        Un aparat de aer condiționat asigură o{' '}
        <strong>temperatură optimă în orice moment al anului</strong>. În zilele toride de
        vară, răcirea eficientă a încăperilor este esențială pentru a preveni disconfortul
        termic, iar în sezonul rece, modelele cu funcție de încălzire pot completa sau
        chiar înlocui sistemele clasice de încălzire.
      </p>

      <h3
        id="protectie-sanatate"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>2. Protecție pentru sănătate</strong>
      </h3>
      <p className="m-0 text-justify">
        Aerul condiționat modern nu doar răcește, ci și <strong>filtrează aerul</strong>,
        eliminând praf, alergeni, bacterii și mirosuri neplăcute. Astfel, reduce riscul
        afecțiunilor respiratorii, alergiilor și disconfortului cauzat de umiditate
        excesivă sau aer închis. În plus, o temperatură echilibrată reduce riscul de
        insolație, epuizare sau deshidratare în timpul verii.
      </p>

      <h3
        id="cresterea-productivitatii"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>3. Creșterea productivității</strong>
      </h3>
      <p className="m-0 text-justify">
        În birouri, spații comerciale sau chiar în locuințe, un climat confortabil
        contribuie la{' '}
        <strong>o concentrare mai bună, un somn odihnitor și o eficiență crescută</strong>{' '}
        în activitățile zilnice. Studiile au arătat că performanța scade semnificativ
        atunci când temperatura depășește sau scade sub limitele confortului termic.
      </p>
      <p className="m-0 text-justify">
        <strong>În concluzie</strong>, un aparat de aer condiționat este o investiție în{' '}
        <strong>confort, sănătate și calitatea vieții</strong>. Cu tehnologia actuală,
        montajul profesional și întreținerea periodică, sistemele de climatizare oferă
        soluții sigure și eficiente pentru orice spațiu – de acasă sau de la birou.
      </p>

      <h2
        id="proces-montaj"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] mt-[20px] mb-0"
      >
        <strong>
          Cum funcționează procesul de montaj al aerului condiționat (pas cu pas):
        </strong>
      </h2>

      <h3
        id="contactarea-echipei"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>1. Contactarea echipei noastre</strong>
      </h3>
      <p className="m-0 text-justify">
        Clientul ne contactează telefonic, pe email sau prin formularul de pe site pentru a
        solicita o ofertă sau o programare. Se oferă informații despre:
      </p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5">
        <li>Tipul spațiului (apartament, casă, birou etc.)</li>
        <li>Suprafața camerei</li>
        <li>Marca/modelul aparatului (dacă este deja cumpărat)</li>
      </ul>

      <h3
        id="consultanta-tehnica"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>2. Consultanță tehnică / Evaluare la fața locului (opțional)</strong>
      </h3>
      <p className="m-0 text-justify">
        Dacă este necesar, trimitem un tehnician pentru{' '}
        <strong>evaluarea spațiului</strong> în care urmează montajul. În acest pas:
      </p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5 text-justify">
        <li>Se stabilește poziția ideală a unității interne și externe</li>
        <li>Se verifică structura pereților, accesul la curent, scurgere etc.</li>
        <li>Se oferă o estimare a costurilor și a duratei lucrării</li>
      </ul>

      <h3
        id="programarea-montajului"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>3. Programarea montajului</strong>
      </h3>
      <p className="m-0 text-justify">
        De comun acord, stabilim <strong>data și ora montajului</strong>. Lucrăm rapid și
        ne adaptăm programului clientului.
      </p>

      <h3
        id="montajul-aparatului"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>4. Montajul aparatului de aer condiționat</strong>
      </h3>
      <p className="m-0">
        Echipa noastră vine pregătită cu toate uneltele și materialele necesare:
      </p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5 text-justify">
        <li>Se montează suportul unității externe</li>
        <li>Se instalează unitatea interioară</li>
        <li>Se realizează traseul frigorific și conexiunile electrice</li>
        <li>Se vidază instalația (pentru protecția compresorului)</li>
        <li>Se testează aparatul pentru funcționare corectă</li>
      </ul>

      <h3
        id="curatenie-predare"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>5. Curățenie și predarea lucrării</strong>
      </h3>
      <p className="m-0 text-justify">La final, lăsăm spațiul curat și ordonat. Se face:</p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5 text-justify">
        <li>Verificarea presiunilor</li>
        <li>Demonstrarea funcțiilor aparatului clientului</li>
        <li>Oferirea certificatului de garanție și a facturii</li>
      </ul>

      <h3
        id="garantie-service"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>6. Garanție și service post-montaj</strong>
      </h3>
      <p className="m-0 text-justify">
        Oferim <strong>garanție</strong> pentru manoperă și <strong>service rapid</strong>{' '}
        dacă apar defecțiuni sau dacă este nevoie de întreținere periodică (curățare
        filtre, reîncărcare freon etc.).
      </p>

      <figure className="m-0 mt-[10px] rounded-[12.5px] overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/pexels-rachel-claire-4993065-640x960.jpg`}
          alt="Unitate aer conditionat"
          className="w-full h-auto object-cover"
        />
      </figure>
    </ServiceDetailLayout>
  )
}
