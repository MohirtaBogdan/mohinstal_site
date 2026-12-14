import ServiceDetailLayout from './ServiceDetailLayout'

const TOC_ITEMS = [
  {
    id: 'pompe-de-caldura-eficienta',
    label: 'Pompe de Căldură – Eficiență Energetică la Superlativ pentru Încălzirea Locuinței Tale',
  },
  {
    id: 'ce-este-pompa-caldura',
    label: 'Ce este o pompă de căldură și cum funcționează?',
    isSub: true,
  },
  {
    id: 'avantajele-pompelor',
    label: 'Avantajele utilizării pompelor de căldură',
    isSub: true,
  },
  {
    id: 'ce-tip-se-potriveste',
    label: 'Ce tip de pompă de căldură ți se potrivește?',
    isSub: true,
  },
  {
    id: 'procesul-nostru',
    label: 'Procesul nostru – Simplu și Transparent',
    isSub: true,
  },
  {
    id: 'cui-se-adreseaza',
    label: 'Cui se adresează soluțiile noastre?',
    isSub: true,
  },
]

export default function PompeDeCalduraPage({ onNavigate }) {
  return (
    <ServiceDetailLayout
      title="Pompe de căldură"
      image={`${import.meta.env.BASE_URL}images/air-source-heat-pump-2.2044x1363-1536x1024.jpg`}
      imageAlt="Pompa de caldura instalata la exterior"
      lede="Pompele de căldură sunt soluții moderne și eficiente pentru încălzirea locuinței și a apei menajere, folosind energie regenerabilă din aer, apă sau sol. Asigură economie de până la 75% la facturi, funcționează tot anul și reduc impactul asupra mediului. Confort, eficiență și sustenabilitate într-un singur sistem."
      tocItems={TOC_ITEMS}
      onNavigate={onNavigate}
    >
      <h2
        id="pompe-de-caldura-eficienta"
        className="scroll-mt-[150px] text-[28px] md:text-[32px] font-bold leading-[1.15] text-[#0f0f24] m-0"
      >
        <strong>
          Pompe de Căldură – Eficiență Energetică la Superlativ pentru Încălzirea
          Locuinței Tale
        </strong>
      </h2>

      <h3
        id="ce-este-pompa-caldura"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] mt-[10px] mb-0"
      >
        <strong>Ce este o pompă de căldură și cum funcționează?</strong>
      </h3>

      <p className="m-0 first-letter:text-[300%]  text-justify first-letter:float-left first-letter:font-bold first-letter:leading-[0.95] first-letter:mr-[0.5ex] first-letter:text-[#3f3f95]">
        Pompa de căldură este un sistem inteligent de climatizare care extrage energia
        termică din surse naturale – aer, apă sau sol – și o transformă în căldură pentru
        locuința ta. Tehnologia funcționează pe același principiu ca un frigider, dar în
        sens invers: captează căldura din mediul înconjurător și o transferă în interior,
        asigurând astfel încălzirea eficientă a spațiilor și a apei menajere.
      </p>
      <p className="m-0">
        În funcție de sursa de energie utilizată, există mai multe tipuri de pompe de
        căldură:
      </p>
      <ul className="list-disc pl-[24px] m-0 space-y-1.5 text-justify">
        <li>
          <strong>Aer-aer</strong> (pentru încălzirea și răcirea aerului interior),
        </li>
        <li>
          <strong>Aer-apă</strong> (pentru încălzirea prin pardoseală/radiatoare și apă
          caldă menajeră),
        </li>
        <li>
          <strong>Sol-apă</strong> (cu captatori verticali sau orizontali),
        </li>
        <li>
          <strong>Apă-apă</strong> (din pânza freatică).
        </li>
      </ul>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="avantajele-pompelor"
        className="scroll-mt-[150px] text-justify text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Avantajele utilizării pompelor de căldură</strong>
      </h3>
      <ul className="list-disc pl-[24px] m-0 space-y-3 text-justify">
        <li>
          <strong>Economii semnificative la facturile de energie</strong>
          <br />
          Pompele de căldură pot reduce consumul de energie cu până la 75%, fiind de 3-5
          ori mai eficiente decât sistemele clasice pe gaz sau electricitate.
        </li>
        <li>
          <strong>Sistem 3 în 1: încălzire, răcire și apă caldă</strong>
          <br />
          Un singur echipament asigură confortul termic pe tot parcursul anului,
          indiferent de sezon.
        </li>
        <li>
          <strong>Fără emisii directe și prietenoase cu mediul</strong>
          <br />
          Pompele de căldură nu ard combustibili fosili și contribuie la reducerea
          amprentei de carbon, fiind una dintre cele mai ecologice soluții de încălzire.
        </li>
        <li>
          <strong>Energie regenerabilă, eligibilă pentru finanțări</strong>
          <br />
          Sistemele sunt recunoscute ca tehnologii verzi și pot fi subvenționate prin
          programe guvernamentale precum <strong>Casa Verde</strong> sau fonduri
          europene.
        </li>
        <li>
          <strong>Compatibilitate cu surse de energie solară</strong>
          <br />
          Poate fi integrată cu panouri fotovoltaice sau solare termice pentru un sistem
          complet autonom energetic.
        </li>
        <li>
          <strong>Fiabilitate și durată lungă de viață</strong>
          <br />
          Cu o întreținere minimă, o pompă de căldură de calitate are o durată de viață de
          peste 20 de ani și vine cu garanții extinse.
        </li>
      </ul>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="ce-tip-se-potriveste"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Ce tip de pompă de căldură ți se potrivește?</strong>
      </h3>
      <ul className="list-disc pl-[24px] m-0 space-y-2 text-justify">
        <li>
          <strong>Aer-apă</strong> – cel mai popular sistem, ideal pentru locuințe
          rezidențiale. Instalare ușoară, randament excelent, costuri accesibile.
        </li>
        <li>
          <strong>Soluții geotermale (sol-apă)</strong> – randament superior în orice
          sezon, ideal pentru construcții noi sau spații cu teren disponibil pentru
          foraje.
        </li>
        <li>
          <strong>Pompe de căldură hibride</strong> – combinație între pompă și centrală
          pe gaz pentru eficiență maximă în condiții meteo extreme.
        </li>
        <li>
          <strong>Pompe de căldură reversibile</strong> – oferă atât căldură iarna, cât și
          răcire vara, înlocuind aerul condiționat.
        </li>
      </ul>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="procesul-nostru"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Procesul nostru – Simplu și Transparent</strong>
      </h3>
      <ol className="list-decimal pl-[24px] m-0 space-y-2 text-justify">
        <li>
          <strong>Analiză energetică </strong> – evaluăm consumul actual, izolația și
          tipul de imobil.
        </li>
        <li>
          <strong>Soluție personalizată</strong> – alegem împreună sistemul optim, în
          funcție de necesarul termic și buget.
        </li>
        <li>
          <strong>Montaj profesionist și rapid</strong> – cu echipe specializate,
          respectând cele mai înalte standarde.
        </li>
        <li>
          <strong>Punere în funcțiune și instruire</strong> – te ajutăm să înțelegi
          perfect funcționarea sistemului tău.
        </li>
        <li>
          <strong>Service și mentenanță</strong> – oferim suport tehnic și întreținere
          periodică pentru performanță de durată.
        </li>
      </ol>

      <hr className="border-0 border-t border-[#0f0f24]/15 my-[5px]" />

      <h3
        id="cui-se-adreseaza"
        className="scroll-mt-[150px] text-[22px] md:text-[24px] text-justify font-bold leading-[1.2] text-[#0f0f24] m-0"
      >
        <strong>Cui se adresează soluțiile noastre?</strong>
      </h3>
      <p className="m-0">
        🏠 <strong>Locuințe individuale și vile</strong>
        <br />
        🏢 <strong>Clădiri de birouri și spații comerciale</strong>
        <br />
        🏨 <strong>Hoteluri și pensiuni</strong>
        <br />
        🏫 <strong>Instituții publice și școli</strong>
        <br />
        🌱 <strong>Construcții sustenabile sau pasive</strong>
      </p>
    </ServiceDetailLayout>
  )
}
