(function () {
  'use strict';

  const AFFILIATE_LINKS_URL = 'data/stores.json?ver=1.0';
  const BRAND_LOGOS_PATH = 'webp/roboty/';
  const USE_EXTERNAL_BRAND_LOGOS = true;
  const LOCALE_STORAGE_KEY = 'czystydom_lang';

  const ROBOT_THUMBNAILS = {
    'qrevo-s-pro': 'webp/roboty/qrevo-s-pro.webp',
    'deebot-t50-pro-omni': 'webp/roboty/deebot-t50-pro-omni.webp',
    'roomba-515': 'webp/roboty/roomba-515.webp',
    'dreame-l40-ultra-ae': 'webp/roboty/dreame-l40-ultra-ae.webp',
    'dreame-l10s-ultra-gen2': 'webp/roboty/dreame-l10s-ultra-gen2.webp',
    'saros-20': 'webp/roboty/saros-20.webp',
    'dreame-x50-ultra-complete': 'webp/roboty/dreame-x50-ultra-complete.webp',
    'deebot-x9-pro-omni': 'webp/roboty/deebot-x9-pro-omni.webp',
    'eufy-omni-c28': 'webp/roboty/eufy-omni-c28.webp',
    'xiaomi-x20-plus': 'webp/roboty/xiaomi-x20-plus.webp',
    'freo-z-ultra': 'webp/roboty/freo-z-ultra.webp',
    'eufy-omni-c20': 'webp/roboty/eufy-omni-c20.webp',
    'q10-vf-plus': 'webp/roboty/q10-vf-plus.webp',
    'dreame-d20-plus': 'webp/roboty/dreame-d20-plus.webp',
    'q7-bf-plus': 'webp/roboty/q7-bf-plus.webp',
    'iq660-plus': 'webp/roboty/iq660-plus.webp',
    'xiaomi-s20-plus': 'webp/roboty/xiaomi-s20-plus.webp',
    'roomba-115': 'webp/roboty/roomba-115.webp',
    'xiaomi-5-pro': 'webp/roboty/xiaomi-5-pro.webp',
    'mova-p10-pro-ultra': 'webp/roboty/mova-p10-pro-ultra.webp',
  };

  const ROBOT_ALT_IMAGES = {
    'qrevo-s-pro': { src: 'webp/roboty/alt/qrevo-s-pro.webp', kind: 'color' },
    'roomba-515': { src: 'webp/roboty/alt/roomba-515.webp', kind: 'color' },
    'saros-20': { src: 'webp/roboty/alt/saros-20.webp', kind: 'accessories' },
    'dreame-x50-ultra-complete': { src: 'webp/roboty/alt/dreame-x50-ultra-complete.webp', kind: 'color' },
    'q10-vf-plus': { src: 'webp/roboty/alt/q10-vf-plus.webp', kind: 'color' },
    'q7-bf-plus': { src: 'webp/roboty/alt/q7-bf-plus.webp', kind: 'color' },
    'iq660-plus': { src: 'webp/roboty/alt/airflow-13000pa.webp', kind: 'airflow' },
  };

  const GUIDE_AIRFLOW_IMAGE = 'webp/roboty/alt/airflow-13000pa.webp';
  const BRAND_ABBR = {
    roborock: 'RR',
    irobot: 'iR',
    narwal: 'NW',
    tesla: 'TS',
    xiaomi: 'XM',
    dreame: 'DR',
    ecovacs: 'EC',
    eufy: 'EF',
    mova: 'MV',
  };

  const ROBOTS = [
  {
    "klucz": "qrevo-s-pro",
    "marka": "Roborock",
    "model": "Qrevo S Pro",
    "cena": 1399,
    "widelki": "ok. 1399–2499 zł",
    "pa": 18500,
    "wys": 9.65,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Dwa mopy obrotowe unoszone o 10 mm, mycie w 75°C i suszenie w stacji.",
    "wada": "W opiniach użytkowników: nieco głośniejszy podczas pracy; wysokość 9,65 cm.",
    "dla": "mieszkania z twardymi podłogami, dywanami i zwierzakiem."
  },
  {
    "klucz": "deebot-t50-pro-omni",
    "marka": "ECOVACS",
    "model": "DEEBOT T50 PRO OMNI",
    "cena": 1699,
    "widelki": "ok. 1699–2499 zł",
    "pa": 15000,
    "wys": 8.1,
    "baza": 2,
    "batteryMah": 6400,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Smukły profil 8,1 cm, pełna stacja OMNI z gorącym myciem, ZeroTangle 2.0 i AIVI 3D 3.0.",
    "wada": "Duża stacja dokująca wymaga miejsca i dostępu do zbiorników od góry.",
    "dla": "domów z niskimi sofami, sierścią i dużym metrażem."
  },
  {
    "klucz": "roomba-515",
    "marka": "iRobot",
    "model": "Roomba Plus 515 Combo",
    "cena": 1499,
    "widelki": "1399–1499 zł",
    "pa": 22000,
    "wys": 8.35,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany"
    ],
    "zalety": "Niska obudowa 8,35 cm, pady DualClean i stacja AutoWash myjąca w 60°C.",
    "wada": "W opiniach użytkowników: pierwsze mapowanie wymaga czasem powtórki.",
    "dla": "domów z niskimi kanapami i preferencją ekosystemu iRobot."
  },
  {
    "klucz": "dreame-l40-ultra-ae",
    "marka": "Dreame",
    "model": "L40 Ultra AE",
    "cena": 2099,
    "widelki": "ok. 2099 zł",
    "pa": 19000,
    "wys": 9.7,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Szczotka TriCut 3.0 na długie włosy, MopExtend i mycie mopów w 75°C.",
    "wada": "Wariant AE różni się wyposażeniem od innych wersji serii L40 Ultra.",
    "dla": "domów ze zwierzętami, długimi włosami i dużą powierzchnią płytek."
  },
  {
    "klucz": "dreame-l10s-ultra-gen2",
    "marka": "Dreame",
    "model": "L10s Ultra Gen 2",
    "cena": 1699,
    "widelki": "ok. 1699–1800 zł",
    "pa": 10000,
    "wys": 9.72,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Wysuwany mop MopExtend, automatyczne dozowanie wody i detergentu, do 240 min pracy.",
    "wada": "Unoszenie mopów tylko o 10,5 mm — przy grubych dywanach ustaw strefy bez mopowania.",
    "dla": "zrównoważonego odkurzania i mopowania w średnim budżecie."
  },
  {
    "klucz": "saros-20",
    "marka": "Roborock",
    "model": "Saros 20",
    "cena": 3499,
    "widelki": "2599–3499 zł",
    "pa": 36000,
    "wys": 7.98,
    "baza": 2,
    "batteryMah": 6400,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija",
      "progi"
    ],
    "zalety": "Profil 7,98 cm, AdaptiLift 3.0 (progi podwójne do 8,8 cm) i mycie mopów w 100°C.",
    "wada": "Wysoka cena; deklaracja 8,8 cm dotyczy testowanego układu dwóch stopni.",
    "dla": "dużych wymagań, wysokich progów i niskich mebli jednocześnie."
  },
  {
    "klucz": "dreame-x50-ultra-complete",
    "marka": "Dreame",
    "model": "X50 Ultra Complete",
    "cena": 2899,
    "widelki": "ok. 2899 zł",
    "pa": 20000,
    "wys": 8.9,
    "baza": 2,
    "batteryMah": 6400,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija",
      "progi"
    ],
    "zalety": "ProLeap (42 mm pojedynczy / 60 mm podwójny próg), chowany LiDAR (8,9 cm) i mycie w 80°C.",
    "wada": "Z podniesionym radarem ma 11,1 cm — pod meble 8,9 cm wjeżdża tylko w trybie schowanym.",
    "dla": "dużych domów z progami, zwierzętami i bogatym zestawem akcesoriów."
  },
  {
    "klucz": "deebot-x9-pro-omni",
    "marka": "ECOVACS",
    "model": "DEEBOT X9 PRO OMNI",
    "cena": 1999,
    "widelki": "ok. 1999 zł*",
    "pa": 16600,
    "wys": 9.8,
    "baza": 2,
    "batteryMah": 6400,
    "mopType": "roller",
    "status": "limited",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Mop rolkowy OZMO Roller płukany na bieżąco, duży przepływ powietrza BLAST i 6400 mAh.",
    "wada": "Dostępność bywa okresowa; rolka wymaga innej konserwacji niż klasyczne pady.",
    "dla": "osób stawiających na intensywne mycie twardych podłóg rolką."
  },
  {
    "klucz": "eufy-omni-c28",
    "marka": "eufy",
    "model": "Omni C28",
    "cena": 2699,
    "widelki": "ok. 2699 zł",
    "pa": 15000,
    "wys": 11.05,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "roller",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Wałek HydroJet 270 obr./min czyszczony w trakcie jazdy i szczotki DuoSpiral.",
    "wada": "Wysoki korpus ok. 11,05 cm — sprawdź prześwit pod kanapami i komodami.",
    "dla": "mieszkań z przewagą płytek i kuchni, gdzie liczy się świeży wałek."
  },
  {
    "klucz": "xiaomi-x20-plus",
    "marka": "Xiaomi",
    "model": "Robot Vacuum X20+",
    "cena": 1599,
    "widelki": "ok. 1400–1600 zł",
    "pa": 6000,
    "wys": 9.7,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "omija"
    ],
    "zalety": "Pełna stacja ze zbiornikiem wody 4 l, dwa mopy obrotowe i nawigacja LDS w dobrej cenie.",
    "wada": "Niższa moc deklarowana 6000 Pa — słabsza rezerwa na grubsze dywany.",
    "dla": "chcących taniego wejścia w wygodę stacji all-in-one na panelach i płytkach."
  },
  {
    "klucz": "freo-z-ultra",
    "marka": "Narwal",
    "model": "Freo Z Ultra",
    "cena": 2300,
    "widelki": "do ok. 2300 zł*",
    "pa": 12000,
    "wys": 10.96,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "limited",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Dwie kamery RGB do omijania drobnych przeszkód i dokładne mycie przy listwach.",
    "wada": "Wysokość 10,96 cm; przy 80 m² czasem trzeba dolać wody — sprawdź lokalną dostępność.",
    "dla": "płytek i podłóg, na których często leżą zabawki lub kable."
  },
  {
    "klucz": "eufy-omni-c20",
    "marka": "eufy",
    "model": "Omni C20",
    "cena": 2199,
    "widelki": "ok. 2199 zł",
    "pa": 7000,
    "wys": 8.5,
    "baza": 2,
    "batteryMah": 3200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [
      "siersc"
    ],
    "zalety": "Kompaktowe 8,5 cm ze stacją all-in-one i dociskiem mopów obrotowych 6 N.",
    "wada": "Bateria 3200 mAh, 7000 Pa i suszenie powietrzem o temperaturze pokojowej.",
    "dla": "mniejszych mieszkań z niskimi meblami i przewagą podłóg twardych."
  },
  {
    "klucz": "q10-vf-plus",
    "marka": "Roborock",
    "model": "Q10 VF+",
    "cena": 1800,
    "widelki": "do 1800 zł",
    "pa": 10000,
    "wys": 9.9,
    "baza": 1,
    "batteryMah": 5200,
    "mopType": "vibrating",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany"
    ],
    "zalety": "Mop wibracyjny VibraRise 2.0, LiDAR, podwójny anti-tangle i stacja na worek.",
    "wada": "Stacja tylko opróżnia kurz (nie myje mopa); nie mylić z wersją PF+.",
    "dla": "osób, które wolą odkurzanie bez codziennego opróżniania pojemnika."
  },
  {
    "klucz": "dreame-d20-plus",
    "marka": "Dreame",
    "model": "D20 Plus",
    "cena": 949,
    "widelki": "ok. 949 zł",
    "pa": 13000,
    "wys": 9.62,
    "baza": 1,
    "batteryMah": 5200,
    "mopType": "flat",
    "status": "active",
    "cechy": [
      "siersc",
      "dywany"
    ],
    "zalety": "Stacja z dużym workiem 5 l, szczotka DuoBrush na włosy i do 285 min pracy.",
    "wada": "Podstawowy płaski mop bez automatycznego prania w stacji.",
    "dla": "osób szukających mocnego budżetowego odkurzacza z workiem i sierścią."
  },
  {
    "klucz": "q7-bf-plus",
    "marka": "Roborock",
    "model": "Q7 BF+",
    "cena": 1400,
    "widelki": "do 1400 zł",
    "pa": 8000,
    "wys": 9.9,
    "baza": 1,
    "batteryMah": 3200,
    "mopType": "flat",
    "status": "active",
    "cechy": [
      "siersc"
    ],
    "zalety": "PreciSense LiDAR, szczotki ograniczające plątanie i stacja RockDock Plus.",
    "wada": "Prosty, nieruchomy mop i mniejsza bateria 3200 mAh — nie mylić z wersją TF+.",
    "dla": "twardych podłóg i codziennego zbierania sierści przy mniejszym budżecie."
  },
  {
    "klucz": "iq660-plus",
    "marka": "Tesla",
    "model": "RoboStar iQ660 Plus",
    "cena": 1099,
    "widelki": "ok. 1099 zł",
    "pa": 13000,
    "wys": 9.7,
    "baza": 1,
    "batteryMah": 3200,
    "mopType": "flat",
    "status": "active",
    "cechy": [],
    "zalety": "LiDAR 360°, mapy do 5 pięter, filtr HEPA H13 i stacja opróżniająca (5 worków w zestawie).",
    "wada": "Nakładkę z mikrofibry pierzesz ręcznie; sprawdź lokalną dostępność worków i części.",
    "dla": "oszczędnego zakupu ze stacją samoopróżniającą."
  },
  {
    "klucz": "xiaomi-s20-plus",
    "marka": "Xiaomi",
    "model": "Robot Vacuum S20+",
    "cena": 1099,
    "widelki": "ok. 1099 zł",
    "pa": 6000,
    "wys": 9.7,
    "baza": 0,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "active",
    "cechy": [],
    "zalety": "Dwa obrotowe mopy unoszone nad dywanem, LDS i pojemna bateria 5200 mAh.",
    "wada": "Prosta stacja ładująca — pojemnik na kurz i pady obsługujesz ręcznie.",
    "dla": "mniejszych mieszkań szukających obrotowych mopów bez dużej bazy."
  },
  {
    "klucz": "roomba-115",
    "marka": "iRobot",
    "model": "Roomba 115 Combo",
    "cena": 499,
    "widelki": "499–999 zł",
    "pa": 15000,
    "wys": 7.89,
    "baza": 0,
    "batteryMah": 2600,
    "mopType": "flat",
    "status": "active",
    "cechy": [],
    "zalety": "Najniższy profil 7,89 cm, nawigacja LiDAR ClearView i wysuwana szczotka boczna.",
    "wada": "Wersja podstawowa ma zwykłą ładowarkę (stacja AutoEmpty w droższym zestawie) i małą baterię.",
    "dla": "kawalerki, małego mieszkania i bardzo niskich łóżek."
  },
  {
    "klucz": "xiaomi-5-pro",
    "marka": "Xiaomi",
    "model": "Robot Vacuum 5 Pro",
    "cena": 1899,
    "widelki": "ok. 1899 zł*",
    "pa": 20000,
    "wys": 8.8,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "limited",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "Chowany radar dToF (8,8 cm), 20 000 Pa, potrójna kamera AI i gorące mycie w stacji.",
    "wada": "Wymaga sprawdzenia dostępności oraz świadomej konfiguracji prywatności kamery i chmury.",
    "dla": "fanów technologii i AI gotowych poświęcić chwilę na ustawienia prywatności."
  },
  {
    "klucz": "mova-p10-pro-ultra",
    "marka": "MOVA",
    "model": "P10 Pro Ultra",
    "cena": 1199,
    "widelki": "ost. ok. 1199 zł*",
    "pa": 13000,
    "wys": 10.38,
    "baza": 2,
    "batteryMah": 5200,
    "mopType": "dual-spin",
    "status": "discontinued",
    "cechy": [
      "siersc",
      "dywany",
      "omija"
    ],
    "zalety": "FlexReach przy krawędziach, pełna stacja myjąco-susząca i 5200 mAh w bardzo niskiej ostatniej cenie.",
    "wada": "Model wycofywany z oficjalnej dystrybucji (zastępowany nowszą generacją); wysokość 10,38 cm.",
    "dla": "porównania z wyprzedażami ostatnich sztuk z pewną gwarancją."
  }
];

  const LOCALES = {
  "pl": {
    "meta": {
      "title": "CzystyDom — Porównywarka i przewodnik po robotach sprzątających",
      "description": "Przejrzyste zestawienie robotów sprzątających dopasowane do warunków w domu: dywany, sierść, niskie meble, progi, mopowanie, prywatność i codzienna wygoda.",
      "ogTitle": "CzystyDom — Porównywarka i przewodnik po robotach sprzątających",
      "ogDescription": "Filtruj roboty według warunków w swoim mieszkaniu, porównuj parametry obok siebie i unikaj kosztownych pomyłek przed zakupem."
    },
    "nav": {
      "mainAria": "Nawigacja główna",
      "mobileAria": "Nawigacja mobilna",
      "langAria": "Język strony",
      "openMenuAria": "Otwórz menu",
      "closeMenuAria": "Zamknij menu",
      "links": [
        {
          "href": "#ranking",
          "label": "Ranking"
        },
        {
          "href": "#poradnik",
          "label": "Poradnik"
        },
        {
          "href": "#metodologia",
          "label": "Metodologia"
        },
        {
          "href": "#pytania",
          "label": "Pytania"
        }
      ],
      "cta": "Dobierz robota"
    },
    "hero": {
      "eyebrow": "Aktualizacja 2026 · Praktyczny dobór dla prawdziwego domu",
      "title": "Dobierz robota sprzątającego, który odda Ci spokój i czyste podłogi",
      "lead": "Mniej piasku w przedpokoju, zero okruchów pod stołem po kolacji i ponad 100 godzin rocznie dla siebie zamiast sobotniego odkurzania. Zaznacz dywany, zwierzaka, niskie meble albo progi i wybierz model dopasowany do rytmu Twojego domu.",
      "primaryCta": "Przejdź do rankingu",
      "secondaryCta": "Jak wybrać mądrze",
      "svgAria": "Schematyczna ilustracja robota sprzątającego z nawigacją LiDAR i trasą sprzątania",
      "svgHeightLabel": "Stick · Hand",
      "metrics": [
        {
          "value": "20 modeli",
          "label": "od 499 do 3499 zł"
        },
        {
          "value": "do 36 000 Pa",
          "label": "deklarowana moc ssania"
        },
        {
          "value": "od 7,89 cm",
          "label": "najniższy profil obudowy"
        },
        {
          "value": "3 typy stacji",
          "label": "ładowanie, kosz lub mopy"
        }
      ]
    },
    "ranking": {
      "eyebrow": "Interaktywne zestawienie",
      "heading": "Ranking robotów sprzątających",
      "resultsPrefix": "Wyniki:",
      "clearFilters": "Wyczyść filtry",
      "quickChoice": "Szybki wybór:",
      "yourHome": "Twój dom:",
      "yourHomeAria": "Warunki w Twoim domu",
      "budgetLabel": "Budżet:",
      "sortLabel": "Sortuj:",
      "sortAria": "Sortowanie rankingu",
      "compareClear": "Usuń zaznaczenie",
      "compareNeedOneMore": "Wybierz jeszcze 1 model",
      "compareOpen": "Porównaj modele",
      "emptyTitle": "Żaden robot nie spełnia wszystkich warunków",
      "emptyHint": "Odznacz jeden z filtrów „Twój dom” albo zwiększ dostępny budżet.",
      "emptyReset": "Wyczyść wszystkie filtry",
      "leaderBadge": "Lider wyboru",
      "colPrice": "cena",
      "colSuction": "moc ssania",
      "colHeight": "wysokość",
      "colDock": "stacja",
      "shopBtn": "Sklep",
      "shopUnavailableTitle": "Oferta sklepu będzie wkrótce dostępna",
      "detailsSummary": "Zalety, wada i dla kogo",
      "plusLabel": "Plus: ",
      "minusLabel": "Minus: ",
      "forLabel": "Dla: ",
      "compareAdded": "W porównaniu",
      "compareAdd": "Porównaj",
      "sourceAttribution": "Zestawienie 20 modeli na podstawie specyfikacji producentów i obserwowanych przedziałów cenowych (stan: grudzień 2026). Gwiazdka (*) oznacza okresową dostępność lub cenę archiwalną modelu wycofywanego; moc ssania i pokonywanie progów to wartości deklarowane — aktualną ofertę, wersję SKU i gwarancję zawsze sprawdź lokalnie.",
      "batteryLabel": "Akumulator:",
      "mopLabel": "Typ mopa:",
      "mopLabels": {
        "flat": "płaski pad",
        "vibrating": "pad wibracyjny",
        "dual-spin": "2 pady obrotowe",
        "roller": "mop rolkowy"
      },
      "statusLabels": {
        "limited": "sprawdź dostępność",
        "discontinued": "wycofany z oferty"
      },
      "altImageLabels": {
        "color": "Drugi wariant kolorystyczny",
        "accessories": "Podgląd zestawu z workami i padami",
        "airflow": "Ilustracja przepływu powietrza (13 000 Pa)"
      },
      "dockLabels": [
        "tylko ładuje",
        "opróżnia kosz",
        "opróżnia i myje mopy"
      ],
      "budgetOptions": [
        {
          "value": 0,
          "label": "bez limitu"
        },
        {
          "value": 1000,
          "label": "do 1000 zł"
        },
        {
          "value": 1500,
          "label": "do 1500 zł"
        },
        {
          "value": 2000,
          "label": "do 2000 zł"
        },
        {
          "value": 2500,
          "label": "do 2500 zł"
        },
        {
          "value": 3500,
          "label": "do 3500 zł"
        }
      ],
      "sortOptions": [
        {
          "pole": "",
          "nazwa": "Polecane",
          "start": 1
        },
        {
          "pole": "cena",
          "nazwa": "Cena",
          "start": 1
        },
        {
          "pole": "pa",
          "nazwa": "Moc ssania",
          "start": -1
        },
        {
          "pole": "wys",
          "nazwa": "Wysokość",
          "start": 1
        }
      ],
      "quickPresets": [
        {
          "id": "pets-rugs",
          "label": "Zwierzęta i dywany",
          "budget": 2500,
          "needs": [
            "siersc",
            "dywany"
          ]
        },
        {
          "id": "low-furniture",
          "label": "Pod niskie meble",
          "budget": 0,
          "needs": [
            "meble"
          ]
        },
        {
          "id": "budget-dock",
          "label": "Do 1500 zł ze stacją",
          "budget": 1500,
          "needs": [
            "siersc"
          ]
        }
      ],
      "needs": {
        "siersc": {
          "klucz": "siersc",
          "nazwa": "Mam zwierzęta",
          "opis": "Modele polecane do sierści i długich włosów."
        },
        "dywany": {
          "klucz": "dywany",
          "nazwa": "Mam dywany",
          "opis": "Lepsze zbieranie brudu z dywanów i wykładzin."
        },
        "meble": {
          "klucz": "meble",
          "nazwa": "Niskie meble",
          "opis": "Wysokość do 8,5 cm — łatwiejszy wjazd pod sofy i łóżka."
        },
        "progi": {
          "klucz": "progi",
          "nazwa": "Wysokie progi",
          "opis": "Zwiększona zdolność pokonywania wysokich listew."
        },
        "omija": {
          "klucz": "omija",
          "nazwa": "Kable na podłodze",
          "opis": "Rozpoznawanie i omijanie drobnych przeszkód."
        },
        "mopy": {
          "klucz": "mopy",
          "nazwa": "Stacja ma myć mopy",
          "opis": "Automatyczne płukanie nakładek mopujących w bazie."
        }
      },
      "robotCopy": {
        "qrevo-s-pro": {
          "widelki": "ok. 1399–2499 zł",
          "zalety": "Dwa mopy obrotowe unoszone o 10 mm, mycie w 75°C i suszenie w stacji.",
          "wada": "W opiniach użytkowników: nieco głośniejszy podczas pracy; wysokość 9,65 cm.",
          "dla": "mieszkania z twardymi podłogami, dywanami i zwierzakiem."
        },
        "deebot-t50-pro-omni": {
          "widelki": "ok. 1699–2499 zł",
          "zalety": "Smukły profil 8,1 cm, pełna stacja OMNI z gorącym myciem, ZeroTangle 2.0 i AIVI 3D 3.0.",
          "wada": "Duża stacja dokująca wymaga miejsca i dostępu do zbiorników od góry.",
          "dla": "domów z niskimi sofami, sierścią i dużym metrażem."
        },
        "roomba-515": {
          "widelki": "1399–1499 zł",
          "zalety": "Niska obudowa 8,35 cm, pady DualClean i stacja AutoWash myjąca w 60°C.",
          "wada": "W opiniach użytkowników: pierwsze mapowanie wymaga czasem powtórki.",
          "dla": "domów z niskimi kanapami i preferencją ekosystemu iRobot."
        },
        "dreame-l40-ultra-ae": {
          "widelki": "ok. 2099 zł",
          "zalety": "Szczotka TriCut 3.0 na długie włosy, MopExtend i mycie mopów w 75°C.",
          "wada": "Wariant AE różni się wyposażeniem od innych wersji serii L40 Ultra.",
          "dla": "domów ze zwierzętami, długimi włosami i dużą powierzchnią płytek."
        },
        "dreame-l10s-ultra-gen2": {
          "widelki": "ok. 1699–1800 zł",
          "zalety": "Wysuwany mop MopExtend, automatyczne dozowanie wody i detergentu, do 240 min pracy.",
          "wada": "Unoszenie mopów tylko o 10,5 mm — przy grubych dywanach ustaw strefy bez mopowania.",
          "dla": "zrównoważonego odkurzania i mopowania w średnim budżecie."
        },
        "saros-20": {
          "widelki": "2599–3499 zł",
          "zalety": "Profil 7,98 cm, AdaptiLift 3.0 (progi podwójne do 8,8 cm) i mycie mopów w 100°C.",
          "wada": "Wysoka cena; deklaracja 8,8 cm dotyczy testowanego układu dwóch stopni.",
          "dla": "dużych wymagań, wysokich progów i niskich mebli jednocześnie."
        },
        "dreame-x50-ultra-complete": {
          "widelki": "ok. 2899 zł",
          "zalety": "ProLeap (42 mm pojedynczy / 60 mm podwójny próg), chowany LiDAR (8,9 cm) i mycie w 80°C.",
          "wada": "Z podniesionym radarem ma 11,1 cm — pod meble 8,9 cm wjeżdża tylko w trybie schowanym.",
          "dla": "dużych domów z progami, zwierzętami i bogatym zestawem akcesoriów."
        },
        "deebot-x9-pro-omni": {
          "widelki": "ok. 1999 zł*",
          "zalety": "Mop rolkowy OZMO Roller płukany na bieżąco, duży przepływ powietrza BLAST i 6400 mAh.",
          "wada": "Dostępność bywa okresowa; rolka wymaga innej konserwacji niż klasyczne pady.",
          "dla": "osób stawiających na intensywne mycie twardych podłóg rolką."
        },
        "eufy-omni-c28": {
          "widelki": "ok. 2699 zł",
          "zalety": "Wałek HydroJet 270 obr./min czyszczony w trakcie jazdy i szczotki DuoSpiral.",
          "wada": "Wysoki korpus ok. 11,05 cm — sprawdź prześwit pod kanapami i komodami.",
          "dla": "mieszkań z przewagą płytek i kuchni, gdzie liczy się świeży wałek."
        },
        "xiaomi-x20-plus": {
          "widelki": "ok. 1400–1600 zł",
          "zalety": "Pełna stacja ze zbiornikiem wody 4 l, dwa mopy obrotowe i nawigacja LDS w dobrej cenie.",
          "wada": "Niższa moc deklarowana 6000 Pa — słabsza rezerwa na grubsze dywany.",
          "dla": "chcących taniego wejścia w wygodę stacji all-in-one na panelach i płytkach."
        },
        "freo-z-ultra": {
          "widelki": "do ok. 2300 zł*",
          "zalety": "Dwie kamery RGB do omijania drobnych przeszkód i dokładne mycie przy listwach.",
          "wada": "Wysokość 10,96 cm; przy 80 m² czasem trzeba dolać wody — sprawdź lokalną dostępność.",
          "dla": "płytek i podłóg, na których często leżą zabawki lub kable."
        },
        "eufy-omni-c20": {
          "widelki": "ok. 2199 zł",
          "zalety": "Kompaktowe 8,5 cm ze stacją all-in-one i dociskiem mopów obrotowych 6 N.",
          "wada": "Bateria 3200 mAh, 7000 Pa i suszenie powietrzem o temperaturze pokojowej.",
          "dla": "mniejszych mieszkań z niskimi meblami i przewagą podłóg twardych."
        },
        "q10-vf-plus": {
          "widelki": "do 1800 zł",
          "zalety": "Mop wibracyjny VibraRise 2.0, LiDAR, podwójny anti-tangle i stacja na worek.",
          "wada": "Stacja tylko opróżnia kurz (nie myje mopa); nie mylić z wersją PF+.",
          "dla": "osób, które wolą odkurzanie bez codziennego opróżniania pojemnika."
        },
        "dreame-d20-plus": {
          "widelki": "ok. 949 zł",
          "zalety": "Stacja z dużym workiem 5 l, szczotka DuoBrush na włosy i do 285 min pracy.",
          "wada": "Podstawowy płaski mop bez automatycznego prania w stacji.",
          "dla": "osób szukających mocnego budżetowego odkurzacza z workiem i sierścią."
        },
        "q7-bf-plus": {
          "widelki": "do 1400 zł",
          "zalety": "PreciSense LiDAR, szczotki ograniczające plątanie i stacja RockDock Plus.",
          "wada": "Prosty, nieruchomy mop i mniejsza bateria 3200 mAh — nie mylić z wersją TF+.",
          "dla": "twardych podłóg i codziennego zbierania sierści przy mniejszym budżecie."
        },
        "iq660-plus": {
          "widelki": "ok. 1099 zł",
          "zalety": "LiDAR 360°, mapy do 5 pięter, filtr HEPA H13 i stacja opróżniająca (5 worków w zestawie).",
          "wada": "Nakładkę z mikrofibry pierzesz ręcznie; sprawdź lokalną dostępność worków i części.",
          "dla": "oszczędnego zakupu ze stacją samoopróżniającą."
        },
        "xiaomi-s20-plus": {
          "widelki": "ok. 1099 zł",
          "zalety": "Dwa obrotowe mopy unoszone nad dywanem, LDS i pojemna bateria 5200 mAh.",
          "wada": "Prosta stacja ładująca — pojemnik na kurz i pady obsługujesz ręcznie.",
          "dla": "mniejszych mieszkań szukających obrotowych mopów bez dużej bazy."
        },
        "roomba-115": {
          "widelki": "499–999 zł",
          "zalety": "Najniższy profil 7,89 cm, nawigacja LiDAR ClearView i wysuwana szczotka boczna.",
          "wada": "Wersja podstawowa ma zwykłą ładowarkę (stacja AutoEmpty w droższym zestawie) i małą baterię.",
          "dla": "kawalerki, małego mieszkania i bardzo niskich łóżek."
        },
        "xiaomi-5-pro": {
          "widelki": "ok. 1899 zł*",
          "zalety": "Chowany radar dToF (8,8 cm), 20 000 Pa, potrójna kamera AI i gorące mycie w stacji.",
          "wada": "Wymaga sprawdzenia dostępności oraz świadomej konfiguracji prywatności kamery i chmury.",
          "dla": "fanów technologii i AI gotowych poświęcić chwilę na ustawienia prywatności."
        },
        "mova-p10-pro-ultra": {
          "widelki": "ost. ok. 1199 zł*",
          "zalety": "FlexReach przy krawędziach, pełna stacja myjąco-susząca i 5200 mAh w bardzo niskiej ostatniej cenie.",
          "wada": "Model wycofywany z oficjalnej dystrybucji (zastępowany nowszą generacją); wysokość 10,38 cm.",
          "dla": "porównania z wyprzedażami ostatnich sztuk z pewną gwarancją."
        }
      }
    },
    "compare": {
      "eyebrow": "Zestawienie obok siebie",
      "title": "Porównanie wybranych modeli",
      "closeAria": "Zamknij porównanie",
      "paramHeader": "Parametr",
      "rowPrice": "Cena",
      "rowSuction": "Moc ssania",
      "rowHeight": "Wysokość",
      "rowBattery": "Akumulator",
      "rowMop": "Typ mopa",
      "rowDock": "Stacja",
      "yes": "Tak",
      "notDeclared": "Nie deklarowano",
      "rowPlus": "Plus",
      "rowMinus": "Minus",
      "rowFor": "Dla kogo",
      "rowOffer": "Oferta",
      "checkPrice": "Sprawdź cenę",
      "linkMissing": "Link nieuzupełniony"
    },
    "guide": {
      "eyebrow": "Poradnik zakupowy",
      "heading": "Na co zwrócić uwagę przed zakupem",
      "lead": "Konkretna wiedza zamiast marketingu: różnica między nawigacją a omijaniem przeszkód, prawdziwa rola paskali, rodzaje mopów i stacji, zwierzęta, prywatność oraz żywotność baterii.",
      "readArticle": "Czytaj poradnik",
      "closeArticleAria": "Zamknij artykuł",
      "backToPage": "Wróć do strony",
      "airflowCaption": "Przykładowy schemat przepływu powietrza w module ssącym (13 000 Pa). Liczy się szczelność kanału i szczotka, nie sama liczba na pudełku.",
      "articles": [
        {
          "id": "moc-ssania-dywany",
          "number": "01",
          "category": "Skuteczność",
          "title": "Dlaczego same paskale (Pa) nie mówią wszystkiego o czystości podłogi",
          "summary": "Przepływ powietrza, uszczelnienie kanału i geometria szczotki liczą się co najmniej tak samo jak rekordowe liczby na pudełku.",
          "readTime": "1 min czytania",
          "span": "wide",
          "accent": "teal",
          "sections": [
            {
              "heading": "Podciśnienie (Pa) a realne zbieranie brudu",
              "body": "Paskale określają wyłącznie maksymalne podciśnienie mierzone przez producenta w jednym punkcie układu. Na rzeczywisty efekt na panelach i dywanie wpływają jednocześnie przepływ powietrza, kształt wlotu, uszczelnienie kanału, prędkość jazdy i docisk szczotki głównej."
            },
            {
              "heading": "Odkurzacz vs hybryda 2 w 1 na dywanach",
              "body": "Jeśli w domu dominują wykładziny, czysty robot odkurzający albo hybryda z pewnym unoszeniem/odłączaniem mopa sprawdzą się lepiej niż najprostsza konstrukcja z mokrą szmatką. Sam moduł mopujący może zmieniać prześwit i docisk szczotki na grubszym runie."
            },
            {
              "heading": "Krawędzie i narożniki",
              "body": "Nawet duża moc nie nadrobi braku zasięgu przy listwach przypodłogowych. Warto zwrócić uwagę na kształt szczotki bocznej, wysuwane ramię mopujące i to, czy robot nie rozrzuca lekkich okruchów po salonie."
            }
          ]
        },
        {
          "id": "wysokosc-i-meble",
          "number": "02",
          "category": "Dopasowanie",
          "title": "Wysokość mierzona w najwyższym punkcie i pułapki pod meblami",
          "summary": "Zanim kupisz robota, zmierz prześwit w kilku punktach — wieżyczka LiDAR lub dywan potrafią zabrać cenne centymetry.",
          "readTime": "1 min czytania",
          "span": "narrow",
          "accent": "plum",
          "sections": [
            {
              "heading": "Mierz najwyższy element, nie sam korpus",
              "body": "Katalogowa wysokość powinna uwzględniać kopułę LiDAR, osłony i ewentualne mechanizmy wysuwane. W modelach z chowaną wieżyczką sprawdź wysokość w trybie jazdy pod meblem i zostaw minimum 0,5–1 cm zapasu na nierówność podłogi albo ugięcie kanapy."
            },
            {
              "heading": "Progi i bezpieczeństwo przy schodach",
              "body": "Zdolność przejazdu przez próg zależy od kształtu listwy, kąta najazdu i średnicy kół — nie tylko od jednej liczby w tabeli. Pamiętaj też, że czujniki krawędzi (optyczne/podczerwone) potrafią błędnie ocenić bardzo ciemny lub błyszczący dywan i nigdy nie zastępują fizycznej barierki przy schodach."
            }
          ]
        },
        {
          "id": "stacja-bazowa",
          "number": "03",
          "category": "Stacje i TCO",
          "title": "5 typów stacji dokujących i całkowity koszt posiadania (TCO)",
          "summary": "Automatyczna stacja zdejmuje część obowiązków, ale nie wszystkie — zobacz realny bilans miejsca, obsługi i wydatków po zakupie.",
          "readTime": "1 min czytania",
          "span": "narrow",
          "accent": "slate",
          "sections": [
            {
              "heading": "Od ładowarki po stację podłączaną do wody",
              "body": "Na rynku znajdziesz bazy: (1) tylko ładujące, (2) opróżniające kurz do worka (auto-empty), (3) myjące mopy, (4) myjąco-suszące ciepłym powietrzem oraz (5) podłączane bezpośrednio do instalacji wodno-kanalizacyjnej. Każda oszczędza czas, ale wprowadza dodatkowe zbiorniki, tacki, pompy i filtry do czyszczenia."
            },
            {
              "heading": "Ukryty koszt po zakupie",
              "body": "Do ceny urządzenia dolicz worki, filtry, szczotki, pady/rolki, dedykowany detergent, wodę oraz ewentualną wymianę akumulatora po kilku latach. Pełna stacja wymaga też zwykle ok. 40×50 cm podłogi i wolnego miejsca na otwieranie pokryw zbiorników od góry."
            }
          ]
        },
        {
          "id": "zwierzeta-kable-progi",
          "number": "04",
          "category": "Zwierzęta i alergie",
          "title": "Sierść, plątanie włosów, alergeny i strefy wokół misek",
          "summary": "Dobra nota „dla właścicieli zwierząt” miesza cztery różne sprawy. Rozdzielamy je, żeby nie żałować po pierwszym tygodniu.",
          "readTime": "1 min czytania",
          "span": "wide",
          "accent": "teal",
          "sections": [
            {
              "heading": "Cztery osobne kryteria przy zwierzakach",
              "body": "Inny mechanizm odpowiada za zbieranie sierści z dywanu, inny za zgarnianie włosów z paneli bez rozrzucania, jeszcze inny za odporność szczotki na plątanie (anti-tangle), a osobny za drożność kanału stacji opróżniającej. Żadna szczotka antyplątaniowa nie eliminuje czyszczenia w 100%, ale wyraźnie wydłuża odstępy między serwisami."
            },
            {
              "heading": "Wypadki fizjologiczne i stres pupila",
              "body": "Systemy rozpoznawania obiektów ograniczają ryzyko, ale nigdy nie dają 100% gwarancji na odchody zwierząt — zwłaszcza w słabym świetle lub na ciemnej podłodze. Jeśli pupil miewa problemy żołądkowe, nie uruchamiaj robota bez nadzoru, a miski z wodą i kuwetę otocz strefą wykluczoną."
            },
            {
              "heading": "Alergie bez obietnic medycznych",
              "body": "Robot pomaga ograniczać codzienny kurz i sierść na podłodze, szczególnie gdy ma szczelny układ filtracji i zamykany worek w stacji. Nie zastępuje jednak oczyszczacza powietrza ani dokładnego odkurzania tapicerki, materacy i grubych dywanów. Sam napis „HEPA-like” nie jest równoważny certyfikowanej klasie filtra."
            }
          ]
        },
        {
          "id": "mopowanie-kuchnia",
          "number": "05",
          "category": "Mopowanie i kuchnia",
          "title": "Pad płaski, obrotowy czy rolkowy — i czego nigdy nie wlewać do zbiornika",
          "summary": "Jak dobrać typ mopa do kuchni i paneli, dlaczego gorąca woda to nie dezynfekcja i jak uniknąć zniszczenia pompy.",
          "readTime": "1 min czytania",
          "span": "wide",
          "accent": "plum",
          "sections": [
            {
              "heading": "Trzy konstrukcje mopów w pigułce",
              "body": "Płaski pad najlepiej odświeża lekki kurz i wymaga częstego płukania. Dwa pady obrotowe lepiej radzą sobie z lekkimi zaschniętymi śladami, ale na mokrej plamie potrafią ją rozsmarować. Wałek rolkowy z bieżącym odzyskiem brudnej wody oddziela brud od czystej wody, jednak wymaga większej dbałości o zbiorniki, rolkę i uszczelki."
            },
            {
              "heading": "Kuchnia bez przesady",
              "body": "Robot świetnie zbiera okruchy spod stołu, mąkę i codzienne ślady po napojach (szczególnie z harmonogramem „po kolacji — tylko kuchnia”). Rozlaną zupę, olej, gęsty sos, szkło i przypalony tłuszcz zawsze usuń najpierw ręcznie."
            },
            {
              "heading": "Chemia i temperatura wody",
              "body": "Gorąca woda w stacji pomaga wypłukać i odświeżyć nakładki, ale nie oznacza dezynfekcji podłogi. Nigdy nie wlewaj do zbiornika octu, wybielacza, płynu do naczyń ani losowego detergentu — mogą uszkodzić pompę, wężyki i uszczelki oraz unieważnić gwarancję."
            }
          ]
        },
        {
          "id": "nawigacja-a-omijanie",
          "number": "06",
          "category": "Nawigacja i sensory",
          "title": "Nawigacja to nie omijanie przeszkód: LiDAR, kamera i ciemne podłogi",
          "summary": "Robot może tworzyć wzorową mapę mieszkania, a mimo to wjechać w płaski kabel ładowarki albo zgubić się przy czarnym dywanie.",
          "readTime": "1 min czytania",
          "span": "narrow",
          "accent": "slate",
          "sections": [
            {
              "heading": "Dwie zupełnie różne kompetencje",
              "body": "Nawigacja odpowiada na pytanie „gdzie jestem i jak ułożyć trasę?”. Omijanie przeszkód pyta „co leży przede mną i czy mam to ominąć?”. LiDAR świetnie mapuje ściany nawet po ciemku, ale cienkie przewody, sznurówki, skarpetki i lekkie tkaniny pozostają trudne nawet dla kamer 3D i algorytmów rozpoznawania."
            },
            {
              "heading": "Ciemne i błyszczące powierzchnie",
              "body": "Czujniki uskoku reagują na zmianę odbicia podłoża. Na bardzo czarnych wykładzinach lub połyskliwych płytkach mogą mylnie uznać podłogę za przepaść — a zakurzone czujniki słabiej wykryją prawdziwy stopień. Regularnie przecieraj je miękką suchą ściereczką."
            }
          ]
        },
        {
          "id": "prywatnosc-matter-ai",
          "number": "07",
          "category": "Prywatność i smart home",
          "title": "Matter, chmura, kamera i bezpieczne przygotowanie robota do sprzedaży",
          "summary": "Nowoczesny robot przetwarza mapy i harmonogramy Twojego domu. Proste kroki, które naprawdę ograniczają ryzyko.",
          "readTime": "1 min czytania",
          "span": "narrow",
          "accent": "teal",
          "sections": [
            {
              "heading": "Matter a rzeczywiste bezpieczeństwo",
              "body": "Standard Matter ułatwia podstawowe sterowanie w domu inteligentnym (start, pauza, tryb, status) bez wiązania się z jedną aplikacją. Nie zastępuje jednak oceny polityki prywatności, szyfrowania chmury, aktualizacji firmware ani tego, czy robot wymaga stałego dostępu do internetu."
            },
            {
              "heading": "Higiena sieciowa i sprzedaż używanego sprzętu",
              "body": "Włącz silne hasło i uwierzytelnianie dwuskładnikowe (2FA), aktualizuj oprogramowanie, wyłącz kamerę i mikrofon, jeśli ich nie używasz, oraz podepnij robota do wydzielonej sieci gościnnej Wi-Fi (lub VLAN IoT). Przed sprzedażą albo oddaniem usuń urządzenie z konta, wykonaj reset fabryczny i skasuj zapisane mapy w chmurze."
            }
          ]
        },
        {
          "id": "bateria-global-serwis",
          "number": "08",
          "category": "Bateria i serwis",
          "title": "Żywotność akumulatora, naprawy, części i różnice między rynkami",
          "summary": "Kiedy bateria wymaga wymiany, co realnie oznaczają unijne przepisy od 2027 r. i na co uważać przy zakupie sprzętu z zagranicy.",
          "readTime": "1 min czytania",
          "span": "wide",
          "accent": "plum",
          "sections": [
            {
              "heading": "Bateria Li-Ion to część zużywalna",
              "body": "Typowy akumulator wytrzymuje ok. 2–5 lat (zależnie od liczby cykli, trybu turbo, dywanów i temperatury przy stacji). Jeśli zauważysz gwałtowne skrócenie czasu pracy, sprawdź dostępność oryginalnej części z pasującym napięciem i złączem. Nigdy nie otwieraj ani nie ładuj akumulatora, który jest spuchnięty, gorący, uszkodzony albo ma chemiczny zapach."
            },
            {
              "heading": "Przepisy UE od 2027 r. — bez nadmiernych obietnic",
              "body": "Unijne rozporządzenie bateryjne przewiduje, że od 18 lutego 2027 r. przenośne baterie w objętych nim kategoriach produktów mają być możliwe do wyjęcia i wymiany przez użytkownika przy użyciu podstawowych narzędzi. Prawo przewiduje jednak wyjątki (m.in. dla urządzeń narażonych na wodę) — nie zakładaj więc, że każdy robot na rynku zyska identyczną konstrukcję."
            },
            {
              "heading": "Zakup lokalny vs import",
              "body": "W różnych krajach te same modele różnią się napięciem zasilania stacji, typem wtyczki, regionem serwera w aplikacji, dostępnością worków i warunkami gwarancji. Zawsze sprawdzaj lokalnego dystrybutora, serwis i długość wsparcia oprogramowania przed zakupem."
            }
          ]
        }
      ],
      "floorEyebrow": "Rodzaje podłóg",
      "floorHeading": "Szybka ściąga według nawierzchni",
      "floorGuide": [
        {
          "surface": "Panele, winyl i drewno",
          "advice": "Wystarcza niższa moc (ok. 8–10 tys. Pa) i delikatne dozowanie wody zgodne z zaleceniem producenta podłogi."
        },
        {
          "surface": "Płytki, gres i kuchnia",
          "advice": "Sprawdza się stacja myjąca mopy oraz harmonogram „po posiłku — tylko kuchnia”. Duże mokre plamy i tłuszcz zetrzyj ręcznie."
        },
        {
          "surface": "Dywany i wykładziny",
          "advice": "Szukaj podbijania mocy, szczotki przeciw plątaniu włosów oraz pewnego unoszenia mopów (albo stref bez mopowania)."
        },
        {
          "surface": "Kilka pięter i schody",
          "advice": "Wybierz zapis wielu map; czujniki krawędzi pomagają, ale na ciemnych podłogach nie zastępują fizycznej barierki."
        }
      ],
      "troubleEyebrow": "Pierwsza pomoc",
      "troubleHeading": "Gdy robot zachowuje się dziwnie — szybka diagnoza",
      "troubleLead": "Zanim oddasz urządzenie do serwisu, sprawdź osiem najczęstszych usterek eksploatacyjnych, które zwykle da się usunąć w dwie minuty.",
      "troubleHeaders": [
        "Objaw",
        "Najczęstsza przyczyna",
        "Bezpieczny pierwszy krok"
      ],
      "troubleshooting": [
        {
          "symptom": "Kręci się w kółko lub gubi mapę",
          "cause": "Zabrudzone czujniki, przesunięta stacja albo błąd zapisanej mapy.",
          "action": "Przetrzyj suche okna sensorów, sprawdź pozycję bazy i uruchom ponowne mapowanie po weryfikacji ustawień."
        },
        {
          "symptom": "Nie wraca do stacji lub nie ładuje",
          "cause": "Zablokowany podjazd, kurz na stykach ładowania albo luźny przewód.",
          "action": "Odsłoń przestrzeń przed bazą, odłącz zasilacz i delikatnie oczyść styki suchą ściereczką."
        },
        {
          "symptom": "Stacja nieprzyjemnie pachnie",
          "cause": "Zalegająca brudna woda, niedosuszony mop albo zabrudzona tacka.",
          "action": "Opróżnij zbiornik brudnej wody, umyj i dokładnie wysusz tackę, filtr oraz nakładki mopujące."
        },
        {
          "symptom": "Słabo zbiera brud",
          "cause": "Zapchany filtr HEPA, pełny worek, zablokowany kanał albo zużyta szczotka.",
          "action": "Oczyść filtr (nie mocz, jeśli producent zabrania), sprawdź kanał wlotowy i usuń nawinięte włosy."
        },
        {
          "symptom": "Bateria szybko spada",
          "cause": "Tryb maksymalny na dywanie, niska temperatura, blokada kół albo zużyte ogniwa.",
          "action": "Sprawdź, czy szczotka i koła obracają się swobodnie. Przy spuchniętym akumulatorze nie ładuj go — zgłoś do serwisu."
        },
        {
          "symptom": "Aplikacja nie chce się połączyć",
          "cause": "Zmiana routera lub hasła albo sieć 5 GHz zamiast wymaganej 2,4 GHz.",
          "action": "Upewnij się, że łączysz się przez pasmo 2,4 GHz, sprawdź uprawnienia aplikacji i zaktualizuj router/firmware."
        }
      ],
      "lifeEyebrow": "Perspektywa z drugiej strony podłogi",
      "lifeHeading": "Życie z robotem po ludzku — nie tylko suche paskale",
      "lifeLead": "Większość zestawień brzmi jak instrukcja do tokarki. My patrzymy na robota jak na cichego dyrygenta porannej rutyny, mały łazik ekspedycyjny dla dzieci i obiekt uważnej obserwacji domowego kota.",
      "lifeMoments": [
        {
          "eyebrow": "01 · Ekonomia czasu",
          "title": "Urlop w plasterkach: ponad 100 godzin rocznie z powrotem",
          "body": "Kwadrans odkurzania dziennie to około 90–120 godzin w roku — niemal trzy pełne tygodnie pracy etatowej, które zamiast za rurą odkurzacza spędzasz przy spokojnej kawie, z książką albo na spacerze. W przedpokoju robot działa jak cichy pit-stop: zgarnia piasek spod butów, kółek wózka dziecięcego i błoto z psich łap, zanim rozniosą się po całym salonie.",
          "note": "Rytm dnia: najlepiej włączać go w tle — podczas zakupów, kąpieli dzieci albo pracy zdalnej w drugim pokoju."
        },
        {
          "eyebrow": "02 · Dzieci i zabawa",
          "title": "Domowy łazik marsjański na pilota i sprytny patent na klocki",
          "body": "Dzieci uwielbiają patrzeć, jak dysk z szachową precyzją omija nogi krzeseł, i często nadają mu własne imię. Gdy model ma fizycznego pilota albo tryb ręcznego sterowania w aplikacji, w minutę zamienia się w sprzątający bolid — maluch ma frajdę, a Ty odkurzasz płatki spod stołu. Wystarczy też hasło „za pięć minut rusza patrol podłogi”, żeby klocki magicznie wracały do pudełka.",
          "note": "Bezpieczeństwo: dzieci obserwują i sterują, ale nie siadają na obudowie ani nie wkładają palców pod szczotkę."
        },
        {
          "eyebrow": "03 · Kot na pokładzie i pieski spokój",
          "title": "Pasażer na gapę, bocianie gniazdo i spokojna dyplomacja",
          "body": "Popularne nagrania kotów jadących na robocie nie biorą się znikąd — odważniejsze mruczki potrafią traktować go jak powolny tramwaj przez salon, podczas gdy ostrożniejsze przez kilka dni obserwują go z szafki niczym żeglarz z bocianiego gniazda. Z psem najlepiej działa metoda małych kroków: pierwszy kurs z niską mocą, smakołyk obok stacji i zero pośpiechu.",
          "note": "Z życia wzięte: miski z wodą i kuwetę zaznacz jako strefę wykluczoną, a cięższe zwierzaki zniechęcaj do skakania na kopułę LiDAR."
        },
        {
          "eyebrow": "04 · Nieoczekiwane sytuacje",
          "title": "Cichy sufler po konfetti, przesadzaniu kwiatów i naleśnikach",
          "body": "W folderach reklamowych podłogi lśnią już przed testem, a w prawdziwym mieszkaniu wygrywa pomocnik od mąki na kafelkach, ziemi wysypanej z doniczki, igieł spod choinki i konfetti po dziecięcych urodzinach. Działa jak dyskretny sufler za kulisami teatru: nie gra głównej roli, ale dba o to, żeby w skarpetkach nic nie chrzęściło — również u seniorów i osób oszczędzających kręgosłup.",
          "note": "Pomysł na prezent: dla młodych rodziców i dziadków to jeden z najbardziej wdzięcznych prezentów na parapetówkę."
        }
      ],
      "lifeQuote": "Najlepszy robot sprzątający to nie ten, który bije rekord paskali w katalogu, tylko ten, o którym zapominasz na dwa tygodnie — dopóki chodząc w skarpetkach nie zdziwisz się, że na podłodze wciąż nie ma ani jednego okrucha."
    },
    "methodology": {
      "eyebrow": "Jak czytać zestawienie",
      "heading": "Przejrzyste zasady bez ukrytych ocen",
      "lead": "Zestawienie skupia się na rzeczach, które realnie decydują o tym, czy robot ułatwi życie na co dzień, zamiast stać nieużywany w rogu pokoju.",
      "principles": [
        {
          "number": "01.",
          "title": "Konkretne parametry zamiast jednej noty",
          "description": "Każdy robot pokazuje realny przedział cenowy, moc ssania, zmierzoną wysokość (albo uczciwą informację „brak danych”) i możliwości stacji bazowej."
        },
        {
          "number": "02.",
          "title": "Zaleta, wada i profil użytkownika",
          "description": "Przy każdym modelu obok głównego atutu znajdziesz konkretny kompromis oraz krótką wskazówkę, dla jakiego mieszkania będzie najbardziej sensowny."
        },
        {
          "number": "03.",
          "title": "Uczciwe rozdzielenie deklaracji od realiów",
          "description": "Moc w paskalach czy maksymalna wysokość progu to deklaracje producentów. Ostateczną cenę, dostępność części, napięcie i warunki gwarancji zawsze weryfikujesz lokalnie."
        }
      ],
      "decisionEyebrow": "Uczciwa ocena",
      "decisionHeading": "Kiedy robot się sprawdzi, a kiedy lepiej odkurzacz tradycyjny",
      "prosHeading": "Robot ma największy sens, gdy:",
      "pros": [
        "Masz głównie twarde podłogi (panele, gres, winyl) i niskie dywany.",
        "Chcesz utrzymywać porządek codziennie między większymi sprzątaniami.",
        "W domu jest pies, kot lub alergik — stacja z workiem i dobrym filtrem ograniczają kontakt z kurzem.",
        "Brakuje Ci czasu na codzienne odkurzanie dużego metrażu albo wolisz sprzątanie pod swoją nieobecność."
      ],
      "consHeading": "Lepiej wybrać klasyczny odkurzacz, gdy:",
      "cons": [
        "Większość podłóg zajmują grube dywany z wysokim włosiem lub chodniki z frędzlami.",
        "Na podłodze stale leżą kable, klocki, skarpetki i drobne zabawki bez miejsca na ich odłożenie.",
        "Oczekujesz jednego urządzenia do kanap, materaca, schodów i usuwania zaschniętego tłuszczu lub dużych kałuż.",
        "Nie masz miejsca na stację lub szukasz jedynego odkurzacza przy małym budżecie."
      ],
      "checklistEyebrow": "Przed zamówieniem",
      "checklistHeading": "4 rzeczy do sprawdzenia w 2 minuty",
      "checklist": [
        {
          "step": "01.",
          "title": "Zmierz prześwit pod kanapą i łóżkiem",
          "description": "Sprawdź najniższy punkt pod meblami i porównaj z wysokością w najwyższym punkcie robota, zostawiając minimum 0,5 cm zapasu."
        },
        {
          "step": "02.",
          "title": "Policz progi i zabezpiecz schody",
          "description": "Zwykłe modele pokonują progi do ok. 2 cm. Wyższe listwy wymagają podnoszonego podwozia lub rampy, a otwarte schody — barierki."
        },
        {
          "step": "03.",
          "title": "Zaplanuj miejsce na stację bazową",
          "description": "Baza myjąca mopy potrzebuje ok. 40×50 cm podłogi, gniazdka oraz wolnego miejsca z przodu i od góry na obsługę zbiorników."
        },
        {
          "step": "04.",
          "title": "Sprawdź części, gwarancję i prywatność",
          "description": "Upewnij się, że w Twoim kraju łatwo kupić worki, filtry i baterię oraz czy aplikacja pozwala wyłączyć kamerę i skasować mapę."
        }
      ]
    },
    "faq": {
      "eyebrow": "Najczęstsze pytania",
      "heading": "Pytania przed zakupem robota",
      "items": [
        {
          "id": "faq-zastapi-odkurzacz",
          "question": "Czy robot sprzątający całkowicie zastąpi zwykły odkurzacz?",
          "answer": "Nie — oba urządzenia najlepiej traktować jako uzupełniające się narzędzia do różnych zadań.",
          "subSections": [
            {
              "heading": "Co robot przejmie codziennie",
              "body": "Panele, płytki, niskie dywany, codzienny kurz i piasek przy drzwiach — dzięki czemu rzadziej wyciągasz duży odkurzacz."
            },
            {
              "heading": "Do czego zostaje sprzęt ręczny",
              "body": "Schody, kanapy, materace, wnętrze samochodu, grube dywany i szybkie sprzątnięcie rozsypanego bałaganu."
            }
          ]
        },
        {
          "id": "faq-stacja-mopy",
          "question": "Czy warto dopłacić do stacji, która sama myje mopy?",
          "answer": "Dopłata ma sens przede wszystkim wtedy, gdy mopujesz częściej niż raz w tygodniu.",
          "subSections": [
            {
              "heading": "Stacja samoopróżniająca (tylko kurz)",
              "body": "Mniejsza, tańsza i wystarczająca, jeśli głównie odkurzasz, a nakładkę myjącą wypierzesz ręcznie raz na jakiś czas."
            },
            {
              "heading": "Pełna stacja myjąco-susząca",
              "body": "Świetna w kuchni, przedpokoju i przy zwierzętach. Pamiętaj jednak, że tackę i zbiorniki trzeba okresowo umyć."
            }
          ]
        },
        {
          "id": "faq-moc-ssania",
          "question": "Czy wyższa moc ssania (Pa) zawsze oznacza lepsze odkurzanie?",
          "answer": "Nie — paskale opisują tylko podciśnienie w jednym punkcie układu ssącego.",
          "subSections": [
            {
              "heading": "Co jeszcze wpływa na efekt",
              "body": "Przepływ powietrza, budowa i docisk szczotki, uszczelnienie kanału oraz to, jak wolno robot przejeżdża przez brud."
            },
            {
              "heading": "Ile zwykle wystarcza",
              "body": "Na gładkich panelach i płytkach 8 000–10 000 Pa bez trudu zbiera kurz, okruchy i codzienny piasek."
            }
          ]
        },
        {
          "id": "faq-siersc-wlosy",
          "question": "Czy robot poradzi sobie z sierścią, długimi włosami i żwirkiem z kuwety?",
          "answer": "Na twardych podłogach i niskich dywanach radzi sobie bardzo dobrze, o ile dobierzesz odpowiednią konstrukcję.",
          "subSections": [
            {
              "heading": "Na co zwrócić uwagę w modelu",
              "body": "Szczotka anti-tangle (gumowa lub z grzebieniem), szczelny filtr oraz stacja opróżniająca zmniejszająca kontakt z sierścią."
            },
            {
              "heading": "Ograniczenia bezpieczeństwa",
              "body": "Żadna kamera AI nie gwarantuje 100% ominięcia odchodów — wokół kuwety i misek zawsze ustaw strefę wykluczoną."
            }
          ]
        },
        {
          "id": "faq-kuchnia-chemia",
          "question": "Czy do zbiornika z wodą można wlać ocet lub płyn do naczyń?",
          "answer": "Nie, chyba że instrukcja konkretnego modelu wyraźnie dopuszcza dany środek. Domowa chemia potrafi uszkodzić pompę, uszczelki i wężyki oraz unieważnić gwarancję. Rozlaną zupę, tłuszcz i szkło zawsze usuń najpierw ręcznie."
        },
        {
          "id": "faq-goraca-woda",
          "question": "Czy mycie mopów w gorącej wodzie dezynfekuje podłogę?",
          "answer": "Nie. Wyższa temperatura w stacji pomaga skuteczniej wypłukać i odświeżyć zabrudzone nakładki mopujące, ale sprzątanie i dezynfekcja to dwa różne procesy."
        },
        {
          "id": "faq-meble",
          "question": "Czy robot zmieści się pod moją kanapą i łóżkiem?",
          "answer": "Zmierz najniższy prześwit w kilku punktach mebla i porównaj z wysokością robota w najwyższym punkcie (łącznie z kopułą LiDAR), zostawiając przynajmniej 0,5 cm luzu. Filtr „Niskie meble” pokazuje modele do 8,5 cm."
        },
        {
          "id": "faq-kable-progi",
          "question": "Czy dobry LiDAR gwarantuje omijanie kabli i skarpetek?",
          "answer": "Nie. Nawigacja i omijanie przeszkód to dwie osobne funkcje. LiDAR doskonale mapuje ściany i meble, ale płaskie kable, sznurówki czy skarpetki potrafią sprawić trudność nawet modelom z kamerami 3D — przed cyklem warto je podnieść."
        },
        {
          "id": "faq-schody-ciemne",
          "question": "Czy robot może spaść ze schodów lub zatrzymać się na czarnym dywanie?",
          "answer": "Czujniki uskoku znacznie ograniczają ryzyko upadku, ale zakurzone sensory albo bardzo ciemne i błyszczące podłogi potrafią zakłócić odczyt. Przy otwartych schodach nie polegaj na czujnikach jako jedynej barierze i nie stawiaj stacji tuż przy krawędzi."
        },
        {
          "id": "faq-matter-prywatnosc",
          "question": "Czy wsparcie dla Matter oznacza, że robot jest w pełni bezpieczny prywatnościowo?",
          "answer": "Nie — Matter ujednolica lokalne sterowanie w smart home, ale nie zastępuje oceny aplikacji i chmury producenta.",
          "subSections": [
            {
              "heading": "Co realnie daje Matter",
              "body": "Wygodne uruchamianie, pauzę, wybór trybu i podgląd statusu w jednej aplikacji bez mnożenia dodatkowych integracji."
            },
            {
              "heading": "Proste nawyki bezpieczeństwa",
              "body": "Silne hasło z 2FA, aktualny firmware, wyłączona kamera (gdy nie jest potrzebna) i sieć gościnna Wi-Fi lub VLAN dla IoT."
            }
          ]
        },
        {
          "id": "faq-sprzedaz-reset",
          "question": "Co zrobić przed sprzedażą lub oddaniem używanego robota?",
          "answer": "Odłącz urządzenie od swojego konta w aplikacji, usuń zapisane mapy i harmonogramy (także z chmury, jeśli jest dostępna taka opcja) oraz wykonaj pełny reset fabryczny. Rozłącz też integracje z asystentami głosowymi."
        },
        {
          "id": "faq-bateria-ue",
          "question": "Czy od 2027 r. każdy robot w Europie będzie miał baterię wymienianą bez serwisu?",
          "answer": "Nie należy tego tak upraszczać — przepisy obejmują konkretne kategorie i przewidują wyjątki.",
          "subSections": [
            {
              "heading": "Od kiedy wchodzą zasady",
              "body": "Unijne wymogi dotyczące wymiennych baterii przenośnych obowiązują od 18 lutego 2027 r. dla objętych nimi urządzeń."
            },
            {
              "heading": "Dlaczego mogą być wyjątki",
              "body": "Część sprzętów narażonych na wodę lub wymagających szczelnej konstrukcji podlega odrębnym zasadom — zawsze sprawdzaj konkretny model."
            }
          ]
        },
        {
          "id": "faq-bateria-uszkodzona",
          "question": "Co zrobić, jeśli akumulator się grzeje lub jest spuchnięty?",
          "answer": "Natychmiast wyłącz urządzenie, odłącz je od zasilacza, nie próbuj go ładować ani otwierać obudowy baterii i skontaktuj się z autoryzowanym serwisem. Uszkodzone ogniwa litowo-jonowe wymagają bezpiecznej wymiany i utylizacji."
        },
        {
          "id": "faq-global-zakup",
          "question": "Czy mogę kupić robota z innego kraju lub kontynentu?",
          "answer": "Możesz, ale przed zamówieniem koniecznie zweryfikuj cztery kluczowe punkty zgodności.",
          "subSections": [
            {
              "heading": "Zasilanie i wersja aplikacji",
              "body": "Sprawdź napięcie stacji (100–240 V vs jednonapięciowa), typ wtyczki, ewentualną blokadę regionalną serwera i język komunikatów."
            },
            {
              "heading": "Części i gwarancja lokalna",
              "body": "Upewnij się, czy w Twoim kraju kupisz worki, filtry i szczotki oraz kto realnie rozpatrzy ewentualną reklamację."
            }
          ]
        },
        {
          "id": "faq-koszty",
          "question": "Ile realnie kosztuje utrzymanie robota w ciągu roku?",
          "answer": "W typowym mieszkaniu to zwykle ok. 150–450 zł rocznie, zależnie od metrażu, zwierząt i wyboru oryginałów lub zamienników.",
          "subSections": [
            {
              "heading": "Typowa częstotliwość wymian",
              "body": "Worki do stacji co kilka tygodni, filtr co 2–4 miesiące, a nakładki mopujące i szczotki raz lub dwa razy w roku."
            },
            {
              "heading": "Jak nie przepłacać",
              "body": "Kupuj sprawdzone pakiety części po SKU konkretnego modelu i regularnie czyść tackę stacji oraz bieżnik kół."
            }
          ]
        },
        {
          "id": "faq-dzieci-pilot",
          "question": "Czy dzieci lubią robota sprzątającego i czy można nim sterować pilotem?",
          "answer": "Bardzo często staje się domową atrakcją — maluchy chętnie go obserwują i nadają mu imię, a starszaki motywuje do zbierania klocków przed „patrolem”. Niektóre modele mają fizycznego pilota, a niemal wszystkie z aplikacją oferują tryb zdalnej jazdy ręcznej. Pamiętaj tylko, by dzieci nie siadały na obudowie i nie wkładały palców w okolice szczotki."
        },
        {
          "id": "faq-kot-pies",
          "question": "Czy kot naprawdę może jeździć na robocie i jak oswoić psa?",
          "answer": "Lekkie, odważne koty faktycznie potrafią urządzić sobie przejażdżkę po salonie, choć dla samej mechaniki i kopuły LiDAR lepiej ich do tego nie zachęcać. Z lękliwym psem zacznij od wyłączonego robota ze smakołykiem obok, potem puść go na najniższej mocy w sąsiednim pokoju i zostaw psu swobodną drogę ucieczki."
        },
        {
          "id": "faq-oszczednosc-czasu",
          "question": "Ile czasu oszczędza robot sprzątający i czy to dobry prezent dla seniora?",
          "answer": "Przy 15–20 minutach zamiatania dziennie odzyskujesz ok. 90–120 godzin rocznie. To także bardzo wdzięczny prezent dla seniorów (brak schylania się i dźwigania ciężkiego odkurzacza) — pod warunkiem prostego przycisku startu albo wcześniejszego ustawienia harmonogramu."
        }
      ]
    },
    "footer": {
      "description": "Przejrzyste zestawienie robotów sprzątających oparte na parametrach i realnych warunkach domowych. Zawsze porównaj aktualną cenę, napięcie i warunki gwarancji lokalnie.",
      "navAria": "Linki w stopce",
      "sectionsHeading": "Sekcje",
      "deployHeading": "Wdrożenie",
      "downloadZip": "Pobierz ZIP (FTP)",
      "htaccessLabel": "Plik .htaccess",
      "copyright": "© 2026 CzystyDom. Wszelkie prawa zastrzeżone.",
      "disclaimer": "Specyfikacje i orientacyjne przedziały cenowe według danych producentów. Wersja polska (PLN) i międzynarodowa (USD) przełączane automatycznie lub ręcznie."
    },
    "htaccessModal": {
      "eyebrow": "Gotowy plik konfiguracyjny",
      "title": "Zabezpieczona konfiguracja serwera .htaccess",
      "description": "Zawiera HTTPS, HSTS, ścisłe CSP, blokadę ukrytych plików i ataków w URL, kompresję Brotli/Gzip oraz reguły cache dla JSON i zasobów statycznych.",
      "closeAria": "Zamknij podgląd .htaccess",
      "copied": "Skopiowano",
      "copy": "Kopiuj zawartość",
      "download": "Pobierz .htaccess",
      "downloadZip": "Pobierz cały ZIP (FTP)"
    }
  },
  "en": {
    "meta": {
      "title": "CzystyDom — Global Robot Vacuum Comparison & Buyer Guide",
      "description": "Compare robot vacuums and 2-in-1 vacuum-mop hybrids by floor type, pet hair, low furniture, thresholds, dock automation, privacy, and battery lifespan.",
      "ogTitle": "CzystyDom — Global Robot Vacuum Comparison & Buyer Guide",
      "ogDescription": "Filter robots by real home conditions, compare specs side by side, and avoid costly mistakes before you buy."
    },
    "nav": {
      "mainAria": "Main navigation",
      "mobileAria": "Mobile navigation",
      "langAria": "Site language",
      "openMenuAria": "Open menu",
      "closeMenuAria": "Close menu",
      "links": [
        {
          "href": "#ranking",
          "label": "Lineup"
        },
        {
          "href": "#poradnik",
          "label": "Guide"
        },
        {
          "href": "#metodologia",
          "label": "How it works"
        },
        {
          "href": "#pytania",
          "label": "FAQ"
        }
      ],
      "cta": "Match a robot"
    },
    "hero": {
      "eyebrow": "2026 Global Guide · Real-home matching across markets",
      "title": "Find a robot vacuum that gives back your weekends and clean floors",
      "lead": "Less tracked-in grit in the entryway, zero crumbs under the dinner table, and 100+ hours a year returned to real life. Filter by rugs, pets, low sofas, or high thresholds to match a robot vacuum or 2-in-1 vacuum-and-mop to your home.",
      "primaryCta": "Explore the lineup",
      "secondaryCta": "How to choose smart",
      "svgAria": "Schematic diagram of a robot vacuum with LiDAR navigation and a sweeping path",
      "svgHeightLabel": "Stick · Hand",
      "metrics": [
        {
          "value": "20 models",
          "label": "approx. $125–$875 USD"
        },
        {
          "value": "up to 36,000 Pa",
          "label": "claimed suction rating"
        },
        {
          "value": "from 7.89 cm",
          "label": "3.1 in lowest profile"
        },
        {
          "value": "3 dock tiers",
          "label": "charge, empty, or wash"
        }
      ]
    },
    "ranking": {
      "eyebrow": "Interactive comparison",
      "heading": "Robot vacuum & mop lineup",
      "resultsPrefix": "Showing:",
      "clearFilters": "Reset filters",
      "quickChoice": "Quick pick:",
      "yourHome": "Your home:",
      "yourHomeAria": "Your home conditions",
      "budgetLabel": "Budget:",
      "sortLabel": "Sort:",
      "sortAria": "Sort lineup",
      "compareClear": "Clear selection",
      "compareNeedOneMore": "Pick 1 more model",
      "compareOpen": "Compare side by side",
      "emptyTitle": "No robot matches every selected condition",
      "emptyHint": "Uncheck one of the home filters or increase your approximate budget.",
      "emptyReset": "Clear all filters",
      "leaderBadge": "Top match",
      "colPrice": "approx. price",
      "colSuction": "suction",
      "colHeight": "height",
      "colDock": "dock type",
      "shopBtn": "Store",
      "shopUnavailableTitle": "Store link coming soon",
      "detailsSummary": "Pros, trade-off & best fit",
      "plusLabel": "Plus: ",
      "minusLabel": "Trade-off: ",
      "forLabel": "Best for: ",
      "compareAdded": "Comparing",
      "compareAdd": "Compare",
      "sourceAttribution": "20-model lineup built from manufacturer specifications and observed market price tiers (Dec 2026, converted to approx. USD). Asterisks (*) indicate variable stock or last known price for a phased-out model. Suction and threshold claims are manufacturer ratings — always verify local price, voltage/plug version, SKU, and warranty.",
      "batteryLabel": "Battery:",
      "mopLabel": "Mop type:",
      "mopLabels": {
        "flat": "flat pad",
        "vibrating": "vibrating pad",
        "dual-spin": "dual spinning pads",
        "roller": "roller mop"
      },
      "statusLabels": {
        "limited": "check stock",
        "discontinued": "discontinued"
      },
      "altImageLabels": {
        "color": "Alternate colorway",
        "accessories": "Sample dock & accessory bundle",
        "airflow": "Suction airflow graphic (13,000 Pa)"
      },
      "dockLabels": [
        "charging only",
        "auto-empty bin",
        "auto-empty & mop wash"
      ],
      "budgetOptions": [
        {
          "value": 0,
          "label": "no limit"
        },
        {
          "value": 1000,
          "label": "up to ~$250"
        },
        {
          "value": 1500,
          "label": "up to ~$375"
        },
        {
          "value": 2000,
          "label": "up to ~$500"
        },
        {
          "value": 2500,
          "label": "up to ~$625"
        },
        {
          "value": 3500,
          "label": "up to ~$875"
        }
      ],
      "sortOptions": [
        {
          "pole": "",
          "nazwa": "Recommended",
          "start": 1
        },
        {
          "pole": "cena",
          "nazwa": "Price",
          "start": 1
        },
        {
          "pole": "pa",
          "nazwa": "Suction",
          "start": -1
        },
        {
          "pole": "wys",
          "nazwa": "Height",
          "start": 1
        }
      ],
      "quickPresets": [
        {
          "id": "pets-rugs",
          "label": "Pets & rugs",
          "budget": 2500,
          "needs": [
            "siersc",
            "dywany"
          ]
        },
        {
          "id": "low-furniture",
          "label": "Low furniture",
          "budget": 0,
          "needs": [
            "meble"
          ]
        },
        {
          "id": "budget-dock",
          "label": "Under ~$375 w/ dock",
          "budget": 1500,
          "needs": [
            "siersc"
          ]
        }
      ],
      "needs": {
        "siersc": {
          "klucz": "siersc",
          "nazwa": "Pets & hair",
          "opis": "Better suited for pet fur and long hair pickup."
        },
        "dywany": {
          "klucz": "dywany",
          "nazwa": "Rugs & carpets",
          "opis": "Stronger pickup on low-to-medium rugs."
        },
        "meble": {
          "klucz": "meble",
          "nazwa": "Low sofas",
          "opis": "Up to 8.5 cm (3.3 in) tall for tight clearances."
        },
        "progi": {
          "klucz": "progi",
          "nazwa": "High thresholds",
          "opis": "Built to climb taller door transitions."
        },
        "omija": {
          "klucz": "omija",
          "nazwa": "Cables on floor",
          "opis": "Dedicated small-obstacle recognition."
        },
        "mopy": {
          "klucz": "mopy",
          "nazwa": "Mop-washing dock",
          "opis": "Automatically rinses mop pads at the dock."
        }
      },
      "robotCopy": {
        "qrevo-s-pro": {
          "widelki": "~$350–$625",
          "zalety": "Dual spinning mops lift 10 mm; 75°C (167°F) pad wash and drying.",
          "wada": "Owner notes: slightly louder during runs; 9.65 cm (3.8 in) tall.",
          "dla": "mixed homes with hard floors, rugs, and shedding pets."
        },
        "deebot-t50-pro-omni": {
          "widelki": "~$425–$625",
          "zalety": "Ultra-slim 8.1 cm (3.2 in), full hot-wash OMNI dock, ZeroTangle 2.0, AIVI 3D 3.0.",
          "wada": "Large base station needs floor space and top clearance for tanks.",
          "dla": "homes with low couches, pet hair, and larger floorplans."
        },
        "roomba-515": {
          "widelki": "~$350–$375",
          "zalety": "Low 8.35 cm (3.3 in) chassis, DualClean pads, 60°C (140°F) AutoWash dock.",
          "wada": "Owner notes: initial floor map occasionally takes a second run.",
          "dla": "low furniture and buyers preferring the iRobot ecosystem."
        },
        "dreame-l40-ultra-ae": {
          "widelki": "~$525",
          "zalety": "TriCut 3.0 anti-tangle brush, MopExtend, and 75°C (167°F) pad washing.",
          "wada": "AE variant differs in kit and parts from other L40 Ultra editions.",
          "dla": "pet households with long hair and large tiled zones."
        },
        "dreame-l10s-ultra-gen2": {
          "widelki": "~$425–$450",
          "zalety": "MopExtend edge arm, auto water/detergent dosing, up to 240 min runtime.",
          "wada": "10.5 mm mop lift only — use no-mop zones on thick carpets.",
          "dla": "balanced vacuuming and mopping in the mid-range tier."
        },
        "saros-20": {
          "widelki": "~$650–$875",
          "zalety": "7.98 cm (3.1 in) profile, AdaptiLift 3.0 (dual steps up to 8.8 cm / 3.5 in), 100°C wash.",
          "wada": "Premium price; 8.8 cm figure applies to a specific dual-step layout.",
          "dla": "demanding homes combining high thresholds and low sofas."
        },
        "dreame-x50-ultra-complete": {
          "widelki": "~$725",
          "zalety": "ProLeap (42 mm single / 60 mm two-step), retractable LiDAR (8.9 cm / 3.5 in), 80°C wash.",
          "wada": "Measures 11.1 cm (4.4 in) with turret raised — only clears 8.9 cm while retracted.",
          "dla": "large homes with tall transitions, pets, and full accessory kits."
        },
        "deebot-x9-pro-omni": {
          "widelki": "~$500*",
          "zalety": "Self-rinsing OZMO Roller mop, high-airflow BLAST suction, 6,400 mAh pack.",
          "wada": "Stock can be intermittent; roller requires different upkeep than spin pads.",
          "dla": "buyers prioritizing active hard-floor washing with a roller mop."
        },
        "eufy-omni-c28": {
          "widelki": "~$675",
          "zalety": "HydroJet roller mop at 270 rpm with live rinsing and DuoSpiral anti-tangle brushes.",
          "wada": "Tall 11.05 cm (4.35 in) chassis — check low sofa and cabinet clearances.",
          "dla": "tile-heavy homes and kitchens valuing continuously rinsed mopping."
        },
        "xiaomi-x20-plus": {
          "widelki": "~$350–$400",
          "zalety": "Full all-in-one dock with 4 L water tanks, dual spinning mops, LDS mapping.",
          "wada": "Modest 6,000 Pa rating — less headroom on thicker rugs.",
          "dla": "budget-friendly entry into wash-dock convenience on hard floors."
        },
        "freo-z-ultra": {
          "widelki": "up to ~$575*",
          "zalety": "Dual RGB obstacle cameras and close edge-reaching mop pads.",
          "wada": "10.96 cm (4.3 in) tall; tank may need refilling around 80 m² (860 sq ft).",
          "dla": "tile and clutter-prone everyday floors with cables or toys."
        },
        "eufy-omni-c20": {
          "widelki": "~$550",
          "zalety": "Compact 8.5 cm (3.35 in) height with full wash dock and 6 N mop pressure.",
          "wada": "3,200 mAh battery, 7,000 Pa, and room-temperature air drying.",
          "dla": "smaller homes with low furniture and mostly hard floors."
        },
        "q10-vf-plus": {
          "widelki": "up to ~$450",
          "zalety": "VibraRise 2.0 vibrating mop, LiDAR, dual anti-tangle, bagged auto-empty base.",
          "wada": "Dock empties dust only (no mop wash); do not confuse with PF+ variant.",
          "dla": "buyers who mainly want hands-off vacuuming without frequent bin emptying."
        },
        "dreame-d20-plus": {
          "widelki": "~$240",
          "zalety": "Large 5 L auto-empty bag, DuoBrush hair handling, up to 285 min runtime.",
          "wada": "Basic passive flat mop with manual pad rinsing.",
          "dla": "value buyers wanting strong vacuuming, pet pickup, and auto-empty."
        },
        "q7-bf-plus": {
          "widelki": "up to ~$350",
          "zalety": "PreciSense LiDAR, anti-tangle brushes, RockDock Plus auto-empty base.",
          "wada": "Static flat mop and 3,200 mAh pack — do not confuse with TF+ variant.",
          "dla": "hard floors and daily pet hair on a tighter budget."
        },
        "iq660-plus": {
          "widelki": "~$275",
          "zalety": "360° LiDAR, 5-floor maps, HEPA H13 filter, auto-empty dock (5 bags included).",
          "wada": "Hand-washed microfiber mop pad; check local bag/parts availability.",
          "dla": "budget shoppers wanting an auto-empty station."
        },
        "xiaomi-s20-plus": {
          "widelki": "~$275",
          "zalety": "Dual spinning liftable mops, LDS navigation, generous 5,200 mAh battery.",
          "wada": "Charging-only dock — dustbin and mop pads are handled manually.",
          "dla": "smaller homes wanting dual-spin mops without a bulky station."
        },
        "roomba-115": {
          "widelki": "~$125–$250",
          "zalety": "Lowest 7.89 cm (3.1 in) profile, ClearView LiDAR, extending side brush.",
          "wada": "Base kit uses a charging-only dock (AutoEmpty sold in pricier bundle); small battery.",
          "dla": "studios, compact apartments, and very low bed frames."
        },
        "xiaomi-5-pro": {
          "widelki": "~$475*",
          "zalety": "Retractable dToF (8.8 cm / 3.46 in), 20,000 Pa, triple AI camera, hot-water dock.",
          "wada": "Verify local stock and review camera/cloud privacy settings carefully.",
          "dla": "tech-focused buyers willing to actively manage smart camera privacy."
        },
        "mova-p10-pro-ultra": {
          "widelki": "last ~$300*",
          "zalety": "FlexReach edge mop, full wash-and-dry dock, 5,200 mAh at its final clearance price.",
          "wada": "Phased out on official store (succeeded by newer gen); 10.38 cm (4.1 in) tall.",
          "dla": "benchmarking remaining clearance deals backed by solid local warranty."
        }
      }
    },
    "compare": {
      "eyebrow": "Side-by-side matrix",
      "title": "Compare selected models",
      "closeAria": "Close comparison",
      "paramHeader": "Spec",
      "rowPrice": "Approx. price",
      "rowSuction": "Suction",
      "rowHeight": "Height",
      "rowBattery": "Battery",
      "rowMop": "Mop type",
      "rowDock": "Dock",
      "yes": "Yes",
      "notDeclared": "Not listed",
      "rowPlus": "Plus",
      "rowMinus": "Trade-off",
      "rowFor": "Best for",
      "rowOffer": "Offer",
      "checkPrice": "Check local price",
      "linkMissing": "Link not added"
    },
    "guide": {
      "eyebrow": "Global buyer guide",
      "heading": "What actually matters before you buy",
      "lead": "Practical engineering without the hype: navigation vs obstacle avoidance, what Pa ratings really mean, mop and dock trade-offs, pets, privacy, batteries, and cross-border caveats.",
      "readArticle": "Read guide",
      "closeArticleAria": "Close article",
      "backToPage": "Back to page",
      "airflowCaption": "Illustrative suction airflow diagram (13,000 Pa). Air-path seal and brush geometry matter just as much as the headline rating.",
      "articles": [
        {
          "id": "moc-ssania-dywany",
          "number": "01",
          "category": "Performance",
          "title": "Why suction numbers (Pa) alone do not prove clean floors",
          "summary": "Airflow, duct sealing, brush agitation, and drive speed work together — big Pa ratings on the box only tell half the story.",
          "readTime": "1 min read",
          "span": "wide",
          "accent": "teal",
          "sections": [
            {
              "heading": "Pressure (Pa) vs real pickup",
              "body": "Pascals measure peak static vacuum pressure at one point inside the motor assembly. Actual dirt pickup on hardwood or carpet depends equally on airflow volume, inlet geometry, brush contact, duct sealing, and forward speed."
            },
            {
              "heading": "Vacuum-only vs 2-in-1 hybrid on carpets",
              "body": "In homes with wall-to-wall carpet, a dedicated robot vacuum or a 2-in-1 hybrid that reliably lifts or detaches its mop module prevents damp edges and preserves brush contact. Check whether the robot actually raises the pad high enough for your rug pile."
            },
            {
              "heading": "Edges and tight corners",
              "body": "Even strong suction cannot reach past a rigid bumper. Side-brush geometry, extendable mop arms, and smart perimeter routing determine how cleanly baseboards get swept without scattering crumbs."
            }
          ]
        },
        {
          "id": "wysokosc-i-meble",
          "number": "02",
          "category": "Fit & clearances",
          "title": "Measure height at the tallest point — and watch dark stairs",
          "summary": "A 30-second tape-measure check prevents dusty islands under couches and explains why cliff sensors have limits.",
          "readTime": "1 min read",
          "span": "narrow",
          "accent": "plum",
          "sections": [
            {
              "heading": "Count the turret, not just the bumper",
              "body": "Always compare furniture clearance against the tallest point (including LiDAR turrets, housings, or retractable sensors). Leave at least 0.5–1 cm (0.2–0.4 in) of breathing room for sagging cushions, rugs, or uneven floors."
            },
            {
              "heading": "Thresholds & cliff-sensor caution",
              "body": "Climbing ability depends on bevel shape, wheel diameter, and approach angle — not one spec figure alone. Optical cliff sensors help guard stairs, yet glossy or very dark floors can trigger false drops, and dust dulls sensitivity. Never treat sensors as a substitute for stair gates."
            }
          ]
        },
        {
          "id": "stacja-bazowa",
          "number": "03",
          "category": "Docks & TCO",
          "title": "5 dock types and real total cost of ownership (TCO)",
          "summary": "Auto-wash docks reduce daily chores dramatically, but none are zero-maintenance. Plan floor space and ongoing consumables upfront.",
          "readTime": "1 min read",
          "span": "narrow",
          "accent": "slate",
          "sections": [
            {
              "heading": "From charging pads to plumbed stations",
              "body": "Docks fall into five tiers: charging only, auto-empty (bagged or bagless), mop-washing, wash-and-dry (warm air), and plumbed water/drain hookups. More automation saves daily rinsing, yet adds water tanks, wash trays, pumps, and seals that need routine cleaning."
            },
            {
              "heading": "Ownership costs beyond day one",
              "body": "Factor in replacement dust bags, filters, side brushes, mop pads or rollers, approved cleaning solution, electricity, and an eventual Li-Ion battery swap. Full wash docks typically need ~40×50 cm (16×20 in) of floor space plus top clearance to lift water tanks."
            }
          ]
        },
        {
          "id": "zwierzeta-kable-progi",
          "number": "04",
          "category": "Pets & allergies",
          "title": "Pet hair, anti-tangle rollers, allergies, and bowl zones",
          "summary": "A single \"great for pets\" label hides four separate behaviors. Split them apart so shedding season stays effortless.",
          "readTime": "1 min read",
          "span": "wide",
          "accent": "teal",
          "sections": [
            {
              "heading": "Four separate pet checks",
              "body": "Evaluate carpet fur pickup, hard-floor hair sweeping (without scattering), brush tangle resistance (anti-tangle), and auto-empty clogging separately. Anti-tangle rollers dramatically reduce hair wrapping, though occasional axle and side-brush cleaning is still normal."
            },
            {
              "heading": "Pet waste and anxious companions",
              "body": "Camera-based obstacle avoidance lowers risk, yet no AI system guarantees 100% pet-waste detection — especially in dim light or on dark flooring. Avoid unattended runs if a pet has stomach trouble, and put no-go zones around water bowls and litter boxes."
            },
            {
              "heading": "Allergies without medical overclaims",
              "body": "Regular pickup and sealed auto-empty bags limit airborne dust during disposal. However, a \"HEPA-like\" label is not the same as certified filtration, and no robot replaces dedicated air purifiers or deep upholstery cleaning."
            }
          ]
        },
        {
          "id": "mopowanie-kuchnia",
          "number": "05",
          "category": "Mopping & kitchen",
          "title": "Flat pad vs dual-spin vs roller mop — and what never goes in the tank",
          "summary": "Match mop hardware to your floors, learn why hot-water washing is not disinfection, and protect your internal water pump.",
          "readTime": "1 min read",
          "span": "wide",
          "accent": "plum",
          "sections": [
            {
              "heading": "Three mop architectures compared",
              "body": "Passive flat pads suit light dusting and require frequent rinsing. Dual spinning pads scrub dried spots better, though heavily saturated pads can smear wet messes. Fresh-water roller mops continuously separate dirty water into a dedicated tank, at the cost of extra pumps and tank cleaning."
            },
            {
              "heading": "Kitchen realities",
              "body": "Robots excel at toast crumbs, flour, and light footprints — especially on an \"after dinner — kitchen only\" zone schedule. Wipe up spilled soup, cooking oil, glass shards, or heavy grease manually before sending the robot out."
            },
            {
              "heading": "Hot water and detergents",
              "body": "Hot-water wash cycles help refresh dirty pads at the dock, but washing a mop pad does not disinfect your kitchen floor. Never pour vinegar, bleach, dish soap, or unapproved cleaners into the tank — they degrade pumps, tubing, and seals."
            }
          ]
        },
        {
          "id": "nawigacja-a-omijanie",
          "number": "06",
          "category": "Navigation & sensors",
          "title": "Navigation is not obstacle avoidance: LiDAR, cameras, and cables",
          "summary": "A robot can map your floorplan with surgical precision and still swallow a flat phone charger or snag on a stray sock.",
          "readTime": "1 min read",
          "span": "narrow",
          "accent": "slate",
          "sections": [
            {
              "heading": "Two distinct skills",
              "body": "Navigation answers \"where am I and how do I cover every room?\" Obstacle avoidance asks \"what is lying right in front of me?\" LiDAR excels at room mapping even in pitch dark, whereas thin cords, shoelaces, socks, and shiny objects challenge even 3D sensors and vision models."
            },
            {
              "heading": "Dark floors and reflective surfaces",
              "body": "Optical/IR sensors read light bounce. Glossy tile, mirrored trim, and deep black carpets can confuse mapping or cliff detection. A quick wipe of the sensor windows every few weeks keeps behavior predictable."
            }
          ]
        },
        {
          "id": "prywatnosc-matter-ai",
          "number": "07",
          "category": "Privacy & smart home",
          "title": "Matter, cloud maps, cameras, and safe resale resets",
          "summary": "Modern robots process floorplans and home schedules. Practical steps that keep smart cleaning under your control.",
          "readTime": "1 min read",
          "span": "narrow",
          "accent": "teal",
          "sections": [
            {
              "heading": "What Matter actually covers",
              "body": "Matter standardizes smart-home control (start, stop, cleaning modes, status) across ecosystems. It does not guarantee full app privacy, local-only map storage, or strong cloud account security — check each model’s privacy policy and firmware update record separately."
            },
            {
              "heading": "Network hygiene and selling your robot",
              "body": "Use a strong unique password with MFA, enable firmware updates, turn off unused camera/microphone features, and place the robot on a guest Wi-Fi or IoT VLAN. Before selling or donating, unbind it from your account, delete cloud maps, and run a factory reset."
            }
          ]
        },
        {
          "id": "bateria-global-serwis",
          "number": "08",
          "category": "Battery & global ownership",
          "title": "Li-Ion lifespan, EU 2027 battery rules, and buying across regions",
          "summary": "How long batteries last, what regional rules carefully mean, and what to check before importing a model from abroad.",
          "readTime": "1 min read",
          "span": "wide",
          "accent": "plum",
          "sections": [
            {
              "heading": "Batteries wear — handle safely",
              "body": "Typical Li-Ion packs last roughly 2–5 years depending on charge cycles, carpet load, and dock temperature. Confirm genuine replacement pack availability before buying. If a battery swells, overheats, leaks, or smells chemical, stop charging immediately and contact authorized service — never open the pack."
            },
            {
              "heading": "Regional law nuance (EU 2027 battery rule)",
              "body": "Starting February 18, 2027, EU battery rules expand requirements for user-replaceable portable batteries in covered product categories. Legal exceptions exist (including certain appliances exposed to water), so do not assume every robot sold globally will have a tool-free swap."
            },
            {
              "heading": "Voltage, plugs, and local service worldwide",
              "body": "The same model name can ship with different dock voltages (100–240 V vs region-locked), plug shapes, app server regions, warranty terms, and bag/filter stock. Always confirm local distributor support, voltage compatibility, and spare-parts supply in your country."
            }
          ]
        }
      ],
      "floorEyebrow": "By floor surface",
      "floorHeading": "Quick cheat sheet for your floors",
      "floorGuide": [
        {
          "surface": "Hardwood, vinyl & laminate",
          "advice": "Moderate suction (8,000–10,000 Pa) and low moisture settings following your flooring manufacturer’s rules."
        },
        {
          "surface": "Tile & kitchen zones",
          "advice": "A mop-washing dock and an \"after dinner — kitchen only\" zone rule work best. Wipe heavy grease or spills manually."
        },
        {
          "surface": "Rugs & carpets",
          "advice": "Look for auto carpet boost, anti-tangle rollers, and reliable mop lifting (or strict no-mop zones)."
        },
        {
          "surface": "Multi-floor & stairs",
          "advice": "Pick multi-map storage; cliff sensors help, yet never rely on them as the sole barrier on open stairs."
        }
      ],
      "troubleEyebrow": "Quick troubleshooting",
      "troubleHeading": "When a robot acts up — 2-minute checks",
      "troubleLead": "Before requesting warranty service, run through eight everyday causes you can usually fix safely at home.",
      "troubleHeaders": [
        "Symptom",
        "Likely cause",
        "Safe first step"
      ],
      "troubleshooting": [
        {
          "symptom": "Spins in circles or loses map",
          "cause": "Dusty sensors, moved dock, or a corrupted floorplan.",
          "action": "Wipe dry sensor windows, verify dock position, and remap only after checking saved settings."
        },
        {
          "symptom": "Won’t dock or charge",
          "cause": "Blocked approach, dusty charging contacts, or loose power cord.",
          "action": "Clear space in front of the dock, unplug it, and gently wipe metal contacts with a dry cloth."
        },
        {
          "symptom": "Dock smells damp or sour",
          "cause": "Stale dirty water, wet mop pad, or biofilm in the wash tray.",
          "action": "Empty the dirty tank, clean and fully air-dry the wash tray, filters, and mop pads."
        },
        {
          "symptom": "Weak dirt pickup",
          "cause": "Clogged filter, full dust bag, blocked intake, or worn brush.",
          "action": "Clear intake and hair tangles; tap/replace the filter (only wash if the manual permits)."
        },
        {
          "symptom": "Battery drains unusually fast",
          "cause": "Max suction on rugs, cold ambient room, jammed wheels, or aging cells.",
          "action": "Check that brushes/wheels spin freely. Never charge a swollen or hot battery — contact service."
        },
        {
          "symptom": "App fails to connect",
          "cause": "New router/password or connecting over 5 GHz instead of required 2.4 GHz.",
          "action": "Verify 2.4 GHz Wi-Fi setup, app permissions, and router/firmware updates."
        }
      ],
      "lifeEyebrow": "Life on the floor",
      "lifeHeading": "Living with a robot — beyond dry pascal specs",
      "lifeLead": "Most spec sheets read like lathe manuals. In real homes, a good robot becomes a quiet morning stagehand, a kid-approved mini rover, and the household cat’s favorite curiosity.",
      "lifeMoments": [
        {
          "eyebrow": "01 · Time economics",
          "title": "A vacation in slices: 100+ hours a year returned",
          "body": "Fifteen minutes of sweeping a day equals 90–120 hours a year — nearly three full workweeks spent enjoying coffee, reading, or walking outside instead of pushing an upright. Near the front door, it works like a silent pit stop, clearing grit from shoes, stroller wheels, and muddy paws before they spread.",
          "note": "Daily rhythm: schedule runs in the background during errands, kids’ bath time, or remote work in another room."
        },
        {
          "eyebrow": "02 · Kids & play",
          "title": "The living-room Mars rover and a neat trick for toy cleanup",
          "body": "Kids love watching the disc navigate chair legs like a chessboard and often give it a name. With a remote control or manual app drive mode, it doubles as a cleaning rover — pure joy while breakfast cereal vanishes under the table. \"Floor patrol starts in five minutes\" works wonders for picking up bricks.",
          "note": "Safety first: kids watch and steer, but never sit on the robot or put fingers near moving brushes."
        },
        {
          "eyebrow": "03 · Cats & calm dogs",
          "title": "Stowaway passengers, crow’s nests, and quiet diplomacy",
          "body": "Videos of brave cats hitching a ride through the living room exist for a reason, while cautious ones spend days watching from a bookshelf like a sailor in a crow’s nest. With nervous dogs, take baby steps: first pass on quiet mode with a treat near the dock and zero rush.",
          "note": "Real-world tip: mark water bowls and litter boxes as no-go zones, and discourage heavy pets from jumping on LiDAR turrets."
        },
        {
          "eyebrow": "04 · Unexpected messes",
          "title": "A quiet prompter after confetti, repotting, and pancakes",
          "body": "Catalogs show spotless rooms before testing. Real homes appreciate help with flour on kitchen tile, spilled potting soil, holiday tree needles, and birthday confetti. It stays backstage like a theater prompter so nothing crunches under your socks — including for seniors sparing their backs.",
          "note": "Gift idea: for new parents and grandparents, few housewarming gifts get appreciated more often."
        }
      ],
      "lifeQuote": "The best robot vacuum is not the one setting a pascal record in a brochure — it is the one you forget exists for two weeks, until you walk across the floor in socks and realize there is still not a single crumb."
    },
    "methodology": {
      "eyebrow": "How to read this lineup",
      "heading": "Clear trade-offs, no hidden scores",
      "lead": "We focus on the practical details that decide whether a robot earns a permanent spot in your routine or ends up parked in a corner.",
      "principles": [
        {
          "number": "01.",
          "title": "Real specifications instead of one mystery score",
          "description": "Every entry shows an approximate price tier, suction rating, tallest-point height (or an honest \"not listed\"), and dock capability."
        },
        {
          "number": "02.",
          "title": "One upside, one trade-off, one clear home fit",
          "description": "Alongside each highlight you see a practical downside and the exact household layout where that model makes the most sense."
        },
        {
          "number": "03.",
          "title": "Manufacturer claims clearly separated from local terms",
          "description": "Suction ratings and threshold limits are manufacturer claims. Always confirm local pricing, voltage, spare parts, and warranty coverage in your country."
        }
      ],
      "decisionEyebrow": "Honest fit check",
      "decisionHeading": "When a robot pays off — and when a classic vacuum wins",
      "prosHeading": "A robot makes the most sense when:",
      "pros": [
        "You mostly have hard floors (wood, tile, vinyl) and low-pile rugs.",
        "You want daily upkeep between deeper weekend cleanups.",
        "You share your home with shedding pets or dust-sensitive family members.",
        "You value reclaiming time across a large floorplan or running cleans while away."
      ],
      "consHeading": "A traditional vacuum is the smarter pick when:",
      "cons": [
        "Most rooms have thick high-pile carpets or fringed runner rugs.",
        "Loose cords, toys, and socks routinely stay on the floor with nowhere to clear them.",
        "You expect one tool for stairs, sofas, mattresses, thick grease, or large liquid spills.",
        "You have no space for a dock or need a single all-purpose vacuum on a tight budget."
      ],
      "checklistEyebrow": "Before ordering",
      "checklistHeading": "4 quick checks in 2 minutes",
      "checklist": [
        {
          "step": "01.",
          "title": "Measure clearance under sofas & beds",
          "description": "Check the lowest rail under your furniture and compare against the robot’s tallest point, leaving at least 0.5 cm (0.2 in) margin."
        },
        {
          "step": "02.",
          "title": "Count thresholds & protect stairs",
          "description": "Most robots clear ~2 cm (0.8 in) transitions. Taller lips need liftable chassis designs or ramps, and open stairs need physical gates."
        },
        {
          "step": "03.",
          "title": "Reserve dock space & airflow",
          "description": "Mop-washing bases take roughly 40×50 cm (16×20 in) plus clear front approach and overhead room to lift water tanks."
        },
        {
          "step": "04.",
          "title": "Verify voltage, parts & privacy",
          "description": "Check local plug/voltage support, filter/battery availability, warranty rules, and whether the app lets you disable cameras and wipe maps."
        }
      ]
    },
    "faq": {
      "eyebrow": "Frequently asked questions",
      "heading": "Questions before buying a robot vacuum",
      "items": [
        {
          "id": "faq-zastapi-odkurzacz",
          "question": "Can a robot vacuum completely replace a traditional vacuum?",
          "answer": "No — they work best as complementary tools handling different chores.",
          "subSections": [
            {
              "heading": "What a robot handles daily",
              "body": "Hard floors, low rugs, everyday dust, and entryway grit — cutting back how often you haul out a full-size vacuum."
            },
            {
              "heading": "Where a manual vacuum stays essential",
              "body": "Stairs, sofas, mattresses, car interiors, plush carpets, and sudden heavy spills."
            }
          ]
        },
        {
          "id": "faq-stacja-mopy",
          "question": "Is a mop-washing dock worth paying extra for?",
          "answer": "It pays off most if you mop more than once a week.",
          "subSections": [
            {
              "heading": "Auto-empty dock (dust only)",
              "body": "Smaller, more affordable, and plenty when dry vacuuming matters most and you rarely run wet pads."
            },
            {
              "heading": "Full wash-and-dry dock",
              "body": "Great for kitchens, entryways, and pets. Remember every dock still needs periodic tray and tank rinsing."
            }
          ]
        },
        {
          "id": "faq-moc-ssania",
          "question": "Does a higher Pa suction rating always mean cleaner floors?",
          "answer": "No — Pascals describe peak pressure at just one point in the air path.",
          "subSections": [
            {
              "heading": "What matters beyond Pa",
              "body": "Airflow volume, brush geometry, chute sealing, and how slowly the robot passes over debris."
            },
            {
              "heading": "What is usually plenty",
              "body": "On smooth hard floors, 8,000–10,000 Pa comfortably lifts everyday dust, crumbs, and grit."
            }
          ]
        },
        {
          "id": "faq-siersc-wlosy",
          "question": "How well do robots handle pet fur, long hair, and litter?",
          "answer": "Very well on hard floors and low rugs when matched with the right brush and dock setup.",
          "subSections": [
            {
              "heading": "Features worth prioritizing",
              "body": "Anti-tangle roller (rubber or combing teeth), sealed filtration, and an auto-empty dock."
            },
            {
              "heading": "Safety limits to keep in mind",
              "body": "No AI camera guarantees 100% pet-waste avoidance — keep no-go zones around litter boxes and bowls."
            }
          ]
        },
        {
          "id": "faq-kuchnia-chemia",
          "question": "Can I put vinegar, bleach, or dish soap into the water tank?",
          "answer": "No, unless your specific model’s manual explicitly allows it. Household chemicals can damage internal pumps, tubing, and seals and void warranties. Wipe heavy spills, grease, and broken glass manually first."
        },
        {
          "id": "faq-goraca-woda",
          "question": "Does hot-water mop washing disinfect my floor?",
          "answer": "No. Warm or hot water in the dock helps rinse oils and odors out of mop pads more thoroughly, but cleaning a pad at the base is not floor disinfection."
        },
        {
          "id": "faq-meble",
          "question": "Will a robot fit underneath my sofa and bed?",
          "answer": "Measure the lowest clearance at several points and compare against the robot’s tallest point (including LiDAR turrets), keeping at least 0.5 cm (0.2 in) spare. The \"Low sofas\" filter shows models at or under 8.5 cm (3.3 in)."
        },
        {
          "id": "faq-kable-progi",
          "question": "Does accurate LiDAR guarantee avoiding cords and socks?",
          "answer": "No. Navigation and obstacle avoidance are separate capabilities. LiDAR maps walls and furniture accurately even in the dark, yet flat charging cords, shoelaces, and socks can still trip up advanced vision models."
        },
        {
          "id": "faq-schody-ciemne",
          "question": "Can a robot fall down stairs or stop on black rugs?",
          "answer": "Cliff sensors greatly reduce fall risk, but dusty lenses, glossy surfaces, or very dark carpets can confuse optical readings. Keep docks away from stair edges and use physical barriers on open staircases."
        },
        {
          "id": "faq-matter-prywatnosc",
          "question": "Does Matter certification guarantee full privacy and security?",
          "answer": "No — Matter standardizes local smart-home control rather than auditing an entire cloud ecosystem.",
          "subSections": [
            {
              "heading": "What Matter actually gives you",
              "body": "Consistent start, pause, mode, and status controls inside your preferred smart-home app."
            },
            {
              "heading": "Smart privacy habits",
              "body": "Strong password with MFA, timely firmware updates, unused cameras switched off, and guest Wi-Fi or IoT VLAN isolation."
            }
          ]
        },
        {
          "id": "faq-sprzedaz-reset",
          "question": "What should I do before selling or giving away a robot?",
          "answer": "Unbind it from your app account, delete saved floorplans and cloud maps (where supported), perform a full factory reset, and unlink any smart-home or voice integrations."
        },
        {
          "id": "faq-bateria-ue",
          "question": "Will every robot in Europe have a user-swappable battery in 2027?",
          "answer": "Not automatically — the regulation covers defined product groups and includes specific exceptions.",
          "subSections": [
            {
              "heading": "When rules apply",
              "body": "EU portable battery rules take effect February 18, 2027 for covered appliance categories."
            },
            {
              "heading": "Why exceptions exist",
              "body": "Certain appliances exposed to water or requiring sealed housings follow distinct rules — check parts availability per model."
            }
          ]
        },
        {
          "id": "faq-bateria-uszkodzona",
          "question": "What should I do if a battery swells or overheats?",
          "answer": "Power off the robot immediately, unplug the dock, do not charge or open the battery pack, and contact authorized service. Damaged Li-Ion packs require safe handling and recycling."
        },
        {
          "id": "faq-global-zakup",
          "question": "What should I watch out for when buying from another country?",
          "answer": "Before ordering cross-border, verify four practical compatibility details.",
          "subSections": [
            {
              "heading": "Power and app servers",
              "body": "Confirm dock voltage (100–240 V vs single-voltage), plug adapters, regional app restrictions, and voice language."
            },
            {
              "heading": "Parts and local warranty",
              "body": "Check availability of spare bags, filters, and brushes plus who honors warranty claims in your country."
            }
          ]
        },
        {
          "id": "faq-koszty",
          "question": "What are typical annual maintenance costs?",
          "answer": "Exact totals vary by region, floor area, shedding pets, and genuine vs third-party consumables.",
          "subSections": [
            {
              "heading": "Typical replacement cadence",
              "body": "Dust bags every few weeks, filters every 2–4 months, and mop pads or brushes once or twice a year."
            },
            {
              "heading": "Keeping costs reasonable",
              "body": "Order verified multipacks matched to your exact SKU and rinse dock trays and wheel treads routinely."
            }
          ]
        },
        {
          "id": "faq-dzieci-pilot",
          "question": "Do kids enjoy robot vacuums and can you steer them with a remote?",
          "answer": "Yes — kids often name them and treat the \"floor patrol\" as motivation to clear toys. Some models include a physical remote, and most app-connected robots offer manual directional driving. Just make sure kids never sit on the chassis or touch spinning brushes."
        },
        {
          "id": "faq-kot-pies",
          "question": "Do cats really ride on robots, and how do I help a shy dog adjust?",
          "answer": "Light, confident cats occasionally hitch a ride, though discouraging it protects both the pet and the LiDAR turret. For nervous dogs, start with the robot switched off next to treats, then run quiet mode in an adjacent room with an open escape path."
        },
        {
          "id": "faq-oszczednosc-czasu",
          "question": "How much time does a robot actually save, and is it good for seniors?",
          "answer": "Replacing 15–20 minutes of daily sweeping adds up to roughly 90–120 hours per year. It can also be a thoughtful gift for older adults who prefer less bending and heavy lifting — especially models with simple one-button start or pre-set schedules."
        }
      ]
    },
    "footer": {
      "description": "A straightforward global lineup comparing robot vacuums and mop hybrids by real home conditions. Always verify local pricing, voltage, and warranty terms before buying.",
      "navAria": "Footer links",
      "sectionsHeading": "Sections",
      "deployHeading": "Deployment",
      "downloadZip": "Download ZIP (FTP)",
      "htaccessLabel": ".htaccess file",
      "copyright": "© 2026 CzystyDom. All rights reserved.",
      "disclaimer": "Specifications and approximate price tiers reflect manufacturer claims. Polish (PLN) and global English (USD) editions switch automatically by browser language or manually."
    },
    "htaccessModal": {
      "eyebrow": "Production server config",
      "title": "Hardened .htaccess configuration",
      "description": "Includes HTTPS enforcement, HSTS, strict CSP, hidden-file and URL-injection blocking, Brotli/Gzip compression, and cache rules for JSON and static assets.",
      "closeAria": "Close .htaccess preview",
      "copied": "Copied",
      "copy": "Copy contents",
      "download": "Download .htaccess",
      "downloadZip": "Download full ZIP (FTP)"
    }
  }
};

  const NEED_MATCHERS = {
    siersc: r => r.cechy.includes('siersc'),
    dywany: r => r.cechy.includes('dywany'),
    meble: r => r.wys !== null && r.wys <= 8.5,
    progi: r => r.cechy.includes('progi'),
    omija: r => r.cechy.includes('omija'),
    mopy: r => r.baza === 2
  };
  const NEED_ORDER = ['siersc', 'dywany', 'meble', 'progi', 'omija', 'mopy'];

  function parseLocaleToken(val) {
    if (!val || typeof val !== 'string') return null;
    const n = val.trim().toLowerCase();
    if (n === 'pl' || n.startsWith('pl-') || n.startsWith('pl_')) return 'pl';
    if (n === 'en' || n.startsWith('en-') || n.startsWith('en_')) return 'en';
    return null;
  }

  function detectLocale() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const fromQuery = parseLocaleToken(params.get('lang'));
      if (fromQuery) return fromQuery;
    } catch {}
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === 'pl' || stored === 'en') return stored;
    } catch {}
    const langs = [];
    if (Array.isArray(navigator.languages)) {
      navigator.languages.forEach(l => { if (typeof l === 'string' && l.trim()) langs.push(l); });
    }
    if (typeof navigator.language === 'string' && navigator.language.trim()) {
      langs.push(navigator.language);
    }
    if (langs.length > 0) {
      const primary = langs[0].trim().toLowerCase();
      return primary === 'pl' || primary.startsWith('pl-') || primary.startsWith('pl_') ? 'pl' : 'en';
    }
    return 'en';
  }

  let locale = detectLocale();
  const selectedNeeds = new Set();
  let compareKeys = [];
  let affiliateLinks = {};
  let budget = 0;
  let sortField = '';
  let sortDir = 1;
  let activeGuideId = null;

  const listEl = document.getElementById('odk-list');
  const presetsEl = document.getElementById('odk-presets');
  const needsEl = document.getElementById('odk-needs');
  const sortsEl = document.getElementById('odk-sorts');
  const budgetEl = document.getElementById('odk-budzet');
  const countEl = document.getElementById('odk-count');
  const resetTopEl = document.getElementById('odk-reset-top');
  const compareBarEl = document.getElementById('compare-bar');
  const compareCountEl = document.getElementById('compare-count');
  const compareNamesEl = document.getElementById('compare-names');
  const compareOpenEl = document.getElementById('compare-open');
  const compareClearEl = document.getElementById('compare-clear');
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function setText(id, text) {
    const node = document.getElementById(id);
    if (node) node.textContent = text;
  }

  function setMeta(selector, content) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute('content', content);
  }

  function sanitizeUrl(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      const parsed = new URL(raw.trim());
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
    } catch {
      return null;
    }
  }

  function formatHeight(wys) {
    if (wys === null) return locale === 'pl' ? 'brak danych' : 'not listed';
    if (locale === 'pl') return String(wys).replace('.', ',') + ' cm';
    return wys + ' cm (' + (wys / 2.54).toFixed(1) + ' in)';
  }

  function formatSuction(pa) {
    return pa.toLocaleString(locale === 'pl' ? 'pl-PL' : 'en-US') + ' Pa';
  }

  function formatCount(n) {
    if (locale === 'en') return n === 1 ? '1 model' : n + ' models';
    if (n === 0) return '0 modeli';
    if (n === 1) return '1 model';
    const d = n % 10;
    const t = n % 100;
    return d >= 2 && d <= 4 && !(t >= 12 && t <= 14) ? n + ' modele' : n + ' modeli';
  }

  function createFallbackMark(key, brand, size) {
    const cls = 'brand-mark brand-mark--' + key + (size === 'compare' ? ' brand-mark--compare' : '');
    const mark = el('span', cls, BRAND_ABBR[key] || brand.slice(0, 2).toUpperCase());
    mark.setAttribute('aria-hidden', 'true');
    return mark;
  }

  function createBrandMark(brand, robotKey, model, size) {
    const key = brand.toLowerCase();
    const thumbSrc = robotKey ? ROBOT_THUMBNAILS[robotKey] : undefined;
    const src = thumbSrc || (robotKey ? undefined : BRAND_LOGOS_PATH + key + '.webp');
    if (USE_EXTERNAL_BRAND_LOGOS && src) {
      const cls = 'brand-mark-img' + (size === 'compare' ? ' brand-mark--compare' : '');
      const img = el('img', cls);
      img.src = src;
      img.alt = model ? brand + ' ' + model : brand;
      img.width = size === 'compare' ? 44 : 56;
      img.height = size === 'compare' ? 44 : 56;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => { img.replaceWith(createFallbackMark(key, brand, size)); });
      return img;
    }
    return createFallbackMark(key, brand, size);
  }

  function getFilteredRobots() {
    const result = ROBOTS.filter(r =>
      (budget === 0 || r.cena <= budget) &&
      NEED_ORDER.every(k => !selectedNeeds.has(k) || NEED_MATCHERS[k](r))
    );
    if (sortField) {
      result.sort((a, b) => {
        const x = a[sortField];
        const y = b[sortField];
        if (x === null || y === null) return (x === null ? 1 : 0) - (y === null ? 1 : 0);
        return (x - y) * sortDir;
      });
    }
    return result;
  }

  function resetFilters() {
    selectedNeeds.clear();
    budget = 0;
    sortField = '';
    sortDir = 1;
    budgetEl.value = '0';
    renderControls();
    renderRanking();
  }

  function toggleCompare(key) {
    if (compareKeys.includes(key)) {
      compareKeys = compareKeys.filter(k => k !== key);
    } else if (compareKeys.length >= 3) {
      compareKeys = [...compareKeys.slice(1), key];
    } else {
      compareKeys = [...compareKeys, key];
    }
    updateCompareBar();
    renderRanking();
  }

  function updateCompareBar() {
    const t = LOCALES[locale].ranking;
    const chosen = compareKeys.map(k => ROBOTS.find(r => r.klucz === k)).filter(Boolean);
    compareBarEl.hidden = chosen.length === 0;
    compareCountEl.textContent = (locale === 'pl' ? 'Do porównania (' : 'Selected to compare (') + chosen.length + '/3):';
    compareNamesEl.innerHTML = '';
    const chips = el('div', 'compare-chips');
    chosen.forEach(r => {
      const chip = el('span', 'compare-chip');
      const thumb = ROBOT_THUMBNAILS[r.klucz];
      if (thumb) {
        const img = el('img', 'compare-chip-img');
        img.src = thumb;
        img.alt = '';
        img.width = 22;
        img.height = 22;
        chip.appendChild(img);
      }
      chip.appendChild(el('span', 'compare-chip-label', r.model));
      const rm = el('button', 'compare-chip-rm', '×');
      rm.type = 'button';
      rm.setAttribute('aria-label', (locale === 'pl' ? 'Usuń ' : 'Remove ') + r.model);
      rm.addEventListener('click', () => {
        compareKeys = compareKeys.filter(k => k !== r.klucz);
        updateCompareBar();
        renderRanking();
      });
      chip.appendChild(rm);
      chips.appendChild(chip);
    });
    compareNamesEl.appendChild(chips);
    compareOpenEl.disabled = chosen.length < 2;
    compareOpenEl.textContent = chosen.length < 2 ? t.compareNeedOneMore : t.compareOpen;
  }

  function buildSpec(value, label, muted) {
    const box = el('div');
    box.appendChild(el('p', muted ? 'spec-value spec-value--muted' : 'spec-value', value));
    box.appendChild(el('p', 'spec-label', label));
    return box;
  }

  function renderControls() {
    const t = LOCALES[locale].ranking;

    presetsEl.innerHTML = '';
    presetsEl.appendChild(el('span', 'presets-label', t.quickChoice));
    t.quickPresets.forEach(preset => {
      const active =
        budget === preset.budget &&
        selectedNeeds.size === preset.needs.length &&
        preset.needs.every(k => selectedNeeds.has(k));
      const btn = el('button', 'preset-btn preset-btn--teal' + (active ? ' is-active' : ''), preset.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(active));
      btn.addEventListener('click', () => {
        selectedNeeds.clear();
        preset.needs.forEach(k => selectedNeeds.add(k));
        budget = preset.budget;
        sortField = '';
        sortDir = 1;
        budgetEl.value = String(preset.budget);
        renderControls();
        renderRanking();
      });
      presetsEl.appendChild(btn);
    });

    needsEl.setAttribute('aria-label', t.yourHomeAria);
    needsEl.innerHTML = '';
    NEED_ORDER.forEach(key => {
      const copy = t.needs[key];
      const btn = el('button', 'need-btn', copy.nazwa);
      btn.type = 'button';
      btn.title = copy.opis;
      btn.setAttribute('data-need', key);
      btn.setAttribute('aria-pressed', String(selectedNeeds.has(key)));
      btn.addEventListener('click', () => {
        if (selectedNeeds.has(key)) selectedNeeds.delete(key);
        else selectedNeeds.add(key);
        btn.setAttribute('aria-pressed', String(selectedNeeds.has(key)));
        renderRanking();
      });
      needsEl.appendChild(btn);
    });

    budgetEl.innerHTML = '';
    t.budgetOptions.forEach(opt => {
      const option = el('option', '', opt.label);
      option.value = String(opt.value);
      budgetEl.appendChild(option);
    });
    budgetEl.value = String(budget);

    sortsEl.setAttribute('aria-label', t.sortAria);
    sortsEl.innerHTML = '';
    t.sortOptions.forEach(opt => {
      const active = opt.pole === sortField;
      const arrow = active && opt.pole ? (sortDir === 1 ? ' ↑' : ' ↓') : '';
      const btn = el('button', 'sort-btn', opt.nazwa + arrow);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(active));
      btn.addEventListener('click', () => {
        sortDir = opt.pole && sortField === opt.pole ? -sortDir : opt.start;
        sortField = opt.pole;
        renderControls();
        renderRanking();
      });
      sortsEl.appendChild(btn);
    });
  }

  function renderRanking() {
    const t = LOCALES[locale].ranking;
    const tipsBundle = window.__CZYSTYDOM_TIPS__ && window.__CZYSTYDOM_TIPS__.LOCALES[locale];
    const items = getFilteredRobots();
    const isTiles = listEl.classList.contains('is-tiles');
    countEl.textContent = t.resultsPrefix + ' ' + formatCount(items.length);
    resetTopEl.textContent = t.clearFilters;
    resetTopEl.hidden = !(budget > 0 || selectedNeeds.size > 0 || sortField !== '');
    listEl.innerHTML = '';

    if (!items.length) {
      const empty = el('li', 'empty-state');
      empty.appendChild(el('h3', '', t.emptyTitle));
      empty.appendChild(el('p', '', t.emptyHint));
      const btn = el('button', 'btn btn-plum', t.emptyReset);
      btn.type = 'button';
      btn.addEventListener('click', resetFilters);
      empty.appendChild(btn);
      listEl.appendChild(empty);
      return;
    }

    items.forEach((robot, idx) => {
      const copy = t.robotCopy[robot.klucz];
      const isLeader = idx === 0;
      const tipText = tipsBundle && tipsBundle.robotTips ? tipsBundle.robotTips[robot.klucz] : '';
      const tipLabel = tipsBundle ? tipsBundle.tipLabel : 'Tip: ';
      const tipBadge = tipsBundle ? tipsBundle.tipBadge : 'Tip';
      const safeUrl = sanitizeUrl(affiliateLinks[robot.klucz]);
      const compared = compareKeys.includes(robot.klucz);

      if (isTiles) {
        const li = el('li', isLeader ? 'product-tile product-tile--leader' : 'product-tile');
        li.id = 'item-' + robot.klucz;

        const media = el('div', 'tile-media');
        media.appendChild(el('span', isLeader ? 'tile-rank tile-rank--teal' : 'tile-rank', String(idx + 1)));
        if (isLeader) media.appendChild(el('span', 'tile-leader-badge', t.leaderBadge));
        const markWrap = el('div', 'tile-media-inner');
        const thumbSrc = ROBOT_THUMBNAILS[robot.klucz];
        if (thumbSrc) {
          const img = el('img', 'tile-photo');
          img.src = thumbSrc;
          img.alt = robot.marka + ' ' + robot.model;
          img.width = 280;
          img.height = 280;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.addEventListener('error', () => { img.replaceWith(createFallbackMark(robot.marka.toLowerCase(), robot.marka, 'tile')); });
          markWrap.appendChild(img);
        } else {
          markWrap.appendChild(createFallbackMark(robot.marka.toLowerCase(), robot.marka, 'row'));
        }
        media.appendChild(markWrap);
        li.appendChild(media);

        const body = el('div', 'tile-body');
        const brandLine = el('p', 'tile-brand', robot.marka);
        if (robot.status === 'limited' || robot.status === 'discontinued') {
          brandLine.appendChild(document.createTextNode(' · '));
          brandLine.appendChild(el('span', 'status-tag--' + robot.status, t.statusLabels[robot.status]));
        }
        body.appendChild(brandLine);
        body.appendChild(el('h3', 'tile-title', robot.model));
        body.appendChild(el('p', 'tile-price tile-price--teal', copy.widelki));

        const specs = el('dl', 'tile-specs');
        const s1 = el('div');
        s1.appendChild(el('dt', '', t.colSuction));
        s1.appendChild(el('dd', '', formatSuction(robot.pa)));
        const s2 = el('div');
        s2.appendChild(el('dt', '', t.colHeight));
        s2.appendChild(el('dd', robot.wys === null ? 'is-muted' : '', formatHeight(robot.wys)));
        const s3 = el('div', 'tile-spec-wide');
        s3.appendChild(el('dt', '', t.colDock));
        s3.appendChild(el('dd', '', t.dockLabels[robot.baza]));
        specs.appendChild(s1);
        specs.appendChild(s2);
        specs.appendChild(s3);
        body.appendChild(specs);

        if (tipText) {
          const tipPrev = el('p', 'tile-tip-preview');
          tipPrev.appendChild(el('span', 'tile-tip-preview-text', tipText));
          body.appendChild(tipPrev);
        }

        const details = el('details', 'robot-details tile-details');
        details.appendChild(el('summary', '', t.detailsSummary + ' ▾'));
        const stack = el('div', 'tile-details-stack');
        const p1 = el('p');
        p1.appendChild(el('span', 'detail-plus', t.plusLabel));
        p1.appendChild(document.createTextNode(copy.zalety));
        const p2 = el('p');
        p2.appendChild(el('span', 'detail-minus', t.minusLabel));
        p2.appendChild(document.createTextNode(copy.wada));
        const p3 = el('p');
        p3.appendChild(el('span', 'detail-for', t.forLabel));
        p3.appendChild(document.createTextNode(copy.dla));
        stack.appendChild(p1);
        stack.appendChild(p2);
        stack.appendChild(p3);
        if (tipText) {
          const tipBox = el('p', 'tip-box');
          tipBox.appendChild(el('strong', 'tip-box-label', tipLabel));
          tipBox.appendChild(document.createTextNode(tipText));
          stack.appendChild(tipBox);
        }
        if (robot.batteryMah || robot.mopType) {
          const meta = el('p', 'details-meta');
          if (robot.batteryMah) {
            const bSpan = el('span');
            bSpan.appendChild(el('strong', '', t.batteryLabel + ' '));
            bSpan.appendChild(document.createTextNode(robot.batteryMah + ' mAh'));
            meta.appendChild(bSpan);
          }
          if (robot.mopType) {
            const mSpan = el('span');
            mSpan.appendChild(el('strong', '', t.mopLabel + ' '));
            mSpan.appendChild(document.createTextNode(t.mopLabels[robot.mopType]));
            meta.appendChild(mSpan);
          }
          stack.appendChild(meta);
        }
        const alt = ROBOT_ALT_IMAGES[robot.klucz];
        if (alt) {
          const fig = el('figure', 'details-alt details-alt--tile');
          const aImg = el('img');
          aImg.src = alt.src;
          aImg.alt = robot.marka + ' ' + robot.model + ' — ' + t.altImageLabels[alt.kind];
          aImg.loading = 'lazy';
          aImg.decoding = 'async';
          fig.appendChild(aImg);
          fig.appendChild(el('figcaption', '', t.altImageLabels[alt.kind]));
          stack.appendChild(fig);
        }
        details.appendChild(stack);
        body.appendChild(details);

        const actions = el('div', 'tile-actions');
        if (safeUrl) {
          const a = el('a', isLeader ? 'shop-btn shop-btn--teal' : 'shop-btn', t.shopBtn);
          a.href = safeUrl;
          a.target = '_blank';
          a.rel = 'nofollow sponsored noopener noreferrer';
          actions.appendChild(a);
        }
        const cBtn = el('button', 'compare-toggle', compared ? t.compareAdded : t.compareAdd);
        cBtn.type = 'button';
        cBtn.setAttribute('aria-pressed', String(compared));
        cBtn.addEventListener('click', () => toggleCompare(robot.klucz));
        actions.appendChild(cBtn);
        body.appendChild(actions);

        li.appendChild(body);
        listEl.appendChild(li);
        return;
      }

      const li = el('li', isLeader ? 'robot-row robot-row--leader' : 'robot-row');
      li.id = 'item-' + robot.klucz;
      const main = el('div', 'robot-main');

      main.appendChild(el('div', 'robot-rank', String(idx + 1)));

      const idWrap = el('div', 'robot-identity');
      idWrap.appendChild(createBrandMark(robot.marka, robot.klucz, robot.model, 'row'));
      const textWrap = el('div');
      textWrap.appendChild(el('p', 'robot-model', robot.model));
      const brandLine = el('p', 'robot-brand', robot.marka);
      if (isLeader) {
        brandLine.appendChild(document.createTextNode(' · '));
        brandLine.appendChild(el('span', 'leader-tag', t.leaderBadge));
      }
      if (tipText) {
        brandLine.appendChild(document.createTextNode(' '));
        brandLine.appendChild(el('span', 'tip-pill-inline', tipBadge));
      }
      if (robot.status === 'limited' || robot.status === 'discontinued') {
        brandLine.appendChild(document.createTextNode(' · '));
        brandLine.appendChild(
          el('span', 'status-tag--' + robot.status, t.statusLabels[robot.status])
        );
      }
      textWrap.appendChild(brandLine);
      idWrap.appendChild(textWrap);
      main.appendChild(idWrap);

      const priceBox = el('div');
      priceBox.appendChild(el('p', 'spec-value spec-value--price', copy.widelki));
      priceBox.appendChild(el('p', 'spec-label', t.colPrice));
      main.appendChild(priceBox);
      main.appendChild(buildSpec(formatSuction(robot.pa), t.colSuction, false));
      main.appendChild(buildSpec(formatHeight(robot.wys), t.colHeight, robot.wys === null));
      main.appendChild(buildSpec(t.dockLabels[robot.baza], t.colDock, false));

      const actionWrap = el('div', 'robot-action');
      if (safeUrl) {
        const a = el('a', 'shop-btn', t.shopBtn);
        a.href = safeUrl;
        a.target = '_blank';
        a.rel = 'nofollow sponsored noopener noreferrer';
        actionWrap.appendChild(a);
      }
      main.appendChild(actionWrap);
      li.appendChild(main);

      const footer = el('div', 'robot-footer');
      const details = el('details', 'robot-details');
      details.appendChild(el('summary', '', t.detailsSummary + ' ▾'));
      const grid = el('div', 'details-grid');
      const p1 = el('p');
      p1.appendChild(el('span', 'detail-plus', t.plusLabel));
      p1.appendChild(document.createTextNode(copy.zalety));
      const p2 = el('p');
      p2.appendChild(el('span', 'detail-minus', t.minusLabel));
      p2.appendChild(document.createTextNode(copy.wada));
      const p3 = el('p');
      p3.appendChild(el('span', 'detail-for', t.forLabel));
      p3.appendChild(document.createTextNode(copy.dla));
      grid.appendChild(p1);
      grid.appendChild(p2);
      grid.appendChild(p3);
      details.appendChild(grid);
      if (tipText) {
        const tipBox = el('p', 'tip-box');
        tipBox.appendChild(el('strong', 'tip-box-label', tipLabel));
        tipBox.appendChild(document.createTextNode(tipText));
        details.appendChild(tipBox);
      }
      if (robot.batteryMah || robot.mopType) {
        const meta = el('p', 'details-meta');
        if (robot.batteryMah) {
          const bSpan = el('span');
          bSpan.appendChild(el('strong', '', t.batteryLabel + ' '));
          bSpan.appendChild(document.createTextNode(robot.batteryMah + ' mAh'));
          meta.appendChild(bSpan);
        }
        if (robot.mopType) {
          const mSpan = el('span');
          mSpan.appendChild(el('strong', '', t.mopLabel + ' '));
          mSpan.appendChild(document.createTextNode(t.mopLabels[robot.mopType]));
          meta.appendChild(mSpan);
        }
        details.appendChild(meta);
      }
      const alt = ROBOT_ALT_IMAGES[robot.klucz];
      if (alt) {
        const fig = el('figure', 'details-alt');
        const img = el('img');
        img.src = alt.src;
        img.alt = robot.marka + ' ' + robot.model + ' — ' + t.altImageLabels[alt.kind];
        img.loading = 'lazy';
        img.decoding = 'async';
        fig.appendChild(img);
        fig.appendChild(el('figcaption', '', t.altImageLabels[alt.kind]));
        details.appendChild(fig);
      }
      footer.appendChild(details);

      const cBtn = el('button', 'compare-toggle', compared ? t.compareAdded : t.compareAdd);
      cBtn.type = 'button';
      cBtn.setAttribute('aria-pressed', String(compared));
      cBtn.addEventListener('click', () => toggleCompare(robot.klucz));
      footer.appendChild(cBtn);

      li.appendChild(footer);
      listEl.appendChild(li);
    });
  }

  function renderCompareTable() {
    const chosen = compareKeys.map(k => ROBOTS.find(r => r.klucz === k)).filter(Boolean);
    if (chosen.length < 2) return false;
    const c = LOCALES[locale].compare;
    const rt = LOCALES[locale].ranking;
    const body = document.getElementById('compare-modal-body');
    body.innerHTML = '';

    const table = el('table', 'compare-table');
    const thead = el('thead');
    const headRow = el('tr');
    headRow.appendChild(el('th', '', c.paramHeader));
    chosen.forEach(r => {
      const th = el('th');
      const wrap = el('div', 'compare-head-cell');
      wrap.appendChild(createBrandMark(r.marka, r.klucz, r.model, 'compare'));
      const info = el('div');
      info.appendChild(el('p', 'compare-head-model', r.model));
      info.appendChild(el('p', 'compare-head-brand', r.marka));
      wrap.appendChild(info);
      th.appendChild(wrap);
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = el('tbody');
    const rows = [
      [c.rowPrice, r => rt.robotCopy[r.klucz].widelki],
      [c.rowSuction, r => formatSuction(r.pa)],
      [c.rowHeight, r => formatHeight(r.wys)],
      [c.rowBattery, r => (r.batteryMah ? r.batteryMah + ' mAh' : c.notDeclared)],
      [c.rowMop, r => (r.mopType ? rt.mopLabels[r.mopType] : c.notDeclared)],
      [c.rowDock, r => rt.dockLabels[r.baza]],
      [rt.needs.siersc.nazwa, r => (r.cechy.includes('siersc') ? c.yes : c.notDeclared), true],
      [rt.needs.dywany.nazwa, r => (r.cechy.includes('dywany') ? c.yes : c.notDeclared), true],
      [rt.needs.omija.nazwa, r => (r.cechy.includes('omija') ? c.yes : c.notDeclared), true],
      [rt.needs.progi.nazwa, r => (r.cechy.includes('progi') ? c.yes : c.notDeclared), true],
      [c.rowPlus, r => rt.robotCopy[r.klucz].zalety],
      [c.rowMinus, r => rt.robotCopy[r.klucz].wada],
      [c.rowFor, r => rt.robotCopy[r.klucz].dla]
    ];

    rows.forEach(([label, fn, isFlag]) => {
      const tr = el('tr');
      tr.appendChild(el('td', '', label));
      chosen.forEach(r => {
        const val = fn(r);
        const cls = isFlag ? (val === c.yes ? 'compare-yes' : 'compare-no') : '';
        tr.appendChild(el('td', cls, val));
      });
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    body.appendChild(table);
    return true;
  }

  function renderGuideModal(article) {
    document.getElementById('guide-modal-meta').textContent =
      article.number + ' · ' + article.category + ' · ' + article.readTime;
    document.getElementById('guide-modal-title').textContent = article.title;
    const body = document.getElementById('guide-modal-body');
    body.innerHTML = '';
    article.sections.forEach((sec, idx) => {
      const wrap = el('div');
      wrap.appendChild(el('h4', '', sec.heading));
      wrap.appendChild(el('p', '', sec.body));
      if (article.id === 'moc-ssania-dywany' && idx === 0) {
        const caption = LOCALES[locale].guide.airflowCaption;
        const fig = el('figure', 'guide-airflow');
        const img = el('img');
        img.src = GUIDE_AIRFLOW_IMAGE;
        img.alt = caption;
        img.loading = 'lazy';
        img.decoding = 'async';
        fig.appendChild(img);
        fig.appendChild(el('figcaption', '', caption));
        wrap.appendChild(fig);
      }
      body.appendChild(wrap);
    });
  }

  function openGuideModal(article) {
    activeGuideId = article.id;
    renderGuideModal(article);
    document.getElementById('guide-modal').hidden = false;
  }

  function buildDecisionCard(title, items, tone, marker) {
    const card = el('div', 'decision-card decision-card--' + tone);
    card.appendChild(el('h4', '', title));
    const list = el('ul', 'decision-list');
    items.forEach(point => {
      const li = el('li');
      const icon = el('span', 'decision-marker decision-marker--' + tone, marker);
      icon.setAttribute('aria-hidden', 'true');
      li.appendChild(icon);
      li.appendChild(el('span', '', point));
      list.appendChild(li);
    });
    card.appendChild(list);
    return card;
  }

  function renderAll() {
    const data = LOCALES[locale];
    document.documentElement.lang = locale;
    document.title = data.meta.title;
    setMeta('meta[name="description"]', data.meta.description);
    setMeta('meta[property="og:title"]', data.meta.ogTitle);
    setMeta('meta[property="og:description"]', data.meta.ogDescription);

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === locale));
    });
    document.getElementById('lang-switch').setAttribute('aria-label', data.nav.langAria);
    document.getElementById('nav-desktop').setAttribute('aria-label', data.nav.mainAria);
    mobileNav.setAttribute('aria-label', data.nav.mobileAria);
    document.getElementById('footer-nav').setAttribute('aria-label', data.footer.navAria);
    menuBtn.setAttribute('aria-label', mobileNav.hidden ? data.nav.openMenuAria : data.nav.closeMenuAria);

    document.querySelectorAll('[data-nav]').forEach(link => {
      const i = Number(link.getAttribute('data-nav'));
      if (data.nav.links[i]) link.textContent = data.nav.links[i].label;
    });
    setText('header-cta', data.nav.cta);
    setText('mobile-cta', data.nav.cta);

    setText('hero-eyebrow', data.hero.eyebrow);
    setText('hero-title', data.hero.title);
    setText('hero-lead', data.hero.lead);
    const primaryCta = document.getElementById('hero-primary-cta');
    primaryCta.innerHTML = '';
    primaryCta.appendChild(document.createTextNode(data.hero.primaryCta + ' ↓'));
    setText('hero-secondary-cta', data.hero.secondaryCta);
    document.getElementById('hero-svg').setAttribute('aria-label', data.hero.svgAria);
    setText('hero-svg-height', data.hero.svgHeightLabel);

    const metricsEl = document.getElementById('hero-metrics');
    metricsEl.innerHTML = '';
    data.hero.metrics.forEach(m => {
      const box = el('div');
      box.appendChild(el('p', 'metric-value', m.value));
      box.appendChild(el('p', 'metric-label', m.label));
      metricsEl.appendChild(box);
    });

    setText('ranking-eyebrow', data.ranking.eyebrow);
    setText('ranking-heading', data.ranking.heading);
    setText('your-home-label', data.ranking.yourHome);
    setText('budget-label', data.ranking.budgetLabel);
    setText('sort-label', data.ranking.sortLabel);
    setText('compare-clear', data.ranking.compareClear);
    setText('source-note', data.ranking.sourceAttribution);

    renderControls();
    updateCompareBar();
    renderRanking();

    setText('guide-eyebrow', data.guide.eyebrow);
    setText('poradnik-heading', data.guide.heading);
    setText('guide-lead', data.guide.lead);

    const guideGrid = document.getElementById('guide-grid');
    guideGrid.innerHTML = '';
    data.guide.articles.forEach(article => {
      const card = el('button', 'guide-card guide-card--' + article.accent + (article.span === 'wide' ? ' guide-card--wide' : ''));
      card.type = 'button';
      const top = el('div');
      top.appendChild(el('p', 'article-meta', article.number + ' · ' + article.category + ' · ' + article.readTime));
      top.appendChild(el('h3', '', article.title));
      top.appendChild(el('p', 'guide-summary', article.summary));
      card.appendChild(top);
      card.appendChild(el('span', 'guide-cta', data.guide.readArticle + ' →'));
      card.addEventListener('click', () => openGuideModal(article));
      guideGrid.appendChild(card);
    });

    setText('floor-eyebrow', data.guide.floorEyebrow);
    setText('floor-heading', data.guide.floorHeading);
    const floorGrid = document.getElementById('floor-grid');
    floorGrid.innerHTML = '';
    data.guide.floorGuide.forEach(item => {
      const card = el('div', 'floor-card');
      card.appendChild(el('h4', '', item.surface));
      card.appendChild(el('p', '', item.advice));
      floorGrid.appendChild(card);
    });

    setText('trouble-eyebrow', data.guide.troubleEyebrow);
    setText('trouble-heading', data.guide.troubleHeading);
    setText('trouble-lead', data.guide.troubleLead);
    const tHead = document.getElementById('trouble-thead');
    const tBody = document.getElementById('trouble-tbody');
    tHead.innerHTML = '';
    const hr = el('tr');
    data.guide.troubleHeaders.forEach(h => hr.appendChild(el('th', '', h)));
    tHead.appendChild(hr);
    tBody.innerHTML = '';
    data.guide.troubleshooting.forEach(row => {
      const tr = el('tr');
      tr.appendChild(el('td', '', row.symptom));
      tr.appendChild(el('td', '', row.cause));
      tr.appendChild(el('td', '', row.action));
      tBody.appendChild(tr);
    });

    setText('life-eyebrow', data.guide.lifeEyebrow);
    setText('life-heading', data.guide.lifeHeading);
    setText('life-lead', data.guide.lifeLead);
    const lifeGrid = document.getElementById('life-grid');
    lifeGrid.innerHTML = '';
    data.guide.lifeMoments.forEach((moment, idx) => {
      const card = el('article', 'life-card ' + (idx % 2 === 0 ? 'life-card--teal' : 'life-card--plum'));
      const top = el('div');
      top.appendChild(el('p', 'life-eyebrow', moment.eyebrow));
      top.appendChild(el('h4', '', moment.title));
      top.appendChild(el('p', 'life-body', moment.body));
      card.appendChild(top);
      card.appendChild(el('p', 'life-note', moment.note));
      lifeGrid.appendChild(card);
    });
    setText('life-quote', locale === 'pl' ? '„' + data.guide.lifeQuote + '”' : '“' + data.guide.lifeQuote + '”');

    setText('method-eyebrow', data.methodology.eyebrow);
    setText('metodologia-heading', data.methodology.heading);
    setText('method-lead', data.methodology.lead);
    const methodList = document.getElementById('method-list');
    methodList.innerHTML = '';
    data.methodology.principles.forEach(p => {
      const row = el('div', 'method-item');
      row.appendChild(el('span', 'method-num', p.number));
      const box = el('div');
      box.appendChild(el('h3', '', p.title));
      box.appendChild(el('p', '', p.description));
      row.appendChild(box);
      methodList.appendChild(row);
    });

    setText('decision-eyebrow', data.methodology.decisionEyebrow);
    setText('decision-heading', data.methodology.decisionHeading);
    const decisionGrid = document.getElementById('decision-grid');
    decisionGrid.innerHTML = '';
    decisionGrid.appendChild(buildDecisionCard(data.methodology.prosHeading, data.methodology.pros, 'teal', '✓'));
    decisionGrid.appendChild(buildDecisionCard(data.methodology.consHeading, data.methodology.cons, 'plum', '–'));

    setText('checklist-eyebrow', data.methodology.checklistEyebrow);
    setText('checklist-heading', data.methodology.checklistHeading);
    const checklistGrid = document.getElementById('checklist-grid');
    checklistGrid.innerHTML = '';
    data.methodology.checklist.forEach(item => {
      const card = el('div', 'checklist-item');
      card.appendChild(el('span', 'method-num', item.step));
      card.appendChild(el('h4', '', item.title));
      card.appendChild(el('p', '', item.description));
      checklistGrid.appendChild(card);
    });

    setText('faq-eyebrow', data.faq.eyebrow);
    setText('pytania-heading', data.faq.heading);
    const faqList = document.getElementById('faq-list');
    const openFaqIds = new Set();
    faqList.querySelectorAll('.faq-item[id]').forEach(node => {
      const btn = node.querySelector('.faq-trigger');
      if (btn && btn.getAttribute('aria-expanded') === 'true') openFaqIds.add(node.id);
    });
    const currentFaqHash = window.location.hash.replace(/^#/, '');
    if (currentFaqHash.startsWith('faq-')) openFaqIds.add(currentFaqHash);

    function buildFaqItem(item, loc) {
      const isOpen = openFaqIds.has(item.id);
      const wrap = el('div', 'faq-item');
      wrap.id = item.id;
      const heading = el('h3', 'faq-heading');
      const trigger = el('button', 'faq-trigger');
      trigger.type = 'button';
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      const panelId = item.id + '-panel';
      trigger.setAttribute('aria-controls', panelId);
      trigger.appendChild(el('span', 'faq-question-text', item.question));
      const chev = el('span', 'faq-chevron', '▾');
      chev.setAttribute('aria-hidden', 'true');
      trigger.appendChild(chev);

      const panel = el('div', 'faq-panel');
      panel.id = panelId;
      panel.hidden = !isOpen;
      panel.appendChild(el('p', '', item.answer));
      if (Array.isArray(item.subSections) && item.subSections.length > 0) {
        const subGrid = el(
          'div',
          item.subSections.length === 3 ? 'faq-subsections faq-subsections--3' : 'faq-subsections'
        );
        item.subSections.forEach(sub => {
          const card = el('div', 'faq-subblock');
          card.appendChild(el('h4', '', sub.heading));
          card.appendChild(el('p', '', sub.body));
          subGrid.appendChild(card);
        });
        panel.appendChild(subGrid);
      }

      trigger.addEventListener('click', () => {
        const nextOpen = trigger.getAttribute('aria-expanded') !== 'true';
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        panel.hidden = !nextOpen;
      });

      const anchor = el('a', 'faq-anchor', '#');
      anchor.href = '#' + item.id;
      anchor.setAttribute(
        'aria-label',
        (loc === 'pl' ? 'Bezpośredni link do pytania: ' : 'Direct link to this question: ') + item.question
      );
      anchor.addEventListener('click', () => {
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      });

      heading.appendChild(trigger);
      heading.appendChild(anchor);
      wrap.appendChild(heading);
      wrap.appendChild(panel);
      return wrap;
    }

    window.__czystydomBuildFaqItem = buildFaqItem;
    window.__czystydomOpenFaqFromHash = function (shouldScroll) {
      const targetId = window.location.hash.replace(/^#/, '').trim();
      if (!targetId.startsWith('faq-')) return;
      const itemEl = document.getElementById(targetId);
      if (!itemEl || !itemEl.classList.contains('faq-item')) return;
      const btn = itemEl.querySelector('.faq-trigger');
      const panel = itemEl.querySelector('.faq-panel');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      if (panel) panel.hidden = false;
      if (shouldScroll) {
        window.requestAnimationFrame(() => {
          itemEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };

    faqList.innerHTML = '';
    data.faq.items.forEach(item => {
      faqList.appendChild(buildFaqItem(item, locale));
    });
    window.__czystydomOpenFaqFromHash(false);

    setText('footer-desc', data.footer.description);
    setText('footer-sections-heading', data.footer.sectionsHeading);
    setText('footer-copyright', data.footer.copyright);
    setText('footer-disclaimer', data.footer.disclaimer);
    setText('footer-legal-heading', locale === 'pl' ? 'Informacje' : 'Information');
    const legalLabels = locale === 'pl'
      ? {
          'regulamin': 'Regulamin',
          'polityka-prywatnosci': 'Polityka prywatności',
          'polityka-cookies': 'Polityka cookies',
          'kontakt': 'Kontakt',
        }
      : {
          'regulamin': 'Terms of Use',
          'polityka-prywatnosci': 'Privacy Policy',
          'polityka-cookies': 'Cookie Policy',
          'kontakt': 'Contact',
        };
    document.querySelectorAll('[data-legal-link]').forEach(el => {
      const key = el.getAttribute('data-legal-link');
      if (legalLabels[key]) el.textContent = legalLabels[key];
    });
    const legalNavEl = document.getElementById('footer-legal-nav');
    if (legalNavEl) legalNavEl.setAttribute('aria-label', locale === 'pl' ? 'Informacje' : 'Information');

    setText('compare-modal-eyebrow', data.compare.eyebrow);
    setText('compare-modal-title', data.compare.title);
    document.getElementById('compare-close-btn').setAttribute('aria-label', data.compare.closeAria);
    document.getElementById('guide-close-btn').setAttribute('aria-label', data.guide.closeArticleAria);
    setText('guide-back-btn', data.guide.backToPage);

    if (!document.getElementById('compare-modal').hidden) {
      renderCompareTable();
    }
    if (!document.getElementById('guide-modal').hidden && activeGuideId) {
      const art = data.guide.articles.find(a => a.id === activeGuideId);
      if (art) renderGuideModal(art);
    }
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next !== 'pl' && next !== 'en') return;
      locale = next;
      try { window.localStorage.setItem(LOCALE_STORAGE_KEY, next); } catch {}
      renderAll();
    });
  });

  budgetEl.addEventListener('change', e => {
    budget = Number(e.target.value);
    renderRanking();
  });

  resetTopEl.addEventListener('click', resetFilters);

  compareOpenEl.addEventListener('click', () => {
    if (renderCompareTable()) {
      document.getElementById('compare-modal').hidden = false;
    }
  });

  compareClearEl.addEventListener('click', () => {
    compareKeys = [];
    updateCompareBar();
    renderRanking();
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.getAttribute('data-close-modal')).hidden = true;
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('compare-modal').hidden = true;
      document.getElementById('guide-modal').hidden = true;
    }
  });

  menuBtn.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? LOCALES[locale].nav.closeMenuAria : LOCALES[locale].nav.openMenuAria);
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('czystydom:rerender-robots', renderRanking);
  window.addEventListener('hashchange', () => {
    if (typeof window.__czystydomOpenFaqFromHash === 'function') {
      window.__czystydomOpenFaqFromHash(true);
    }
  });
  renderAll();

  fetch(AFFILIATE_LINKS_URL)
    .then(res => (res.ok ? res.json() : {}))
    .then(data => {
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        affiliateLinks = data;
        renderRanking();
      }
    })
    .catch(() => {});
})();
