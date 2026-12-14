import ServiceDetailLayout from './ServiceDetailLayout'

const TOC_ITEMS = [
  { id: 'confort-termic-permanent', label: '1. Confort termic permanent, adaptat nevoilor tale' },
  { id: 'independenta-sisteme', label: '2. Independență față de sistemele centralizate' },
  { id: 'eficienta-energetica', label: '3. Eficiență energetică și costuri reduse' },
  { id: 'solutii-flexibile', label: '4. Soluții flexibile, pentru orice tip de locuință' },
  { id: 'investitie-termen-lung', label: '5. Investiție pe termen lung' },
]

export default function CentraleTermicePage({ onNavigate }) {
  return (
    <ServiceDetailLayout
      title="Centrale termice"
      image={`${import.meta.env.BASE_URL}images/481106949_3924838104428589_6296520927854816098_n.jpg`}
      imageAlt="Instalator autorizat centrala termica"
      lede="Centralele termice reprezintă soluția ideală pentru asigurarea confortului termic și a apei calde menajere în orice locuință. Eficiente, economice și ușor de controlat, acestea oferă independență față de sistemele centralizate și permit reglarea temperaturii în funcție de nevoile fiecărei familii."
      tocItems={TOC_ITEMS}
      onNavigate={onNavigate}
    >
      <p className="m-0 first-letter:text-[300%] text-justify first-letter:float-left first-letter:font-bold first-letter:leading-[0.95] first-letter:mr-[0.5ex] first-letter:text-[#3f3f95]">
        În contextul actual, în care confortul termic, eficiența energetică și
        independența față de sistemele centralizate devin tot mai importante,{' '}
        <strong>centrala termică</strong> este una dintre cele mai eficiente soluții
        pentru încălzirea locuinței și asigurarea apei calde menajere.
      </p>

      <h3
        id="confort-termic-permanent"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] text-justify font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>1. Confort termic permanent, adaptat nevoilor tale</strong>
      </h3>
      <p className="m-0 text-justify">
        O centrală termică modernă permite reglarea exactă a temperaturii în funcție de
        preferințele familiei și condițiile exterioare. Astfel, te bucuri de{' '}
        <strong>căldură constantă în toate camerele</strong> și de apă caldă disponibilă
        oricând – fără fluctuații, fără pauze și fără dependență de orarul furnizorilor
        externi.
      </p>

      <h3
        id="independenta-sisteme"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] text-justify font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>2. Independență față de sistemele centralizate</strong>
      </h3>
      <p className="m-0 text-justify">
        Prin instalarea unei centrale termice, devii{' '}
        <strong>independent de rețelele publice de termoficare</strong>, care pot avea
        întreruperi, pierderi pe traseu sau tarife instabile. Ai control total asupra
        consumului și costurilor, iar eventualele revizii sau lucrări nu îți afectează
        confortul.
      </p>

      <h3
        id="eficienta-energetica"
        className="scroll-mt-[150px] text-[22px] md:text-[24px]  text-justify font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>3. Eficiență energetică și costuri reduse</strong>
      </h3>
      <p className="m-0 text-justify">
        Modelele moderne, mai ales cele în <strong>condensare</strong>, oferă o eficiență
        termică ridicată, transformând o cantitate mai mare de energie în căldură utilă.
        Acest lucru se traduce prin:
      </p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5">
        <li>
          <strong>facturi lunare mai mici</strong>,
        </li>
        <li>
          <strong>consum redus de gaz</strong> sau curent,
        </li>
        <li>
          și un <strong>impact scăzut asupra mediului</strong>.
        </li>
      </ul>

      <h3
        id="solutii-flexibile"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] text-justify font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>4. Soluții flexibile, pentru orice tip de locuință</strong>
      </h3>
      <p className="m-0 text-justify">
        Centralele termice sunt disponibile într-o gamă variată de modele și puteri,
        adaptabile atât pentru apartamente, cât și pentru case individuale. Se pot conecta
        ușor la instalații de radiatoare, încălzire în pardoseală sau sisteme mixte,
        oferind <strong>versatilitate și adaptabilitate</strong> în funcție de nevoile
        locuinței.
      </p>

      <h3
        id="investitie-termen-lung"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] text-justify font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>5. Investiție pe termen lung</strong>
      </h3>
      <p className="m-0 text-justify">
        Deși presupune o investiție inițială, o centrală termică reprezintă o{' '}
        <strong>soluție durabilă și fiabilă</strong>. Cu întreținere regulată și montaj
        profesionist, durata de viață a unei centrale poate depăși 10-15 ani, oferind în
        acest timp <strong>siguranță, economie și confort</strong> zilnic.
      </p>
      <p className="m-0 text-justify">
        Instalarea unei centrale termice este o decizie inteligentă pentru orice locuință
        modernă. Oferă{' '}
        <strong>
          confort personalizat, autonomie totală, eficiență economică și un plus de
          valoare imobilului
        </strong>
        . Alegând o centrală potrivită și un montaj realizat de specialiști, vei
        transforma locuința ta într-un spațiu cald, sigur și prietenos pe tot parcursul
        anului.
      </p>

      <figure className="m-0 mt-[10px] rounded-[12.5px] overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/481767697_3924858104426589_1933563646784781537_n.jpg`}
          alt="Montaj centrale termice"
          className="w-full h-auto object-cover"
        />
      </figure>

      <figure className="m-0 mt-[10px] rounded-[12.5px] overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/53666086_2301508783428204_4500350209733165056_n-720x960.jpg`}
          alt="Montaj incalzire in pardoseala"
          className="w-full h-auto object-cover"
        />
      </figure>
    </ServiceDetailLayout>
  )
}
