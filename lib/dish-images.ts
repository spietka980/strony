/** Dokładne nazwy plików w public/images/ (jpg lub webp) */
export const DISH_IMAGE_FILES: Record<string, string> = {
  "Bruschetta al pomodoro": "Bruschetta al pomodoro.webp",
  "Caprese di bufala": "Caprese di bufala.jpg",
  "Arancini siciliani": "Arancini siciliani.webp",
  "Margherita DOP": "Margherita DOP.webp",
  Diavola: "Diavola.webp",
  "Quattro Formaggi": "Quattro Formaggi.webp",
  "Prosciutto e Rucola": "Prosciutto e Rucola.webp",
  "Spaghetti alla Carbonara": "Spaghetti alla Carbonara.jpg",
  "Tagliatelle al ragù": "Tagliatelle al ragù.webp",
  "Penne all'Arrabbiata": "Penne all'Arrabbiata.jpg",
  "Ravioli ricotta e szpinak": "Ravioli ricotta e szpinak.webp",
  "Pollo alla cacciatora": "Pollo alla cacciatora.jpg",
  "Saltimbocca alla romana": "Saltimbocca alla romana.webp",
  Tiramisù: "Tiramisù.webp",
  "Panna cotta": "Panna cotta.webp",
  "Limonata della casa": "Limonata della casa.jpg",
  "Prosecco DOC (kieliszek)": "Prosecco DOC (kieliszek).webp",
};

export function dishImage(dishName: string): string {
  const file = DISH_IMAGE_FILES[dishName];
  if (!file) {
    return `/images/${encodeURI(`${dishName}.jpg`)}`;
  }
  return `/images/${encodeURI(file)}`;
}
