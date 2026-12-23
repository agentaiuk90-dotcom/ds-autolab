export const siteData = {
  brandName: 'DS AutoLab',
  googleBusinessName: 'DS AutoLab — Autoelektronika, Tuning & Import z USA i Kanady',
  tagline: 'Autoelektronika • Tuning ECU/TCU • Konwersje USA–EU • Import z USA i Kanady',
  location: {
    street: 'ul. Cegielniana 72',
    postalCode: '23-400',
    city: 'Biłgoraj',
    fullAddress: 'ul. Cegielniana 72, 23-400 Biłgoraj',
    googleMapsUrl: 'https://maps.app.goo.gl/ZtQXbTiKpCjhZYdB8',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=22.7119%2C50.5299%2C22.7319%2C50.5399&layer=mapnik&marker=50.5349%2C22.7219',
  },
  contact: {
    phoneDisplay: '720 757 144',
    phoneHref: 'tel:+48720757144',
    facebookName: 'DS AutoLab',
    facebookUrl: 'https://www.facebook.com/share/1CoHFcYsmP/',
  },
  rating: {
    score: '4.4',
    maxScore: '5',
    reviewCount: 21,
    source: 'Google Maps',
  },
  openingHours: {
    weekdaysLabel: 'Poniedziałek – Piątek',
    weekdaysHours: 'Czynne 24h (całą dobę)',
    weekendLabel: 'Sobota – Niedziela',
    weekendHours: 'Zamknięte',
    shortSummary: 'Pn–Pt: 24h | Sob–Niedz: Zamknięte',
  },
  navLinks: [
    { label: 'Usługi', href: '#uslugi' },
    { label: 'Import USA & Kanada', href: '#import-usa' },
    { label: 'Hamownia & Tuning', href: '#hamownia' },
    { label: 'Konwersje USA-EU', href: '#konwersje' },
    { label: 'Opinie', href: '#opinie' },
    { label: 'Kontakt', href: '#kontakt' },
  ],
} as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  badge?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  accentColor: 'cyan' | 'red' | 'navy';
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'elektronika-konwersje',
    title: 'Elektronika Pokładowa & Konwersje USA → Europa',
    subtitle: 'Kompleksowe przystosowanie pojazdów z rynku amerykańskiego i zaawansowane kodowanie.',
    accentColor: 'cyan',
    items: [
      {
        id: 'konwersje-usa-eu',
        title: 'Konwersje USA – Europa',
        description:
          'Pełne dostosowanie samochodów sprowadzonych z USA i Kanady do standardów europejskich — oprogramowanie, jednostki, częstotliwości radiowe i kodowanie sterowników.',
        highlights: ['Fale radiowe EU (parzyste)', 'Jednostki km / °C / l/100km', 'Kodowanie modułów'],
        badge: 'Specjalizacja',
      },
      {
        id: 'modyfikacja-oswietlenia',
        title: 'Modyfikacja oświetlenia i kierunkowskazów',
        description:
          'Profesjonalna przeróbka lamp tylnych i przednich z rynku USA na standard europejski — separacja światła stopu i zmiana czerwonych kierunkowskazów na pomarańczowe EU.',
        highlights: ['Pomarańczowe kierunkowskazy EU', 'Światło przeciwmgłowe tylne', 'Kodowanie bez błędów'],
      },
      {
        id: 'spolszczenie-menu',
        title: 'Spolszczenie menu',
        description:
          'Wgrywanie pełnego języka polskiego do zestawów wskaźników (liczników), systemów multimedialnych iDrive / MMI / SYNC oraz komunikatów komputera pokładowego.',
        highlights: ['Polski język zegarów', 'iDrive / MMI / Multimedia', 'Polski lektor i komunikaty'],
      },
      {
        id: 'mapy-nawigacji',
        title: 'Mapy do nawigacji',
        description:
          'Aktualizacje fabrycznych systemów nawigacyjnych do najnowszych map Europy i Polski wraz z aktywacją kodów FSC / licencji.',
        highlights: ['Najnowsze mapy Europy', 'Fabryczne systemy OEM', 'Bezpieczna aktualizacja'],
      },
    ],
  },
  {
    id: 'tuning-moc-spaliny',
    title: 'Tuning, Moc & Układy Spalin',
    subtitle: 'Indywidualne strojenie potwierdzone pomiarem oraz diagnostyka układów oczyszczania spalin.',
    accentColor: 'red',
    items: [
      {
        id: 'modyfikacje-sterownikow',
        title: 'Modyfikacje sterowników silnika i skrzyń biegów',
        description:
          'Indywidualne strojenie ECU (silnik) oraz TCU (automatyczne skrzynie biegów) — bezpieczny wzrost mocy i momentu obrotowego, szybsza zmiana przełożeń i lepsza reakcja na gaz.',
        highlights: ['Indywidualny program ECU', 'Strojenie skrzyń TCU', 'Bezpieczne rezerwy'],
        badge: 'Stage 1 / TCU',
      },
      {
        id: 'hamownia-drogowa',
        title: 'Hamownia drogowa',
        description:
          'Precyzyjne pomiary mocy (KM) i momentu obrotowego (Nm) w realnych warunkach drogowych przed i po modyfikacji, z pełnym logowaniem parametrów pracy silnika.',
        highlights: ['Pomiar przed i po strojeniu', 'Realne warunki obciążenia', 'Wykres KM i Nm'],
      },
      {
        id: 'serwis-fap-dpf-egr',
        title: 'Serwis FAP / DPF / EGR',
        description:
          'Kompleksowa diagnostyka komputerowa i obsługa układów oczyszczania spalin — analiza ciśnień różnicowych, temperatur spalin, zaworów EGR oraz przywracanie pełnej sprawności.',
        highlights: ['Diagnostyka komputerowa', 'Obsługa DPF / FAP / EGR', 'Rozwiązywanie trybu awaryjnego'],
      },
    ],
  },
  {
    id: 'import-usa-kanada',
    title: 'Import Pojazdów z USA i Kanady',
    subtitle: 'Kompleksowe sprowadzanie samochodów z aukcji w USA i Kanadzie — od wyszukania po pełną konwersję EU w naszym warsztacie.',
    accentColor: 'navy',
    items: [
      {
        id: 'import-usa-kanada-item',
        title: 'Import pojazdów z USA i Kanady pod klucz',
        description:
          'Pomagamy w bezpiecznym zakupie i sprowadzeniu wymarzonego auta z rynku amerykańskiego i kanadyjskiego (Copart, IAAI). Weryfikujemy historię pojazdu, organizujemy licytację, transport morski i lądowy, odprawę celno-skarbową, a na miejscu w DS AutoLab wykonujemy pełną konwersję USA → Europa (oświetlenie, spolszczenie menu, mapy, kodowanie) — odbierasz samochód w pełni gotowy na polskie drogi.',
        highlights: [
          'Wyszukanie i weryfikacja historii (Carfax / AutoCheck)',
          'Licytacja Copart / IAAI, transport morski i odprawa celna',
          'Pełna konwersja USA → Europa na miejscu w DS AutoLab',
          'Przejrzysta kalkulacja kosztów przed zakupem',
        ],
        badge: 'Pod klucz USA & Kanada',
      },
    ],
  },
];

export interface DynoProfile {
  id: string;
  label: string;
  engine: string;
  stockHp: number;
  tunedHp: number;
  stockNm: number;
  tunedNm: number;
  stockHpCurve: number[];
  tunedHpCurve: number[];
  stockNmCurve: number[];
  tunedNmCurve: number[];
}

export const dynoProfiles: DynoProfile[] = [
  {
    id: 'bmw-30d',
    label: '3.0d TwinPower Turbo',
    engine: 'Diesel R6 • ECU + TCU Stage 1',
    stockHp: 258,
    tunedHp: 322,
    stockNm: 560,
    tunedNm: 690,
    // RPM points: 1500, 2000, 2500, 3000, 3500, 4000, 4500
    stockHpCurve: [98, 152, 195, 228, 248, 258, 242],
    tunedHpCurve: [118, 186, 242, 286, 312, 322, 304],
    stockNmCurve: [460, 560, 558, 540, 505, 455, 380],
    tunedNmCurve: [545, 690, 686, 668, 625, 565, 470],
  },
  {
    id: '20-tfsi',
    label: '2.0 Turbo Benzyna',
    engine: 'Benzyna R4 • ECU + TCU Stage 1',
    stockHp: 245,
    tunedHp: 310,
    stockNm: 370,
    tunedNm: 465,
    stockHpCurve: [72, 118, 165, 205, 232, 245, 238],
    tunedHpCurve: [88, 146, 208, 258, 294, 310, 302],
    stockNmCurve: [315, 370, 370, 366, 350, 325, 290],
    tunedNmCurve: [380, 465, 465, 458, 438, 405, 360],
  },
];

export interface ConversionComparisonItem {
  id: string;
  label: string;
  usaValue: string;
  usaNote: string;
  euValue: string;
  euNote: string;
}

export const conversionComparisons: ConversionComparisonItem[] = [
  {
    id: 'language',
    label: 'Język menu i zegarów',
    usaValue: 'English / Español',
    usaNote: 'Brak polskiego języka w iDrive/MMI oraz komunikatach na liczniku',
    euValue: 'Pełny Język Polski (PL)',
    euNote: 'Spolszczone menu główne, komputer pokładowy, komunikaty i lektor',
  },
  {
    id: 'radio',
    label: 'Skok fal radiowych FM',
    usaValue: 'Nieparzyste (0.2 MHz)',
    usaNote: 'Np. 98.1, 98.3 — brak odbioru większości polskich stacji FM',
    euValue: 'Pełny zakres EU (0.1 MHz)',
    euNote: 'Parzyste i nieparzyste częstotliwości + działający RDS',
  },
  {
    id: 'units',
    label: 'Jednostki pomiaru',
    usaValue: 'MPH / °F / MPG',
    usaNote: 'Prędkość w milach, temperatura w stopniach Fahrenheita',
    euValue: 'km/h / °C / l/100km',
    euNote: 'Czytelne metryczne wskazania na liczniku i ekranie centralnym',
  },
  {
    id: 'maps',
    label: 'Mapy nawigacji',
    usaValue: 'North America',
    usaNote: 'Brak pokrycia dróg w Polsce i Europie',
    euValue: 'Europa & Polska (Najnowsze)',
    euNote: 'Zaktualizowane mapy fabryczne z polskim prowadzeniem',
  },
  {
    id: 'lights',
    label: 'Kierunkowskazy i lampy',
    usaValue: 'Czerwone migacze USA',
    usaNote: 'Wspólne ze światłem STOP, brak tylnego światła przeciwmgłowego',
    euValue: 'Pomarańczowe EU + Przeciwmgłowe',
    euNote: 'Pełna zgodność z przepisami drogowymi i przeglądem technicznym',
  },
];
