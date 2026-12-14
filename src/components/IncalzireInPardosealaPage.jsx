import ServiceDetailLayout from './ServiceDetailLayout'

const TOC_ITEMS = [
  {
    id: 'incalzire-pardoseala-confort',
    label: 'Încălzirea în pardoseală – confortul modern care pornește de la bază',
  },
  { id: 'cum-functioneaza', label: 'Cum funcționează?', isSub: true },
  { id: 'avantajele-incalzirii', label: 'Avantajele încălzirii în pardoseală' },
  { id: 'confort-termic-superior', label: '1. Confort termic superior', isSub: true },
  { id: 'eficienta-energetica-ridicata', label: '2. Eficiență energetică ridicată', isSub: true },
  { id: 'spatiu-liber-estetic', label: '3. Spațiu liber și estetic', isSub: true },
  { id: 'mediu-mai-sanatos', label: '4. Mediu mai sănătos', isSub: true },
  {
    id: 'compatibilitate-surse-regenerabile',
    label: '5. Compatibilitate cu surse regenerabile',
    isSub: true,
  },
  {
    id: 'intretinere-redusa-durabilitate',
    label: '6. Întreținere redusă și durabilitate',
    isSub: true,
  },
  { id: 'pentru-cine-potrivita', label: 'Pentru cine este potrivită?' },
  { id: 'concluzie', label: 'Concluzie' },
]

export default function IncalzireInPardosealaPage({ onNavigate }) {
  return (
    <ServiceDetailLayout
      title="Încălzire în pardoseala"
      image={`${import.meta.env.BASE_URL}images/WhatsApp-Image-2025-06-05-at-15.13.10_d9ca084d.jpg`}
      imageAlt="Sistem de încălzire în pardoseală"
      lede="Încălzirea în pardoseală oferă un confort termic uniform, eficiență energetică ridicată și un design liber de radiatoare. Este soluția modernă, elegantă și economică pentru orice locuință."
      tocItems={TOC_ITEMS}
      onNavigate={onNavigate}
    >
      <h2
        id="incalzire-pardoseala-confort"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>Încălzirea în pardoseală – confortul modern care pornește de la bază</strong>
      </h2>

      <p className="m-0 first-letter:text-[300%] text-justify first-letter:float-left first-letter:font-bold first-letter:leading-[0.95] first-letter:mr-[0.5ex] first-letter:text-[#3f3f95]">
        Încălzirea în pardoseală este una dintre cele mai eficiente și elegante soluții de
        climatizare interioară, ideală atât pentru locuințele moderne, cât și pentru
        spațiile comerciale sau de birouri. Acest sistem funcționează prin distribuirea
        căldurii de-a lungul întregii suprafețe a podelei, asigurând un climat constant
        și confortabil în fiecare colț al încăperii.
      </p>
      <p className="m-0">
        Sistemul poate fi de două tipuri: <strong>cu agent termic (apă caldă)</strong>{' '}
        sau <strong>electric</strong>, fiecare fiind ales în funcție de nevoile specifice
        ale clădirii și sursa de energie disponibilă.
      </p>

      <h3
        id="cum-functioneaza"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>Cum funcționează?</strong>
      </h3>
      <p className="m-0 text-justify">
        În varianta cu agent termic, un sistem de țevi instalate sub pardoseală circulă
        apă caldă provenită de la o centrală termică sau o pompă de căldură. În varianta
        electrică, rezistențele sau cablurile electrice instalate sub finisajul
        pardoselii degajă căldură atunci când sunt alimentate cu energie. Ambele variante
        asigură o <strong>distribuție uniformă a căldurii</strong>, începând de la nivelul
        podelei, ceea ce oferă un confort de neegalat comparativ cu sistemele clasice pe
        bază de radiatoare.
      </p>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h2
        id="avantajele-incalzirii"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>Avantajele încălzirii în pardoseală</strong>
      </h2>

      <h3
        id="confort-termic-superior"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>1. Confort termic superior</strong>
      </h3>
      <p className="m-0 text-justify">
        Căldura este emisă uniform pe întreaga suprafață a camerei, menținând o
        temperatură constantă, ideală pentru starea de bine. Nu mai există zone reci sau
        supraincălzite.
      </p>

      <h3
        id="eficienta-energetica-ridicata"
        className="scroll-mt-[150px] text-[22px] text-justify md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>2. Eficiență energetică ridicată</strong>
      </h3>
      <p className="m-0">
        Fiind un sistem cu temperatură joasă, încălzirea în pardoseală funcționează optim
        chiar și la 30–40°C. Astfel, se consumă mai puțină energie comparativ cu
        radiatoarele care necesită apă la 60–80°C, ducând la{' '}
        <strong>reduceri semnificative ale costurilor de încălzire</strong>.
      </p>

      <h3
        id="spatiu-liber-estetic"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>3. Spațiu liber și estetic</strong>
      </h3>
      <p className="m-0 text-justify">
        Fără radiatoare vizibile, pereții rămân complet liberi, oferind libertate totală
        în amenajarea spațiului. Este o soluție ideală pentru designul interior modern și
        minimalist.
      </p>

      <h3
        id="mediu-mai-sanatos"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>4. Mediu mai sănătos</strong>
      </h3>
      <p className="m-0 text-justify">
        Încălzirea în pardoseală reduce circulația aerului și a prafului, ceea ce înseamnă
        mai puțini alergeni în încăpere. Este o opțiune excelentă pentru familii cu copii,
        vârstnici sau persoane cu probleme respiratorii.
      </p>

      <h3
        id="compatibilitate-surse-regenerabile"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>5. Compatibilitate cu surse regenerabile</strong>
      </h3>
      <p className="m-0 text-justify">
        Este sistemul perfect pentru a fi integrat cu <strong>pompe de căldură</strong>,{' '}
        <strong>panouri solare</strong> sau <strong>sisteme fotovoltaice</strong>,
        contribuind astfel la un stil de viață mai sustenabil și la reducerea amprentei de
        carbon.
      </p>

      <h3
        id="intretinere-redusa-durabilitate"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>6. Întreținere redusă și durabilitate</strong>
      </h3>
      <p className="m-0 text-justify">
        Sistemele de încălzire în pardoseală sunt proiectate să reziste zeci de ani, iar
        intervențiile sunt rare, mai ales în cazul montajului corect realizat. Este o
        investiție pe termen lung, cu beneficii constante.
      </p>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h2
        id="pentru-cine-potrivita"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>Pentru cine este potrivită?</strong>
      </h2>
      <p className="m-0 text-justify">
        Încălzirea în pardoseală este recomandată atât pentru locuințe noi, cât și pentru
        renovări majore. Se pretează în special pentru:
      </p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5">
        <li>case individuale,</li>
        <li>apartamente moderne,</li>
        <li>vile,</li>
        <li>spații comerciale,</li>
        <li>săli de sport sau spa-uri,</li>
        <li>birouri sau clădiri administrative.</li>
      </ul>

      <div className="flex flex-col gap-[16px] mt-[10px]">
        <figure className="m-0 rounded-[12.5px] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/WhatsApp-Image-2025-06-05-at-15.13.10_9bba6337-720x960.jpg`}
            alt="incalzire in pardoseala"
            className="w-full h-auto object-cover"
          />
        </figure>
        <figure className="m-0 rounded-[12.5px] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/WhatsApp-Image-2025-06-05-at-15.13.11_82008c76-720x960.jpg`}
            alt="incalzire in pardoseala"
            className="w-full h-auto object-cover"
          />
        </figure>
        <figure className="m-0 rounded-[12.5px] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/WhatsApp-Image-2025-06-05-at-15.13.10_d9ca084d.jpg`}
            alt="incalzire in pardoseala"
            className="w-full h-auto object-cover"
          />
        </figure>
      </div>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h2
        id="concluzie"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>Concluzie</strong>
      </h2>
      <p className="m-0 text-justify">
        Încălzirea în pardoseală oferă un echilibru perfect între{' '}
        <strong>confort, estetică, eficiență și sănătate</strong>. Este o soluție care
        transformă orice spațiu într-un mediu cald și primitor, adaptat cerințelor vieții
        moderne. Cu un montaj profesionist și o proiectare corectă, acest sistem devine
        una dintre cele mai inteligente investiții pentru confortul pe termen lung al
        locuinței tale.
      </p>
    </ServiceDetailLayout>
  )
}
