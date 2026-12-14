import ServiceDetailLayout from './ServiceDetailLayout'

const TOC_ITEMS = [
  {
    id: 'panouri-solare-termice',
    label: 'Panouri Solare Termice – Soluția Modernă pentru Încălzirea Ecologică a Apei',
  },
  {
    id: 'ce-sunt-panourile',
    label: 'Ce sunt panourile solare termice și cum funcționează?',
    isSub: true,
  },
  {
    id: 'avantajele-panourilor',
    label: 'Avantajele panourilor solare pentru încălzirea apei',
    isSub: true,
  },
  { id: 'tipuri-sisteme', label: 'Tipuri de sisteme disponibile', isSub: true },
  { id: 'cum-te-ajutam', label: 'Cum te ajutăm?', isSub: true },
  {
    id: 'investeste-energie-curata',
    label: 'Investește în energie curată și economii reale',
    isSub: true,
  },
]

export default function PanouriSolarePage({ onNavigate }) {
  return (
    <ServiceDetailLayout
      title="Panouri solare"
      image={`${import.meta.env.BASE_URL}images/raze-solar-Q8V1EEvnJgk-unsplash-1-1536x864.jpg`}
      imageAlt="Montaj panouri solare pe acoperiș"
      lede="Eficiente, ecologice și economice, panourile solare pentru încălzirea apei transformă energia solară în confort zilnic. Sunt ideale pentru locuințe moderne, reduc costurile la utilități și contribuie la protejarea mediului. O soluție durabilă, cu randament garantat."
      tocItems={TOC_ITEMS}
      onNavigate={onNavigate}
    >
      <h2
        id="panouri-solare-termice"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>
          Panouri Solare Termice – Soluția Modernă pentru Încălzirea Ecologică a Apei
        </strong>
      </h2>

      <h3
        id="ce-sunt-panourile"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>Ce sunt panourile solare termice și cum funcționează?</strong>
      </h3>

      <p className="m-0 first-letter:text-[300%] text-justify first-letter:float-left first-letter:font-bold first-letter:leading-[0.95] first-letter:mr-[0.5ex] first-letter:text-[#3f3f95]">
        Panourile solare termice sunt dispozitive special concepute pentru a capta energia
        solară și a o transforma în căldură, utilizată în principal pentru încălzirea apei
        menajere. Sistemul este alcătuit, în general, din colectori solari (panouri), un
        rezervor de acumulare (boiler), un circuit de transfer termic și un sistem de
        control automatizat.
      </p>
      <p className="m-0">
        Energia solară este absorbită de colectori, apoi transmisă printr-un lichid special
        (de obicei antigel) către boiler, unde încălzește apa. Aceasta poate fi folosită
        imediat sau stocată pentru utilizare ulterioară.
      </p>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="avantajele-panourilor"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Avantajele panourilor solare pentru încălzirea apei</strong>
      </h3>
      <ul className="list-disc pl-[24px] m-0 space-y-3 text-justify">
        <li>
          <strong>Reducere de până la 70% a costurilor cu încălzirea apei</strong>
          <br />
          Panourile solare oferă o sursă gratuită și inepuizabilă de energie. În timpul
          sezonului cald, ele pot asigura 100% din necesarul de apă caldă menajeră, iar
          iarna pot acoperi un procent semnificativ, în funcție de configurația
          sistemului.
        </li>
        <li>
          <strong>Independență energetică</strong>
          <br />
          Reduci dependența de rețelele clasice de electricitate sau gaze naturale și ești
          mai puțin afectat de fluctuațiile de preț ale energiei.
        </li>
        <li>
          <strong>Soluție ecologică</strong>
          <br />
          Sistemele solare termice contribuie la protejarea mediului înconjurător prin
          reducerea emisiilor de dioxid de carbon și utilizarea unei surse de energie 100%
          regenerabilă.
        </li>
        <li>
          <strong>Durabilitate și întreținere redusă</strong>
          <br />
          Sistemele noastre sunt construite din materiale rezistente la intemperii și
          coroziune, cu o durată de viață de peste 20 de ani și necesită întreținere
          minimă.
        </li>
        <li>
          <strong>Valoare adăugată pentru locuință</strong>
          <br />
          Instalarea unui sistem solar termic crește valoarea proprietății și poate
          constitui un avantaj competitiv în cazul vânzării sau închirierii.
        </li>
      </ul>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="tipuri-sisteme"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Tipuri de sisteme disponibile</strong>
      </h3>
      <ul className="list-disc pl-[24px] m-0 space-y-2 text-justify">
        <li>
          <strong>Sisteme presurizate</strong> – ideale pentru locuințe unde presiunea apei
          trebuie să fie constantă și unde confortul este prioritar. Pot fi utilizate în
          orice anotimp, inclusiv iarna.
        </li>
        <li>
          <strong>Sisteme nepresurizate</strong> – soluții eficiente pentru locuințe de
          vacanță sau gospodării fără cerințe ridicate de presiune. Sunt mai accesibile
          din punct de vedere al costului.
        </li>
        <li>
          <strong>Sisteme cu circulație forțată</strong> – prevăzute cu pompă de
          circulație și automatizări pentru un control mai precis și performanțe crescute.
        </li>
        <li>
          <strong>Sisteme cu tuburi vidate sau panouri plane</strong> – în funcție de
          climă, spațiul disponibil și necesarul de apă caldă, vom recomanda soluția
          optimă pentru eficiență maximă.
        </li>
      </ul>

      <figure className="m-0 mt-[5px] rounded-[12.5px] overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/481275692_3924858127759920_3908192439579162549_n.jpg`}
          alt="Panouri solare pe acoperisul casei pentru incalzirea apei"
          className="w-full h-auto object-cover"
        />
      </figure>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="cum-te-ajutam"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Cum te ajutăm?</strong>
      </h3>
      <ol className="list-decimal pl-[24px] m-0 space-y-2 text-justify">
        <li>
          <strong>Evaluare</strong> a locației și a necesarului de apă caldă.
        </li>
        <li>
          <strong>Proiectare personalizată</strong> a sistemului, în funcție de consum și
          condiții locale.
        </li>
        <li>
          <strong>Montaj profesional</strong> realizat de echipe autorizate și cu
          experiență.
        </li>
        <li>
          <strong>Suport tehnic și mentenanță</strong> pe termen lung.
        </li>
      </ol>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="investeste-energie-curata"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-justify text-[#0f0f24] m-0"
      >
        <strong>Investește în energie curată și economii reale</strong>
      </h3>
      <p className="m-0">
        Fie că dorești să reduci costurile gospodăriei, să-ți modernizezi pensiunea sau
        să-ți aliniezi afacerea la standardele de sustenabilitate, panourile solare pentru
        încălzirea apei sunt o alegere sigură, eficientă și responsabilă.
      </p>
    </ServiceDetailLayout>
  )
}
