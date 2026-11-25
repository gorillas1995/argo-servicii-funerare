/** Published Romanian articles. Copy uses only facts already on the site. */

export type BlogSection = {
  heading: string
  paragraphs: string[]
  /** Optional list rendered after the paragraphs. Ordered when steps matter. */
  list?: { ordered: boolean; items: string[] }
}

export type BlogFaq = {
  question: string
  answer: string
}

export type BlogPost = {
  slug: string
  /** Visible H1. */
  title: string
  metaTitle: string
  description: string
  excerpt: string
  /** ISO date (YYYY-MM-DD), Bucharest publication day. */
  datePublished: string
  dateModified: string
  /** Search query the article is written to answer. */
  query: string
  sections: BlogSection[]
  faqs: BlogFaq[]
}

/**
 * Author-written internal links use [label](/path).
 * The renderer accepts only same-site paths, not arbitrary HTML.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'servicii-funerare-bucuresti',
    title: 'Servicii funerare București: ce organizează o agenție și în ce ordine',
    metaTitle: 'Servicii funerare București: ce includ și cum decurg | Argo',
    description:
      'Ce cuprind serviciile funerare în București: constatare, acte, transport, capelă, înhumare sau incinerare. Agenția Funerară Argo, non-stop, 0785.165.165.',
    excerpt:
      'Ordinea în care se organizează un serviciu funerar în București, de la primul apel până la ceremonie, și ce preia Agenția Funerară Argo.',
    datePublished: '2026-11-25',
    dateModified: '2026-11-25',
    query: 'servicii funerare bucuresti',
    sections: [
      {
        heading: 'Ce înseamnă un serviciu funerar complet în București',
        paragraphs: [
          'Când o familie caută servicii funerare în București, are nevoie de o ordine limpede. Un serviciu complet înseamnă că aceeași echipă poate coordona constatarea, documentele, transportul, pregătirea persoanei decedate și ceremonia, fie că alegeți înhumarea, fie incinerarea. Nu este nevoie să adunați singuri fiecare furnizor.',
          'Agenția Funerară Argo este o firmă de pompe funebre înființată în 1992, autorizată DSP conform Legii 102/2014 și HG 741/2016. Lucrăm în toate cele șase sectoare ale Capitalei și în județul Ilfov. Dispeceratul răspunde non-stop la 0785.165.165. Pagina de [servicii funerare](/servicii-funerare-bucuresti) rămâne locul în care sunt grupate procedurile; acest articol explică succesiunea lor, ca să știți la ce să vă așteptați.',
        ],
      },
      {
        heading: 'Primele ore: constatare, preluare și păstrare',
        paragraphs: [
          'Locul în care s-a produs decesul schimbă primul pas. Acasă, persoana decedată nu se mută până la sosirea medicului. Puteți suna medicul de familie, în timpul programului, sau dispeceratul nostru, care vă spune pe cine trebuie anunțat. La spital, constatarea o face cadrul medical, iar trupul neînsuflețit rămâne la morgă cel puțin 24 de ore, până la ridicarea certificatului constatator și a persoanei decedate. Dacă decesul este brusc, violent sau există îndoieli asupra cauzei, se sună la 112: constatarea o fac poliția și medicina legală.',
          'Din momentul în care ne sunați, vă cerem zona — sectorul sau localitatea din Ilfov — și locul decesului. Echipa se deplasează la adresa indicată. Pregătirea poate include toaletare, igienizare, îmbălsămare și tanatopraxie, făcute de personal medical autorizat, apoi așezarea în sicriu. Când ceremonia nu are loc imediat, se poate folosi un capac frigorific. Nimic din aceste etape nu trebuie decis în grabă: prima discuție este informativă, iar dumneavoastră alegeți ritmul.',
        ],
      },
      {
        heading: 'Actele pe care le poate prelua agenția',
        paragraphs: [
          'După certificatul medical constatator urmează înregistrarea decesului la Starea Civilă a sectorului în care s-a produs decesul, nu la sectorul de domiciliu. De acolo se eliberează certificatul de deces și adeverința de înhumare sau de incinerare. Lista de documente, termenele și diferența dintre decesul acasă și cel de la spital sunt explicate în articolul despre [documentele necesare după un deces în București](/blog/documente-necesare-deces-bucuresti) și în [ghidul pentru familie](/informatii-servicii-funerare).',
          'În practică, familiile ne cer sprijin pentru trei dosare distincte. Le ținem separate, ca să nu se amestece actele de stare civilă cu cele de la pensii sau cu cele de la cimitir.',
        ],
        list: {
          ordered: false,
          items: [
            'Actele de stare civilă: certificatul de deces, adeverința de înhumare sau de incinerare și avizele sanitare de la DSP, când sunt necesare.',
            'Dosarul pentru ajutorul de înmormântare la Casa Națională de Pensii Publice, pe baza certificatului de deces și, când este cazul, a talonului de pensie.',
            'Documentația pentru incinerare și pentru locul de veci, la crematoriu sau la administrația cimitirului.',
          ],
        },
      },
      {
        heading: 'Transport, capelă și desfășurarea ceremoniei',
        paragraphs: [
          'Transportul funerar se face cu autospeciale omologate, în București, în Ilfov și în țară. Pentru cortegiu putem pune la dispoziție microbuze. Dacă sicriul sosește din străinătate, preluarea se poate face din zona cargo a aeroporturilor Henri Coandă (Otopeni) sau Aurel Vlaicu (Băneasa). Repatrierea — pașaport mortuar, sicriu sigilat și documente de vamă — este descrisă pe pagina de [repatriere](/repatriere-decedati-romania).',
          'Ceremonia se stabilește împreună cu familia. Putem organiza depunerea la capela cimitirului sau la biserica parohială, prezența preotului, a dascălului și a corului pentru slujba de înhumare, precum și pomana: colivă, colaci și pachete de dulce sau de post. Tradiția se respectă în măsura în care o cere familia. Nu impunem un tipar unic.',
        ],
      },
      {
        heading: 'Înhumare sau incinerare',
        paragraphs: [
          'Ambele variante se pot organiza în București. Înhumarea presupune un loc de veci — deja deținut sau concesionat — și adeverința eliberată odată cu certificatul de deces. Îmbălsămarea este necesară dacă persoana decedată este depusă la capelă sau transportată în altă localitate; medicul eliberează certificatul de îmbălsămare.',
          'Incinerarea adaugă programarea la crematoriu și documentele cerute acolo. La final, familia primește urna. Alegerea nu trebuie făcută în primul telefon. Vă spunem ce act cere fiecare variantă și ce se schimbă la transport, apoi confirmați dumneavoastră.',
        ],
      },
      {
        heading: 'Produse, pachete și ce influențează costul',
        paragraphs: [
          'Pe lângă organizare, o agenție pune la dispoziție produsele folosite la ceremonie: sicrie, coroane și jerbe, batiste, prosoape, lumânări, cruci, urne, colivă și pachete pentru pomană. Gama este pe pagina de [produse funerare](/pompe-funebre-bucuresti). Pachetele Argo includ deja elementele esențiale; restul se adaugă doar dacă le doriți.',
          'Costul depinde de tipul sicriului, de distanța de transport, de depunerea la capelă, de coroane și de alegerea între înhumare și incinerare. Pe pagina de [prețuri](/preturi-servicii-funerare-bucuresti) vedeți pachetele și puteți configura unul după situație. Nu publicăm aici sume, ca să nu dublăm lista care se actualizează acolo. La telefon, 0785.165.165, primiți o estimare înainte de confirmare. Pachetele pot fi discutate și în raport cu ajutorul de deces aferent talonului de pensie; diferența și actele vi le explicăm concret, pentru cazul dumneavoastră.',
        ],
      },
      {
        heading: 'București, cele șase sectoare și Ilfov',
        paragraphs: [
          'Intervenim în tot orașul, dar spitalele, capelele și timpul de deplasare diferă de la un sector la altul. De aceea fiecare zonă are o pagină proprie, cu cartierele, preluarea de la morgă și depunerea la capelă:',
        ],
        list: {
          ordered: false,
          items: [
            '[Servicii funerare Sector 1](/servicii-funerare-sector-1)',
            '[Servicii funerare Sector 2](/servicii-funerare-sector-2)',
            '[Servicii funerare Sector 3](/servicii-funerare-sector-3)',
            '[Servicii funerare Sector 4](/servicii-funerare-sector-4)',
            '[Servicii funerare Sector 5](/servicii-funerare-sector-5)',
            '[Servicii funerare Sector 6](/servicii-funerare-sector-6)',
            '[Servicii funerare în județul Ilfov](/servicii-funerare-judetul-ilfov)',
          ],
        },
      },
      {
        heading: 'Cum ne contactați',
        paragraphs: [
          'Un singur număr este suficient: 0785.165.165, telefon sau WhatsApp, zi și noapte. Spuneți sectorul sau localitatea și dacă decesul a avut loc acasă, la spital sau în altă situație. Adresa afișată pe pagina principală este Strada Ivo Andric, nr. 6, Sector 3, București; paginile de sector indică adresa folosită pentru zona respectivă. Pentru o discuție fără grabă, pagina de [contact](/firma-pompe-funebre) reunește aceleași date.',
          'Agenția există din 1992 și a organizat funeraliile a peste 25.000 de persoane. Experiența nu înlocuiește o explicație clară. La fiecare apel reluăm pașii care vă privesc pe dumneavoastră, fără să presupunem că ați mai trecut prin ei.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Serviciile funerare sunt disponibile și noaptea?',
        answer:
          'Da. Dispeceratul Agenției Funerare Argo răspunde non-stop, în București și în Ilfov, la 0785.165.165.',
      },
      {
        question: 'Puteți organiza și incinerarea, nu doar înhumarea?',
        answer:
          'Da. Organizăm procesiuni de înhumare și de incinerare, inclusiv documentația pentru crematoriu. Urna se predă familiei la final.',
      },
      {
        question: 'Acoperiți toate sectoarele Bucureștiului?',
        answer:
          'Da. Acoperim Sector 1, 2, 3, 4, 5 și 6, plus județul Ilfov. Fiecare zonă are o pagină cu detalii locale.',
      },
    ],
  },
  {
    slug: 'documente-necesare-deces-bucuresti',
    title: 'Documente necesare după un deces în București',
    metaTitle: 'Documente necesare deces București: pași și acte | Argo',
    description:
      'Ce documente sunt necesare după un deces în București: certificat constatator, certificat de deces, adeverință de înhumare sau incinerare și dosarul de ajutor.',
    excerpt:
      'Diferența dintre certificatul constatator și certificatul de deces, unde se declară decesul în București și ce acte pregătim împreună cu familia.',
    datePublished: '2026-11-25',
    dateModified: '2026-11-25',
    query: 'documente necesare deces bucuresti',
    sections: [
      {
        heading: 'Două documente care nu trebuie confundate',
        paragraphs: [
          'După un deces apar, aproape imediat, două acte cu nume apropiate. Certificatul medical constatator al decesului este eliberat de medic și consemnează constatarea. Certificatul de deces este actul de stare civilă, eliberat de primărie după ce decesul a fost declarat. Fără primul nu se poate înregistra decesul. Fără al doilea nu se poate face înhumarea sau incinerarea și nu se depune dosarul pentru ajutorul de deces.',
          'În București, declarația se face la Serviciul de Stare Civilă al sectorului în raza căruia s-a produs decesul, nu automat la sectorul în care persoana avea domiciliul. Această distincție evită un drum inutil. Articolul de față urmează pașii pe care îi folosim la consiliere. Pentru organizarea ceremoniei, vedeți [serviciile funerare în București](/servicii-funerare-bucuresti) și [ghidul cu primii pași](/informatii-servicii-funerare).',
        ],
      },
      {
        heading: 'Dacă decesul a avut loc acasă',
        paragraphs: [
          'Nu mutați persoana decedată până la sosirea medicului. În timpul programului puteți suna medicul de familie. În afara programului, sunați dispeceratul Argo la 0785.165.165 sau serviciul de ambulanță, iar medicul eliberează certificatul medical constatator. Pentru eliberare sunt utile actul de identitate al persoanei decedate, certificatul de naștere și, dacă este cazul, certificatul de căsătorie, plus fișa sau istoricul medical care arată bolile cunoscute.',
          'Dacă decesul a fost brusc, violent sau există suspiciuni privind cauza, sunați imediat la 112. Constatarea o fac poliția și Institutul de Medicină Legală. În această situație nu se eliberează constatatorul pe aceeași cale ca la un deces din cauze naturale, iar înregistrarea la Starea Civilă cere și dovada că poliția sau parchetul a fost sesizat.',
        ],
      },
      {
        heading: 'Dacă decesul a avut loc la spital',
        paragraphs: [
          'Cadrul medical constată decesul și eliberează certificatul medical constatator. Trupul neînsuflețit este depus la morga spitalului cel puțin 24 de ore. Aparținătorii se prezintă la morgă cu actele de identitate, pentru ridicarea certificatului constatator și pentru preluare.',
          'Spitalele diferă de la un sector la altul. Pe paginile de sector notăm unitățile de la care facem preluarea și capelele la care putem depune: [Sector 1](/servicii-funerare-sector-1), [Sector 2](/servicii-funerare-sector-2), [Sector 3](/servicii-funerare-sector-3), [Sector 4](/servicii-funerare-sector-4), [Sector 5](/servicii-funerare-sector-5) și [Sector 6](/servicii-funerare-sector-6). În Ilfov, procedura de stare civilă ține de localitatea în care s-a produs decesul; acoperirea noastră este pe pagina de [servicii funerare Ilfov](/servicii-funerare-judetul-ilfov).',
        ],
      },
      {
        heading: 'Declararea la Starea Civilă a sectorului',
        paragraphs: [
          'Cu certificatul constatator în original, decesul se înregistrează la oficiul de stare civilă al primăriei pe raza căreia s-a produs. În ghidul Argo notăm două termene pe care le folosim la consiliere: 3 zile de la data decesului pentru cauze naturale și 48 de ore când este vorba de sinucidere, accident, moarte violentă sau de o persoană găsită. Înainte de drum, confirmați termenul la ghișeul sectorului respectiv. Pentru cauzele violente, oficiul cere și dovada sesizării poliției sau parchetului.',
          'Certificatul de deces se eliberează persoanei îndreptățite, de regulă unui membru al familiei care poate dovedi legătura. Nu trimiteți pe oricine la ghișeu doar cu o copie a buletinului. Dacă un act al persoanei decedate lipsește, spuneți-ne înainte: uneori oficiul acceptă o declarație scrisă privind motivul, dar acest lucru se confirmă la sectorul competent, nu se presupune.',
        ],
      },
      {
        heading: 'Actele pe care le adunăm pentru declarație',
        paragraphs: [
          'Lista de mai jos este cea pe care o parcurgem cu familia. Originalele rămân la dumneavoastră până în momentul în care oficiul le cere; noi vă spunem ce se depune și ce se păstrează în copie.',
        ],
        list: {
          ordered: true,
          items: [
            'Certificatul medical constatator al decesului, în original.',
            'Actul de identitate al persoanei decedate, în original.',
            'Certificatul de naștere și, dacă este cazul, certificatul de căsătorie, în original și copie.',
            'Livretul militar, dacă este cazul, pentru bărbații sub 60 de ani.',
            'Actul de identitate al persoanei care declară decesul, în original și copie.',
          ],
        },
      },
      {
        heading: 'Adeverința de înhumare sau de incinerare',
        paragraphs: [
          'Odată cu certificatul de deces, Starea Civilă eliberează adeverința care permite ceremonia aleasă. Fără ea, cimitirul sau crematoriul nu poate primi persoana decedată. Pentru înhumare mai este nevoie de dovada locului de veci sau de contractul de concesiune, pe care îl stabiliți cu administrația cimitirului. Pentru incinerare se adaugă documentația cerută de crematoriu.',
          'Îmbălsămarea este obligatorie dacă trupul urmează să fie depus la capelă sau transportat în altă localitate. Medicul eliberează un certificat de îmbălsămare, distinct de certificatul de deces. Transportul în afara localității și depunerea la capelă se leagă de aceste avize; le includem în organizare, nu le lăsăm să apară în dimineața ceremoniei.',
        ],
      },
      {
        heading: 'Ajutorul de deces',
        paragraphs: [
          'Ajutorul de înmormântare se solicită la Casa Națională de Pensii Publice. În dosar intră, de regulă, certificatul de deces și, când persoana decedată era pensionară, talonul de pensie, împreună cu actul de identitate al solicitantului. Pachetele Argo pot fi discutate în raport cu acest ajutor. Nu promitem o sumă fixă în acest articol: valoarea și încadrarea vi le explicăm la telefon, pe cazul concret, apoi le regăsiți și la [prețuri](/preturi-servicii-funerare-bucuresti).',
          'Pregătirea dosarului nu înlocuiește depunerea la casa de pensii competentă. Vă spunem ce semnătură este a familiei și ce putem completa noi, ca să nu se întoarcă dosarul pentru o pagină lipsă.',
        ],
      },
      {
        heading: 'Când dosarul trece prin medicina legală',
        paragraphs: [
          'Nu orice deces urmează drumul medicului de familie sau al spitalului. Accidentul, suspiciunea asupra cauzei și situațiile în care persoana este găsită cer intervenția poliției și a medicinei legale. Până la eliberarea de către procuror sau de către institut, nu se poate stabili ora ceremoniei. În aceste cazuri, rolul nostru este să ținem legătura cu familia și să reluăm documentele de îndată ce trupul poate fi preluat.',
          'Dacă decesul a avut loc în străinătate, actele sunt altele: certificat constatator din țara respectivă, certificat de deces internațional, pașaport mortuar, certificat de îmbălsămare și autorizație de transport. Le detaliem pe pagina de [repatriere](/repatriere-decedati-romania), nu le amestecăm cu declarația de la un sector din București.',
        ],
      },
      {
        heading: 'Cum vă însoțim la dosar',
        paragraphs: [
          'Puteți strânge actele singuri, folosind lista de mai sus, sau ne puteți suna ca să o parcurgem împreună. La 0785.165.165, non-stop, cerem doar sectorul, locul decesului și ce document aveți deja în mână. Restul îl ordonăm: constatator, stare civilă, adeverință, apoi ajutorul de deces și cimitirul sau crematoriul.',
          'Agenția Funerară Argo, înființată în 1992, este autorizată DSP. Adresa de pe pagina principală este Strada Ivo Andric, nr. 6, Sector 3, București. Pentru o programare sau pentru a trimite o fotografie a unui act pe WhatsApp, același număr este pe pagina de [contact](/firma-pompe-funebre). Despre firmă, pe scurt, scrie pagina [Despre noi](/agentia-funerara-argo).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Unde se declară decesul în București?',
        answer:
          'La Serviciul de Stare Civilă al sectorului în care s-a produs decesul, nu neapărat la sectorul de domiciliu al persoanei decedate.',
      },
      {
        question: 'În cât timp trebuie declarat decesul?',
        answer:
          'Pentru cauze naturale, ghidul nostru notează termenul de 3 zile. Pentru deces violent, accident sau persoană găsită, același ghid notează 48 de ore, iar Starea Civilă cere și dovada sesizării poliției sau parchetului. Confirmați termenul la sectorul unde s-a produs decesul.',
      },
      {
        question: 'Ne ajutați cu dosarul pentru ajutorul de deces?',
        answer:
          'Da. Pregătim dosarul pentru ajutorul de înmormântare la Casa Națională de Pensii Publice, pe baza certificatului de deces și, când este cazul, a talonului de pensie. Actele vi le explicăm la 0785.165.165.',
      },
    ],
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

/** Fixed calendar date, without a timezone shift off the publication day. */
export function formatBlogDate(isoDate: string): string {
  return new Intl.DateTimeFormat('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))
}
