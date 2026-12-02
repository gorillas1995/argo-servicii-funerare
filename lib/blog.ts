/**
 * Published Romanian articles.
 * Death-benefit amounts follow Law 44/2026 from 30 March 2026 and Law 10/2025
 * for deaths earlier that year. The sum due is the one in force on the date of death.
 */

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
  /** Short label in the related-pages list on the other articles. */
  navLabel: string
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
    dateModified: '2026-12-03',
    query: 'servicii funerare bucuresti',
    navLabel: 'Ce includ serviciile',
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
            'Dosarul pentru [ajutorul de deces](/blog/ajutor-de-deces-inmormantare) la casa teritorială de pensii. Actele sunt în [lista pentru dosar](/blog/acte-dosar-ajutor-de-deces).',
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
          'Costul depinde de tipul sicriului, de distanța de transport, de depunerea la capelă, de coroane și de alegerea între înhumare și incinerare. Pe pagina de [prețuri](/preturi-servicii-funerare-bucuresti) vedeți pachetele și puteți configura unul după situație. La telefon, 0785.165.165, primiți o estimare înainte de confirmare. Pachetele pot fi discutate și în raport cu [ajutorul de deces](/blog/ajutor-de-deces-inmormantare); diferența și [actele din dosar](/blog/acte-dosar-ajutor-de-deces) vi le explicăm concret, pentru cazul dumneavoastră.',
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
    dateModified: '2026-12-03',
    query: 'documente necesare deces bucuresti',
    navLabel: 'Documente necesare',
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
          'Ajutorul de înmormântare se solicită la casa teritorială de pensii. Ce este, cine îl poate cere și ce cuantum este în vigoare sunt în articolul despre [ajutorul de deces](/blog/ajutor-de-deces-inmormantare). Actele dosarului, separate de documentele de stare civilă, sunt în [lista pentru casa de pensii](/blog/acte-dosar-ajutor-de-deces). Pachetele Argo se pot discuta în raport cu acest ajutor; diferența o stabilim pe cazul concret, iar pachetele sunt la [prețuri](/preturi-servicii-funerare-bucuresti).',
          'Pregătim dosarul odată cu depunerea la casa de pensii competentă. Vă spunem ce semnătură este a familiei și ce putem completa noi, ca dosarul să fie complet de la prima predare.',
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
          'Puteți strânge actele singuri, folosind lista de mai sus, sau ne puteți suna ca să o parcurgem împreună. La 0785.165.165, non-stop, cerem doar sectorul, locul decesului și ce document aveți deja în mână. Restul îl ordonăm: constatator, stare civilă, adeverință, apoi [ajutorul de deces](/blog/ajutor-de-deces-inmormantare) și cimitirul sau crematoriul.',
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
          'Da. Pregătim dosarul pentru ajutorul de înmormântare la casa teritorială de pensii. Actele și cuantumul vi le explicăm la 0785.165.165.',
      },
    ],
  },
  {
    slug: 'ajutor-de-deces-inmormantare',
    title: 'Ajutorul de deces (înmormântare): ce este și cum se obține',
    metaTitle: 'Ajutor de deces: ce este și cum se obține | Argo',
    description:
      'Ajutorul de deces, numit și ajutor de înmormântare: cine îl primește, sumele din 2026 și cum se cere la casa de pensii. Agenția Funerară Argo, 0785.165.165.',
    excerpt:
      'Ce este ajutorul de deces, cine poate să-l ceară, ce sume sunt în vigoare din 30 martie 2026 și unde se depune cererea.',
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    query: 'ajutor de deces inmormantare',
    navLabel: 'Ajutorul de deces',
    sections: [
      {
        heading: 'Ce este ajutorul de deces',
        paragraphs: [
          'Ajutorul de deces este o prestație de asigurări sociale, plătită din bugetul asigurărilor sociale de stat. În familie i se spune adesea ajutor de înmormântare. Legea nr. 360/2023 îl acordă o singură dată, unei singure persoane, pentru cheltuielile făcute cu ocazia decesului. Cererea se depune la casa teritorială de pensii, la ghișeu sau online.',
          'Dosarul pornește de la certificatul de deces și de la înscrisurile care arată cine a suportat cheltuielile. Când persoana decedată era asigurată sau pensionară, Legea nr. 360/2023 acordă ajutorul fără să ceară un stagiu minim de cotizare. Înainte de acest dosar, decesul se înregistrează la Starea Civilă. Pașii sunt în articolul despre [documentele necesare după un deces în București](/blog/documente-necesare-deces-bucuresti).',
        ],
      },
      {
        heading: 'Cât este ajutorul de deces în 2026',
        paragraphs: [
          'Legea bugetului stabilește cuantumul în fiecare an. Din 30 martie 2026, Legea nr. 44/2026 fixează 9.192 lei când a decedat asiguratul sau pensionarul și 4.596 lei când a decedat un membru de familie care nu era asigurat sau pensionar. Suma pentru membrul de familie este jumătate din cea dintâi.',
          'Data care contează este data decesului. Pentru un deces între 1 ianuarie și 29 martie 2026, cuantumurile rămân cele din Legea nr. 10/2025: 8.620 lei, respectiv 4.310 lei. Casa de pensii plătește nivelul în vigoare la data decesului, chiar dacă dosarul se depune mai târziu. La telefon punem suma lângă pachetul pe care îl discutați, iar pachetele sunt pe pagina de [prețuri](/preturi-servicii-funerare-bucuresti).',
        ],
      },
      {
        heading: 'În ce situații se acordă',
        paragraphs: [
          'Ajutorul se acordă la decesul asiguratului sau al pensionarului din sistemul public de pensii. Se acordă și dacă persoana decedată a avut calitatea de asigurat în ultimele 6 luni dinaintea decesului, indiferent de stagiul realizat în acele luni. Intră și persoana aflată în concediu pentru creșterea copilului până la 2 ani, iar pentru copilul cu handicap până la 3 ani sau până la 7 ani, dacă înainte de concediu era asigurată obligatoriu.',
          'A doua situație este decesul unui membru de familie care, la acea dată, nu era asigurat și nici pensionar. Membru de familie, în sensul legii, poate fi soțul sau soția; copilul propriu, adoptat, în plasament sau încredințat, până la 18 ani sau până la 26 de ani dacă își continuă studiile, ori indiferent de vârstă dacă și-a pierdut capacitatea de muncă înainte de aceste vârste; precum și părinții și bunicii oricăruia dintre soți. Pentru copilul de peste 18 ani inapt de muncă se adaugă un act medical de la medicul expert al asigurărilor sociale. Pentru tânărul între 18 și 26 de ani se adaugă adeverința de studii.',
        ],
      },
      {
        heading: 'Cine poate solicita ajutorul de înmormântare',
        paragraphs: [
          'La decesul asiguratului, al pensionarului sau al persoanei din concediul pentru creșterea copilului, ajutorul se plătește unei singure persoane care dovedește că a suportat cheltuielile. Poate fi soțul supraviețuitor, copilul, părintele sau oricare altă persoană, fizică ori juridică. Dovada se face cu înscrisurile admise de lege: factură, contract, chitanță sau declarație, după cum cere dosarul.',
          'La decesul unui membru de familie neasigurat, cererea o face ruda care este asigurată, pensionară sau aflată în concediul pentru creșterea copilului. În cerere se arată că membrul de familie decedat nu era asigurat sau pensionar. Lista pe situații este în articolul despre [actele pentru dosarul de ajutor de deces](/blog/acte-dosar-ajutor-de-deces).',
        ],
      },
      {
        heading: 'Unde se depune cererea',
        paragraphs: [
          'Cererea, împreună cu actele, se depune la casa teritorială de pensii competentă sau online, cu documentele în format digital. O poate duce și un mandatar, cu procură specială.',
          'Competența ține de domiciliu. Dacă a decedat asiguratul sau pensionarul, dosarul este la casa de pensii din raza domiciliului persoanei decedate. Dacă se cere ajutorul pentru un membru de familie neasigurat, dosarul este la casa de pensii din raza domiciliului asiguratului sau pensionarului care îl solicită. În București, casa competentă pentru un domiciliu în Capitală este Casa de Pensii a Municipiului București. În Ilfov, pentru un domiciliu în județ, este Casa Județeană de Pensii Ilfov.',
          'Pentru un deces în străinătate, certificatul emis acolo se înscrie în registrele române de stare civilă, iar ajutorul îl plătește casa la care persoana decedată era în evidență. Actele de aducere în țară sunt pe pagina de [repatriere](/repatriere-decedati-romania).',
        ],
      },
      {
        heading: 'În cât timp se plătește și până când se poate cere',
        paragraphs: [
          'Casa de pensii achită ajutorul în 3 zile lucrătoare de la solicitare. Cererea poate fi făcută în termenul de prescripție de 3 ani, socotit de la data emiterii certificatului de deces.',
          'Cuantumul rămâne cel de la data decesului. Un dosar depus la câteva luni după înmormântare primește suma în vigoare în ziua decesului, inclusiv atunci când legea bugetului a mărit ajutorul între timp. Plata se face la ghișeu, prin virament bancar sau prin mandat poștal. După plată, casa înscrie pe versoul certificatului de deces original mențiunea ACHITAT sau, la virament și la mandat poștal, PLĂTIT, cu data, semnătura și ștampila. Păstrați originalul până la această înscriere: un certificat marcat arată că ajutorul a fost deja încasat.',
        ],
      },
      {
        heading: 'Pensia neîncasată se cere separat',
        paragraphs: [
          'Pensia pe luna decesului și drepturile restante neîncasate de pensionar se cer cu o cerere proprie, distinctă de ajutorul de deces. Le poate primi soțul supraviețuitor, copilul sau părintele. În lipsa lor, le primesc moștenitorii, pe certificatul de moștenitor, dacă drepturile sunt cuprinse în masa succesorală. Termenul este tot de 3 ani, socotit de la data decesului. Cele două dosare se pot depune în aceeași perioadă, cu acte diferite.',
        ],
      },
      {
        heading: 'Cum se leagă de serviciul funerar',
        paragraphs: [
          'Ajutorul este o sumă fixă, destinată cheltuielilor cu decesul. Serviciul funerar se alege separat: constatare, acte, transport, capelă, înhumare sau incinerare. Ordinea este în articolul despre [serviciile funerare în București](/blog/servicii-funerare-bucuresti) și pe pagina de [servicii](/servicii-funerare-bucuresti).',
          'La Agenția Funerară Argo punem cuantumul lângă pachetul discutat și vă spunem diferența înainte de confirmare. Putem pregăti dosarul pentru casa de pensii, inclusiv atunci când familia ne mandatează să îl depunem. La telefon stabilim ce semnați dumneavoastră și ce act emitem noi. Dispeceratul răspunde non-stop la 0785.165.165, în toate sectoarele și în Ilfov. Adresa de pe pagina principală este Strada Ivo Andric, nr. 6, Sector 3. Aceleași date sunt pe pagina de [contact](/firma-pompe-funebre).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Ce este ajutorul de deces?',
        answer:
          'Este o prestație din sistemul public de pensii, numită și ajutor de înmormântare. Se plătește o singură dată persoanei care dovedește că a suportat cheltuielile decesului, pe baza certificatului de deces.',
      },
      {
        question: 'Cât este ajutorul de deces în 2026?',
        answer:
          'Pentru un deces din 30 martie 2026 încoace, Legea nr. 44/2026 stabilește 9.192 lei dacă a decedat asiguratul sau pensionarul și 4.596 lei dacă a decedat un membru de familie neasigurat. Pentru un deces între 1 ianuarie și 29 martie 2026, sumele sunt 8.620 lei și 4.310 lei. Se plătește cuantumul de la data decesului.',
      },
      {
        question: 'Cine poate solicita ajutorul de înmormântare?',
        answer:
          'O singură persoană care a suportat cheltuielile: soțul supraviețuitor, copilul, părintele sau o altă persoană, inclusiv o firmă. Pentru un membru de familie neasigurat, cererea o face ruda asigurată sau pensionară.',
      },
      {
        question: 'Unde se depune cererea în București?',
        answer:
          'La Casa de Pensii a Municipiului București, când domiciliul care dă competența este în București, la ghișeu sau online. Pentru un domiciliu în Ilfov, dosarul este la Casa Județeană de Pensii Ilfov.',
      },
      {
        question: 'În cât timp se plătește ajutorul de deces?',
        answer:
          'În 3 zile lucrătoare de la solicitarea completă. Cererea se poate face în 3 ani de la emiterea certificatului de deces.',
      },
      {
        question: 'Ajutorul acoperă serviciul funerar?',
        answer:
          'Ajutorul este o sumă fixă. O comparăm cu pachetul ales și vă spunem diferența înainte de confirmare, la 0785.165.165.',
      },
    ],
  },
  {
    slug: 'acte-dosar-ajutor-de-deces',
    title: 'Acte pentru dosarul de ajutor de deces: ce cere casa de pensii',
    metaTitle: 'Acte pentru ajutorul de deces: dosarul la pensii | Argo',
    description:
      'Actele pentru ajutorul de deces: cerere, certificat, dovada cheltuielilor și dosarul firmei. Unde se depune în București. Argo, 0785.165.165.',
    excerpt:
      'Lista de acte pentru ajutorul de deces, ce se adaugă când a decedat un membru de familie și cum se depune dosarul la casa de pensii.',
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    query: 'acte ajutor de deces',
    navLabel: 'Actele pentru dosar',
    sections: [
      {
        heading: 'Dosarul de la pensii începe cu certificatul de deces',
        paragraphs: [
          'Casa de pensii deschide ajutorul de deces pe certificatul de deces, actul de stare civilă eliberat după declararea decesului. Certificatul medical constatator rămâne la pasul anterior, la medic și la Starea Civilă. Cum se obțin constatatorul, certificatul și adeverința de înhumare sau de incinerare este explicat la [documentele necesare după un deces în București](/blog/documente-necesare-deces-bucuresti).',
          'Cine primește ajutorul de deces, ce sume sunt în 2026 și în ce termen se plătește sunt în articolul despre [ajutorul de deces (înmormântare)](/blog/ajutor-de-deces-inmormantare). Aici rămân actele, ca să puteți verifica dosarul înainte de ghișeu.',
        ],
      },
      {
        heading: 'Acte pentru ajutorul de deces, când cere o persoană',
        paragraphs: [
          'Când cererea o face o persoană, casa de pensii pornește de la aceeași bază, fie că a decedat asiguratul sau pensionarul, fie un membru de familie neasigurat. Formularul este anexa nr. 11 la normele de aplicare. La ghișeu se prezintă originalele. Pentru depunerea online se încarcă copii digitale lizibile.',
        ],
        list: {
          ordered: true,
          items: [
            'Cerere pentru acordarea ajutorului de deces.',
            'Certificatul de deces, în original și copie.',
            'Actul de identitate al solicitantului, în original și copie.',
            'Dovada că solicitantul a suportat cheltuielile decesului, în original: factură, contract, chitanță sau declarație, după situație.',
          ],
        },
      },
      {
        heading: 'Acte care se adaugă doar în unele dosare',
        paragraphs: [
          'Restul filei depinde de motivul pentru care cereți ajutorul. Le punem în dosar doar când situația le cere.',
          'Pentru un pensionar, ultimul cupon de pensie sau decizia de pensie ajută la identificarea dosarului de pensie. Îl atașăm când îl aveți la îndemână, alături de cerere, certificat, actul solicitantului și dovada cheltuielilor.',
        ],
        list: {
          ordered: false,
          items: [
            'Actele de stare civilă ale solicitantului, dacă dreptul se sprijină pe calitatea de soț, soție sau rudă.',
            'Declarație pe propria răspundere că membrul de familie nu era asigurat sau pensionar la data decesului, când ajutorul se cere pentru o rudă neasigurată.',
            'Adeverință de studii, dacă ruda decedată avea între 18 și 26 de ani și urma o formă de învățământ.',
            'Act medical emis sau vizat de medicul expert al asigurărilor sociale, pentru copilul de peste 18 ani inapt de muncă, cu boala și data la care a apărut.',
            'Dovada calității de asigurat în sistemul public de pensii, când casa nu o are deja în evidență.',
            'Procură specială, dacă dosarul îl depune un mandatar.',
            'Extras de cont, dacă plata se cere în cont bancar.',
          ],
        },
      },
      {
        heading: 'Când dosarul îl depune o firmă de pompe funebre',
        paragraphs: [
          'Legea permite ca ajutorul de deces să fie cerut și de o persoană juridică, dacă aceasta a suportat cheltuielile sau dacă familia o mandatează să depună actele și să încaseze suma. Plata către firmă se face prin virament bancar.',
          'Pentru decesul asiguratului, al pensionarului sau al persoanei din concediul pentru creșterea copilului, formularul este anexa nr. 12-a. În dosar intră cererea, certificatul de deces în original și copie, actul de identitate al reprezentantului, extrasul de cont și, după caz, împuternicirea, contractul de prestări servicii, procura specială și dovada cheltuielilor.',
          'Pentru decesul unui membru de familie neasigurat, formularul este anexa nr. 12-b. Pe lângă cerere, certificat, actul reprezentantului și extrasul de cont, se adaugă procura prin care familia mandatează firma, dovada că asiguratul sau pensionarul a suportat cheltuielile, declarația că ruda nu era asigurată sau pensionară și actele de stare civilă din care rezultă rudenia.',
          'La Argo stabilim dinainte care variantă vi se potrivește. Dacă familia depune singură dosarul, emitem factura și contractul care dovedesc cheltuiala. Dacă ne mandatați, vă spunem ce semnați dumneavoastră și ce ducem noi la casă. Organizarea ceremoniei rămâne pe pagina de [servicii funerare](/servicii-funerare-bucuresti).',
        ],
      },
      {
        heading: 'Unde se depune dosarul în București și în Ilfov',
        paragraphs: [
          'Dosarul asiguratului sau pensionarului decedat se depune la casa teritorială din raza domiciliului său. Dosarul pentru un membru de familie neasigurat se depune la casa din raza domiciliului asiguratului sau pensionarului care cere ajutorul. Un domiciliu în București duce la Casa de Pensii a Municipiului București. Un domiciliu în Ilfov duce la Casa Județeană de Pensii Ilfov. Sectorul în care s-a produs decesul stabilește Starea Civilă la care se declară decesul. Casa de pensii se alege după domiciliul din regulile de mai sus.',
          'Cererea se poate depune și online. Pentru ea, actele se scanează lizibil, inclusiv certificatul de deces și dovada cheltuielilor. Programul ghișeului se confirmă la casa competentă. Vi-l spunem când pregătim dosarul, ca la drum să aveți originalul, nu doar copia.',
        ],
      },
      {
        heading: 'Ce se scrie pe certificatul de deces după plată',
        paragraphs: [
          'După ce ajutorul este plătit la sediu, plătitorul scrie pe versoul certificatului de deces original mențiunea ACHITAT, data, semnătura și ștampila. Dacă plata pleacă prin virament bancar sau prin mandat poștal, mențiunea este PLĂTIT prin virament bancar sau mandat poștal. Un certificat marcat arată că dreptul a fost deja achitat. Păstrați originalul până la această înscriere și faceți copii pentru cimitir și pentru celelalte dosare.',
        ],
      },
      {
        heading: 'Cum ordonăm dosarul înainte de ghișeu',
        paragraphs: [
          'Parcurgem dosarul la telefon, la 0785.165.165. Ne spuneți dacă persoana decedată era pensionară, asigurată sau rudă neasigurată și dacă plata o vreți la ghișeu sau în cont. Restul îl așezăm în ordinea casei de pensii. Agenția Funerară Argo, din 1992, este autorizată DSP și lucrează în București și în Ilfov. Pentru o fotografie a unui act pe WhatsApp, același număr este pe pagina de [contact](/firma-pompe-funebre).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Ce acte sunt obligatorii pentru ajutorul de deces?',
        answer:
          'Cererea, certificatul de deces în original și copie, actul de identitate al solicitantului și dovada că a suportat cheltuielile. Restul se adaugă după situație: rudenie, membru de familie neasigurat, studii, cont bancar sau procură.',
      },
      {
        question: 'Este necesar talonul de pensie?',
        answer:
          'Lista esențială a Casei Naționale de Pensii Publice cuprinde cererea, certificatul de deces, actul solicitantului și dovada cheltuielilor. Ultimul cupon de pensie ajută la identificarea dosarului unui pensionar și îl atașăm când familia îl are.',
      },
      {
        question: 'Se poate depune dosarul de ajutor de deces online?',
        answer:
          'Da. Cererea se depune online sau la ghișeul casei teritoriale competente. Pentru varianta online, actele doveditoare se încarcă în format digital.',
      },
      {
        question: 'Poate depune agenția funerară dosarul?',
        answer:
          'Da, ca persoană juridică, când a suportat cheltuielile sau când familia îi dă procură specială să depună actele și să încaseze ajutorul. Vă spunem ce semnați dumneavoastră, la 0785.165.165.',
      },
      {
        question: 'Cât timp se poate cere ajutorul de deces?',
        answer:
          'Trei ani de la data emiterii certificatului de deces. Plata se face în 3 zile lucrătoare de la solicitare, la cuantumul în vigoare la data decesului.',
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
