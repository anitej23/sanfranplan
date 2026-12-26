export interface Spot {
  name: string;
  area: string;
  note: string;
  /** Rating exactly as found in public listings, with the source. */
  rating?: string;
  tag?: string;
}

export interface DayMeals {
  /** Short line about timing for that day. */
  when: string;
  lunch: Spot[];
  dinner?: Spot[];
}

export const RATING_NOTE =
  "Ratings are from public listings (OpenTable, Michelin, Time Out, Atly) found in December 2026. They change. Call ahead for 16 and check holiday hours.";

export const MEALS: Record<string, DayMeals> = {
  d25: { when: "Arrive 9 pm. Nothing planned.", lunch: [] },
  d26: {
    when: "VEG DAY. Dim sum about 12:15 at the north end of Chinatown, dinner 6:15 at the Wharf.",
    lunch: [
      { name: "House of Dim Sum", area: "Chinatown, 735 Jackson St", note: "Veg dim sum. GF items are marked. Ask which are fried.", tag: "Veg + GF" },
      { name: "Great Eastern", area: "Chinatown", note: "Old-school Cantonese dim sum. Ask for veg dishes. Call about 16.", rating: "Time Out pick" },
      { name: "Good Mong Kok Bakery", area: "Chinatown", note: "Takeout buns and dim sum. Cash.", tag: "Snack" },
    ],
    dinner: [
      { name: "Cioppino's", area: "Fisherman's Wharf, 400 Jefferson St", rating: "4.2 to 4.3 OpenTable", note: "Veg pizza and pasta. GF pasta and risotto. Call 415-771-9311 for group menus.", tag: "Veg + GF" },
      { name: "Bistro Boudin", area: "Fisherman's Wharf", rating: "4.4 OpenTable", note: "Sourdough sandwiches and soups. Not GF.", tag: "Backup" },
      { name: "In-N-Out", area: "Fisherman's Wharf", note: "Grilled cheese for veg. Lettuce-wrap burger for GF.", tag: "Backup" },
    ],
  },
  d27: {
    when: "Non-veg day. Lunch 12:30 in the Inner Richmond, famous dinner 5:30 in the Fillmore.",
    lunch: [
      { name: "Clementina", area: "Inner Richmond, 343 Clement St", note: "100% gluten-free Italian. Pasta and pinsa. Sunday lunch 11:30 to 2:30 listed.", tag: "100% GF" },
      { name: "The Mess Hall, Tunnel Tops", area: "Presidio", note: "Food hall and trucks if Clementina is full.", tag: "Backup" },
    ],
    dinner: [
      { name: "State Bird Provisions", area: "Fillmore, 1529 Fillmore St", rating: "Michelin 1 star, 4.7 OpenTable", note: "Famous small plates from carts. Hard to book: book small groups or line up before 5:30 for walk-ins.", tag: "Famous" },
      { name: "Mensho Tokyo", area: "Lower Nob Hill, 672 Geary St", rating: "Michelin listed", note: "Famous ramen. No reservations, long lines.", tag: "Backup" },
    ],
  },
  d28: {
    when: "Non-veg day. Lunch 12:45 in Napa, dinner about 6:30 back in SF.",
    lunch: [
      { name: "Oxbow Public Market", area: "Downtown Napa", note: "Food hall, everyone picks. GF is easy to piece together.", tag: "Picky eaters" },
      { name: "Gott's Roadside", area: "Napa", note: "Burgers, shakes, garlic fries.", tag: "Kid friendly" },
    ],
    dinner: [
      { name: "Khao Tiew", area: "West Portal, 272 Claremont Blvd", rating: "SF Chronicle: best new Thai", note: "Famous Thai. 4 to 8:30 pm, closed Tuesdays. No reservations, waits of an hour.", tag: "Famous" },
    ],
  },
  d29: {
    when: "VEG DAY. Lunch 11 at the Embarcadero, dinner in San Jose.",
    lunch: [
      { name: "Osha Thai Embarcadero", area: "100 Drumm St", rating: "4.3 to 4.5 OpenTable", note: "Vegetarian-friendly and good for groups. Lunch Mon to Fri 11 to 3.", tag: "Veg" },
      { name: "Mariposa Baking Company", area: "Ferry Building", note: "Dedicated gluten-free bakery. Grab snacks for the week.", tag: "100% GF" },
    ],
    dinner: [
      { name: "Maggiano's Little Italy", area: "Santana Row", rating: "4.5 OpenTable", note: "Easy veg pasta for 16.", tag: "Veg" },
      { name: "Copita (Willow Glen)", area: "San Jose", note: "100% gluten-free Mexican. Confirm the address.", tag: "100% GF" },
    ],
  },
  d30: {
    when: "Non-veg day. Late lunch about 2:30 on Cannery Row.",
    lunch: [
      { name: "Rosine's", area: "Monterey", rating: "4.6 OpenTable", note: "Comfort food, big portions, non-seafood.", tag: "Kid friendly" },
      { name: "Chart House", area: "Cannery Row", rating: "4.5 OpenTable", note: "Steak and seafood with bay views.", tag: "Views" },
    ],
  },
  d31: {
    when: "VEG DAY. Lunch in Carmel (Option A) or San Jose (Option B).",
    lunch: [
      { name: "Pizza Heaven", area: "Carmel", note: "Veg pizza, kid friendly.", tag: "Veg" },
      { name: "PortaBella", area: "Carmel", rating: "4.5 OpenTable", note: "Lunch available. Ask for veg dishes." },
    ],
    dinner: [{ name: "New Year's Eve veg dinner", area: "San Jose", note: "Book now for 16. Not researched yet." }],
  },
  d01: {
    when: "Non-veg day. Holiday: call every place first.",
    lunch: [
      { name: "La Taqueria", area: "Mission, 2889 Mission St", rating: "Time Out 5/5", note: "Famous Mission burritos. Line is normal.", tag: "Famous" },
      { name: "Dolores Deluxe", area: "Mission, 3500 22nd St", note: "Famous corner-store sandwiches and cookies, near Dolores Park.", tag: "Famous" },
      { name: "Pica Pica", area: "Mission, 401 Valencia St", note: "Dedicated GF arepas.", tag: "100% GF" },
    ],
    dinner: [
      { name: "Mensho Tokyo", area: "Lower Nob Hill, 672 Geary St", rating: "Michelin listed", note: "Famous ramen. 28 seats, lines of 30 min to 2 hr.", tag: "Famous" },
    ],
  },
  d02: {
    when: "VEG DAY. Lunch 12:30 near the Exploratorium.",
    lunch: [
      { name: "XICA", area: "Levi's Plaza, 1265 Battery St", rating: "4.7 OpenTable", note: "100% gluten-free Mexican with veg tacos.", tag: "Veg + GF" },
    ],
    dinner: [
      { name: "Osha Thai", area: "Several SF locations", note: "Vegetarian-friendly Thai.", tag: "Veg" },
      { name: "Copita", area: "Sausalito, 739 Bridgeway", note: "100% gluten-free Mexican if you go to Sausalito.", tag: "100% GF" },
    ],
  },
  d03: { when: "Fly home.", lunch: [] },
};

export const GF_FOOD: Spot[] = [
  { name: "Clementina", area: "Inner Richmond", note: "Italian, whole kitchen gluten free. Sun Dec 27 lunch.", tag: "100% GF" },
  { name: "XICA", area: "Levi's Plaza", note: "Mexican, 100% gluten free. Sat Jan 2 lunch.", tag: "100% GF" },
  { name: "Copita", area: "Sausalito and Willow Glen", note: "Mexican, 100% gluten-free menus.", tag: "100% GF" },
  { name: "Mariposa Baking Company", area: "Ferry Building", note: "Dedicated GF bakery. Tue Dec 29.", tag: "100% GF" },
  { name: "Cioppino's", area: "Fisherman's Wharf", note: "GF pasta and risotto. Reviews say pasta is cooked in separate water. Sat Dec 26 dinner.", tag: "Celiac friendly" },
  { name: "House of Dim Sum", area: "Chinatown", note: "GF dim sum items marked. Avoid fried items.", tag: "Accommodating" },
  { name: "In-N-Out / Hard Rock Cafe", area: "Fisherman's Wharf", note: "Lettuce-wrap burger, allergen menu.", tag: "Celiac friendly" },
  { name: "Pica Pica", area: "Mission", note: "Venezuelan arepas.", tag: "Dedicated GF" },
  { name: "Kitava", area: "Cow Hollow", note: "Health-style menu.", tag: "100% GF" },
  { name: "Twyne", area: "Not found", note: "Could not find this one. Send a link or city to add it." },
];

export const GOOD_FOOD: { title: string; spots: Spot[] }[] = [
  {
    title: "Famous must-tries (non-veg days)",
    spots: [
      { name: "State Bird Provisions", area: "Fillmore", rating: "Michelin 1 star", note: "Sun Dec 27 dinner." },
      { name: "Khao Tiew", area: "West Portal", note: "Thai. Mon Dec 28 dinner. Closed Tuesdays." },
      { name: "La Taqueria", area: "Mission", rating: "Time Out 5/5", note: "Burritos. Fri Jan 1 lunch." },
      { name: "Dolores Deluxe", area: "Mission", note: "Sandwiches. Fri Jan 1 afternoon." },
      { name: "Mensho Tokyo", area: "Lower Nob Hill", rating: "Michelin listed", note: "Ramen. Fri Jan 1 dinner." },
    ],
  },
  {
    title: "Good on veg days",
    spots: [
      { name: "Osha Thai", area: "Embarcadero, Mission, more", note: "Vegetarian-friendly Thai, good for groups." },
      { name: "Cioppino's", area: "Fisherman's Wharf", note: "Veg pizza and pasta." },
      { name: "XICA", area: "Levi's Plaza", note: "Veg tacos, all gluten free." },
      { name: "Maggiano's Little Italy", area: "Santana Row", note: "Veg pasta for groups." },
    ],
  },
  {
    title: "Sweets and bakeries",
    spots: [
      { name: "Ghirardelli Square", area: "Wharf", note: "Hot fudge sundaes." },
      { name: "Mariposa Baking Company", area: "Ferry Building", note: "Gluten-free bakery." },
      { name: "Tartine Bakery", area: "Mission", note: "Pastries and bread." },
      { name: "Boudin Bakery", area: "Wharf", note: "Sourdough and animal-shaped loaves." },
    ],
  },
];
