import ServiceDetailLayout from './ServiceDetailLayout'

const TOC_ITEMS = [
  {
    id: 'hidrofoare-si-pompe-control',
    label: 'Hidrofoare și Pompe – Controlul Perfect al Apei în Orice Aplicație',
  },
  {
    id: 'solutii-eficiente-apa',
    label: 'Soluții eficiente și durabile pentru alimentarea și gestionarea apei',
    isSub: true,
  },
  { id: 'tipuri-hidrofoare-pompe', label: 'Tipuri de hidrofoare și pompe:', isSub: true },
  { id: 'beneficiile-sistemelor', label: 'Beneficiile sistemelor noastre:', isSub: true },
  { id: 'aplicatii-recomandate', label: 'Aplicații recomandate:', isSub: true },
  { id: 'de-ce-serviciile-noastre', label: 'De ce să alegi serviciile noastre?', isSub: true },
]

export default function HidrofoareSiPompePage({ onNavigate }) {
  return (
    <ServiceDetailLayout
      title="Hidrofoare și pompe"
      image={`${import.meta.env.BASE_URL}images/getty-images-YVAQyVwUBD8-unsplash-1536x1029.jpg`}
      imageAlt="Instalație hidrofor și pompă de apă"
      lede="Oferim hidrofoare și pompe fiabile pentru alimentarea cu apă, irigații, drenaj sau creșterea presiunii. Gama include pompe submersibile, de suprafață, de circulație și accesorii, cu montaj, consultanță și service profesional. Soluții eficiente pentru uz casnic, agricol sau industrial."
      tocItems={TOC_ITEMS}
      onNavigate={onNavigate}
    >
      <h2
        id="hidrofoare-si-pompe-control"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>
          Hidrofoare și Pompe – Controlul Perfect al Apei în Orice Aplicație
        </strong>
      </h2>

      <h3
        id="solutii-eficiente-apa"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>
          Soluții eficiente și durabile pentru alimentarea și gestionarea apei
        </strong>
      </h3>

      <p className="m-0 first-letter:text-[300%] text-justify first-letter:float-left first-letter:font-bold first-letter:leading-[0.95] first-letter:mr-[0.5ex] first-letter:text-[#3f3f95]">
        Indiferent dacă este vorba despre o gospodărie, fermă, pensiune sau unitate
        industrială, <strong>gestionarea apei cu hidrofoare și pompe eficiente</strong>{' '}
        este esențială pentru a asigura presiunea constantă, fiabilitatea și economisirea
        energiei.. Oferim o gamă completă de <strong>hidrofoare și pompe</strong> de
        înaltă calitate, adaptate oricărui tip de aplicație – de la alimentare cu apă
        potabilă, irigații și sistematizare, până la drenaje, transfer de lichide și
        creșterea presiunii în rețea.
      </p>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="tipuri-hidrofoare-pompe"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Tipuri de hidrofoare și pompe:</strong>
      </h3>
      <ul className="list-disc pl-[24px] m-0 space-y-2 text-justify" >
        <li>
          <strong>Hidrofoare</strong> – Sisteme automate care mențin presiunea constantă
          în instalații, ideale pentru locuințe, vile, pensiuni și spații comerciale.
          Echipate cu pompe, vase de expansiune, presostate și controlere electronice.
        </li>
        <li>
          <strong>Pompe submersibile</strong> – Pentru puțuri forate, fântâni sau drenaje.
          Sunt fiabile, silențioase și eficiente în extragerea apei de la adâncimi mari
          (până la 100 m+).
        </li>
        <li>
          <strong>Pompe de suprafață</strong> – Recomandate pentru transferul apei curate
          din surse de suprafață, precum rezervoare, bazine sau râuri. Ușor de instalat și
          întreținut.
        </li>
        <li>
          <strong>Pompe de circulație</strong> – Esențiale pentru sistemele de încălzire
          și răcire, asigură fluxul continuu de agent termic prin instalație.
        </li>
        <li>
          <strong>Pompe pentru ape murdare sau uzate</strong> – Special concepute pentru
          evacuarea apelor reziduale, fose septice sau inundații, cu funcționare fiabilă
          chiar și în condiții dificile.
        </li>
        <li>
          <strong>Accesorii și automatizări</strong> – Presostate electronice, manometre,
          controlere cu protecție la lipsa de apă, vase de expansiune, furtunuri, filtre
          și sisteme de protecție împotriva suprasarcinii.
        </li>
      </ul>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="beneficiile-sistemelor"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Beneficiile sistemelor noastre:</strong>
      </h3>
      <ul className="list-disc pl-[24px] m-0 space-y-2 text-justify">
        <li>
          <strong>Presiune constantă în rețea</strong> – fără fluctuații de debit sau
          disconfort în utilizare.
        </li>
        <li>
          <strong>Fiabilitate crescută</strong> – echipamente proiectate să funcționeze în
          regim intens, cu mentenanță minimă.
        </li>
        <li>
          <strong>Consum optim de energie</strong> – sisteme inteligente cu pornire/oprire
          automată și protecție la uscare.
        </li>
        <li>
          <strong>Compatibilitate cu surse variate de apă</strong> – fântâni, puțuri
          forate, rezervoare, rețele de apă potabilă.
        </li>
        <li>
          <strong>Adaptabilitate la nevoile fiecărui client</strong> – proiecte
          personalizate pentru uz casnic, agricol sau industrial.
        </li>
        <li>
          <strong>Asistență completă</strong> – consultanță, selecție echipamente,
          instalare și întreținere post-vânzare.
        </li>
      </ul>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="aplicatii-recomandate"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Aplicații recomandate:</strong>
      </h3>
      <p className="m-0 text-justify">
        🏠 Gospodării individuale – pentru alimentarea cu apă și menținerea presiunii
        constante.
        <br />
        🌿 Agricultură și grădinărit – pentru irigații, alimentare sere, sisteme cu
        aspersoare.
        <br />
        🏢 Clădiri comerciale și spații industriale – pentru distribuție eficientă a apei
        sau lichidelor tehnice.
        <br />
        🏨 HoReCa – pentru asigurarea debitului necesar în locații cu consum variabil.
        <br />
        🚒 Sisteme de stingere a incendiilor – pompe de rezervă cu presiune ridicată și
        răspuns rapid.
      </p>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="de-ce-serviciile-noastre"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0 text-justify"
      >
        <strong>De ce să alegi serviciile noastre?</strong>
      </h3>
      <p className="m-0 text-justify">
        🔧 <strong>Expertiză tehnică</strong> – îți oferim soluția potrivită în funcție de
        adâncimea sursei, debitul necesar și aplicația dorită.
        <br />
        🏷️ <strong>Parteneriate cu branduri de top</strong>
        <br />
        🛠️ <strong>Montaj profesional</strong> – realizat de echipe autorizate, cu
        respectarea normelor în vigoare.
        <br />
        📈 <strong>Garanție și suport post-vânzare</strong> – pachete de mentenanță și
        piese de schimb disponibile.
        <br />
        🔍 <strong>Consultanță </strong> – te ghidăm în alegerea celei mai eficiente
        soluții tehnico-economice.
      </p>
    </ServiceDetailLayout>
  )
}
