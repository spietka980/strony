import { dishImage } from "./dish-images";

export const restaurant = {
  name: "Trattoria Bella Notte",
  nameShort: "Bella Notte",
  sloganPl: "Prawdziwa Italia w sercu Mińska Mazowieckiego",
  sloganIt: "Dove la tradizione incontra la tavola",
  email: "kontakt@bellanotte-minsk.pl",
  phone: "+48 25 123 45 67",
  phoneHref: "tel:+48251234567",
  address: {
    street: "ul. Warszawska 42",
    city: "Mińsk Mazowiecki",
    postalCode: "05-300",
    full: "ul. Warszawska 42, 05-300 Mińsk Mazowiecki",
  },
  coordinates: { lat: 52.1794, lng: 21.5725 },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2448.5!2d21.5725!3d52.1794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDEwJzQ1LjgiTiAyMcKwMzQnMjEuMCJF!5e0!3m2!1spl!2spl!4v1",
  founded: 2018,
  legal: {
    companyName: "Bella Notte Sp. z o.o.",
    nip: "1234567890",
    regon: "123456789",
    disclaimer:
      "Dane firmowe przykładowe — uzupełnij przed uruchomieniem płatności na żywo.",
  },
} as const;

export const hours = [
  { days: "Poniedziałek – Czwartek", time: "12:00 – 22:00" },
  { days: "Piątek – Sobota", time: "12:00 – 23:00" },
  { days: "Niedziela", time: "12:00 – 21:00" },
] as const;

export const aboutParagraphs = [
  "Od 2018 roku Trattoria Bella Notte gości mieszkańców Mińska Mazowieckiego i okolic. Założyli nas Marco i Anna Rossi — Włoch z Neapolu i Polka, która zakochała się w kuchni południa Włoch podczas studiów w Bolonii.",
  "W naszej kuchni królują piec na drewno, makaron robiony codziennie rano i oliwa extra vergine sprowadzana prosto z Campanii. Serwujemy dania, które smakują jak w trattorii nad Zatoką Neapolitańską — bez kompromisów i bez pośpiechu.",
  "Zapraszamy na kolację przy świecach, rodzinny obiad w niedzielę albo szybki lunch w porze przerwy. A jeśli wolicie zostać w domu — zamówcie online, a my dostarczymy Wam kawałek Italii pod drzwi.",
] as const;

export const images = {
  hero:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80",
  og: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80",
  gallery: [
    {
      src: dishImage("Margherita DOP"),
      alt: "Pizza Margherita z pieca na drewno",
    },
    {
      src: dishImage("Tagliatelle al ragù"),
      alt: "Świeży makaron tagliatelle",
    },
    {
      src: dishImage("Caprese di bufala"),
      alt: "Caprese di bufala",
    },
    {
      src: dishImage("Spaghetti alla Carbonara"),
      alt: "Spaghetti carbonara",
    },
    {
      src: dishImage("Bruschetta al pomodoro"),
      alt: "Bruschetta al pomodoro",
    },
    {
      src: dishImage("Prosecco DOC (kieliszek)"),
      alt: "Kieliszek włoskiego wina",
    },
  ],
} as const;

export type MenuSeedItem = {
  slug: string;
  name: string;
  description: string;
  pricePln: number;
  imageUrl: string;
  tags?: string[];
  spicy?: boolean;
  vegetarian?: boolean;
};

export type MenuSeedCategory = {
  slug: string;
  name: string;
  nameIt: string;
  items: MenuSeedItem[];
};

export const menuSeed: MenuSeedCategory[] = [
  {
    slug: "antipasti",
    name: "Antipasti",
    nameIt: "Antipasti",
    items: [
      {
        slug: "bruschetta-pomodoro",
        name: "Bruschetta al pomodoro",
        description:
          "Chrupiące grzanki z pomidorami San Marzano, bazylią i oliwą z oliwek.",
        pricePln: 22,
        imageUrl: dishImage("Bruschetta al pomodoro"),
        vegetarian: true,
      },
      {
        slug: "caprese-bufala",
        name: "Caprese di bufala",
        description:
          "Mozzarella di bufala, pomidory, rukola i redukcja balsamiczna.",
        pricePln: 34,
        imageUrl: dishImage("Caprese di bufala"),
        vegetarian: true,
      },
      {
        slug: "arancini-siciliani",
        name: "Arancini siciliani",
        description:
          "Kuleczki ryżowe smażone w złocistej panierce, nadzienie ragù i groszek.",
        pricePln: 28,
        imageUrl: dishImage("Arancini siciliani"),
      },
    ],
  },
  {
    slug: "pizza",
    name: "Pizza",
    nameIt: "La nostra pizza",
    items: [
      {
        slug: "margherita-dop",
        name: "Margherita DOP",
        description:
          "Sos pomidorowy, mozzarella fior di latte, bazylia, oliwa extra vergine.",
        pricePln: 38,
        imageUrl: dishImage("Margherita DOP"),
        vegetarian: true,
      },
      {
        slug: "diavola",
        name: "Diavola",
        description:
          "Pikantna salami, mozzarella, papryczki peperoncino i oregano.",
        pricePln: 42,
        imageUrl: dishImage("Diavola"),
        spicy: true,
      },
      {
        slug: "quattro-formaggi",
        name: "Quattro Formaggi",
        description: "Mozzarella, gorgonzola, parmigiano i ricotta na cienkim cieście.",
        pricePln: 44,
        imageUrl: dishImage("Quattro Formaggi"),
        vegetarian: true,
      },
      {
        slug: "prosciutto-rucola",
        name: "Prosciutto e Rucola",
        description:
          "Szynka parmeńska, rukola, parmezan w płatkach i oliwa truflowa.",
        pricePln: 46,
        imageUrl: dishImage("Prosciutto e Rucola"),
      },
    ],
  },
  {
    slug: "pasta",
    name: "Pasta",
    nameIt: "Pasta fresca",
    items: [
      {
        slug: "carbonara",
        name: "Spaghetti alla Carbonara",
        description:
          "Guanciale, żółtka jaj, pecorino romano — przepis z Lazio, bez śmietany.",
        pricePln: 42,
        imageUrl: dishImage("Spaghetti alla Carbonara"),
      },
      {
        slug: "tagliatelle-ragu",
        name: "Tagliatelle al ragù",
        description:
          "Domowy makaron z mięsnym sosem duszonym przez wiele godzin.",
        pricePln: 44,
        imageUrl: dishImage("Tagliatelle al ragù"),
      },
      {
        slug: "penne-arrabbiata",
        name: "Penne all'Arrabbiata",
        description: "Sos pomidorowy z czosnkiem i peperoncino — dla koneserów ostrości.",
        pricePln: 38,
        imageUrl: dishImage("Penne all'Arrabbiata"),
        spicy: true,
        vegetarian: true,
      },
      {
        slug: "ravioli-ricotta",
        name: "Ravioli ricotta e szpinak",
        description:
          "Pierogi z ricottą i szpinakiem w maśle szałwiowym z parmezanem.",
        pricePln: 48,
        imageUrl: dishImage("Ravioli ricotta e szpinak"),
        vegetarian: true,
      },
    ],
  },
  {
    slug: "secondi",
    name: "Secondi",
    nameIt: "Secondi piatti",
    items: [
      {
        slug: "pollo-cacciatora",
        name: "Pollo alla cacciatora",
        description:
          "Kurczak duszony z pomidorami, oliwkami i ziołami prowansalskimi.",
        pricePln: 52,
        imageUrl: dishImage("Pollo alla cacciatora"),
      },
      {
        slug: "saltimbocca",
        name: "Saltimbocca alla romana",
        description:
          "Cienkie plastry cielęciny z szynką, szałwią i białym winem.",
        pricePln: 58,
        imageUrl: dishImage("Saltimbocca alla romana"),
      },
    ],
  },
  {
    slug: "dolci",
    name: "Dolci",
    nameIt: "Dolci",
    items: [
      {
        slug: "tiramisu",
        name: "Tiramisù",
        description:
          "Klasyczny deser z mascarpone, espresso i kakao — receptura babci Anny.",
        pricePln: 24,
        imageUrl: dishImage("Tiramisù"),
        vegetarian: true,
      },
      {
        slug: "panna-cotta",
        name: "Panna cotta",
        description: "Kremowy deser z wanilią i sosem z owoców leśnych.",
        pricePln: 22,
        imageUrl: dishImage("Panna cotta"),
        vegetarian: true,
      },
    ],
  },
  {
    slug: "bevande",
    name: "Bevande",
    nameIt: "Bevande",
    items: [
      {
        slug: "limonata",
        name: "Limonata della casa",
        description: "Domowa lemoniada z cytryną i miętą.",
        pricePln: 14,
        imageUrl: dishImage("Limonata della casa"),
        vegetarian: true,
      },
      {
        slug: "prosecco",
        name: "Prosecco DOC (kieliszek)",
        description:
          "Musujące wino z Veneto — idealne do antipasti. Tylko w lokalu lub przy odbiorze.",
        pricePln: 28,
        imageUrl: dishImage("Prosecco DOC (kieliszek)"),
      },
    ],
  },
];

export const regulaminSections = [
  {
    title: "1. Postanowienia ogólne",
    body: `Niniejszy regulamin określa zasady składania zamówień przez stronę internetową ${restaurant.name} prowadzoną przez ${restaurant.legal.companyName} z siedzibą w ${restaurant.address.full}.`,
  },
  {
    title: "2. Składanie zamówień",
    body: "Zamówienia można składać online przez cały czas działania restauracji. Realizacja następuje po zaksięgowaniu płatności. Minimalna wartość zamówienia z dostawą wynosi 45 PLN.",
  },
  {
    title: "3. Płatności",
    body: "Płatności obsługiwane są przez Przelewy24. Ceny podane na stronie są cenami brutto w PLN.",
  },
  {
    title: "4. Dostawa i odbiór",
    body: "Dostawa realizowana jest na terenie wskazanych kodów pocztowych. Szacowany czas dostawy: 45–75 minut. Odbiór osobisty możliwy po potwierdzeniu SMS/e-mail.",
  },
  {
    title: "5. Reklamacje",
    body: `Reklamacje prosimy zgłaszać na adres ${restaurant.email} lub telefonicznie ${restaurant.phone} w ciągu 24 godzin od otrzymania zamówienia.`,
  },
  {
    title: "6. Alkohol",
    body: "Napoje alkoholowe (Prosecco) dostępne wyłącznie przy odbiorze osobistym dla osób pełnoletnich — nie wysyłamy alkoholu z dostawą kurierską.",
  },
] as const;

export const privacySections = [
  {
    title: "Administrator danych",
    body: `Administratorem danych osobowych jest ${restaurant.legal.companyName}, ${restaurant.address.full}, NIP: ${restaurant.legal.nip}.`,
  },
  {
    title: "Cel przetwarzania",
    body: "Przetwarzamy dane w celu realizacji zamówień, kontaktu z klientem oraz — za zgodą — marketingu.",
  },
  {
    title: "Podstawa prawna",
    body: "Art. 6 ust. 1 lit. b RODO (wykonanie umowy) oraz lit. f (prawnie uzasadniony interes).",
  },
  {
    title: "Prawa użytkownika",
    body: "Masz prawo dostępu, sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych i wniesienia skargi do UODO.",
  },
  {
    title: "Cookies",
    body: "Strona używa cookies niezbędnych do działania koszyka oraz analityki (opcjonalnie). Możesz zarządzać cookies w ustawieniach przeglądarki.",
  },
] as const;
