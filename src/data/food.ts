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
  "Ratings are from public listings (OpenTable, Michelin, Foursquare, Infatuation) found in December 2026. They change, so check before you go. Call ahead for a group of 16 and check holiday hours.";

export const MEALS: Record<string, DayMeals> = {
  d25: { when: "Arrive 9 pm. Nothing planned.", lunch: [] },
  d26: {
    when: "Lunch about 12:30 in Sausalito after Battery Spencer.",
    lunch: [
      { name: "Sushi Ran", area: "Sausalito", rating: "4.8 OpenTable", note: "Top-rated Japanese. Good for sushi fans. Call for 16.", tag: "Top rated" },
      { name: "Barrel House Tavern", area: "Sausalito", rating: "4.6 OpenTable", note: "Californian menu with waterfront views.", tag: "Views" },
      { name: "Poggio", area: "Sausalito", rating: "Michelin Bib Gourmand (per the restaurant)", note: "Italian, wood-fired ovens and pastas. Safe for picky eaters.", tag: "Kid friendly" },
      { name: "Fish.", area: "Sausalito", note: "Casual counter-order seafood on a deck. Halibut, crab dip, fish and chips.", tag: "Quick" },
    ],
    dinner: [
      { name: "R&G Lounge", area: "Chinatown", note: "Classic Chinatown banquet-style Chinese. Reserve for 16.", tag: "Group" },
      { name: "Good Mong Kok Bakery", area: "Chinatown", note: "Takeout dim sum, take-out only. Cash. Good for a snack on Grant Ave.", tag: "Snack" },
    ],
  },
  d27: {
    when: "Lunch about 12:30 to 1 pm between Cal Academy and the tea garden.",
    lunch: [
      { name: "B Star", area: "Inner Richmond", rating: "4.3 OpenTable", note: "Burmese plus Chinese and Japanese dishes. Same menu as Burma Superstar with shorter waits.", tag: "Easy" },
      { name: "Burma Superstar", area: "Inner Richmond", rating: "8.8 / 10 Foursquare", note: "Famous tea leaf salad, curries and noodles. Expect a wait.", tag: "Famous" },
      { name: "Cal Academy cafe", area: "Golden Gate Park", note: "Inside the museum if you want to stay and keep your place.", tag: "Convenient" },
    ],
  },
  d28: {
    when: "Lunch about 12:30 to 1 pm on arrival in South Lake Tahoe.",
    lunch: [
      { name: "Bert's Cafe", area: "South Lake Tahoe", rating: "4.7 Google (1,790)", note: "All-day breakfast and diner classics. Local favorite for over 20 years.", tag: "Top rated" },
      { name: "Sonney's BBQ Shack", area: "South Lake Tahoe", note: "Barbecue with a kids menu, good for families.", tag: "Kid friendly" },
      { name: "Base Camp Pizza Co.", area: "South Lake Tahoe", note: "Pizza and Italian dishes, easy for picky eaters.", tag: "Kid friendly" },
      { name: "Riva Grill on the Lake", area: "Stateline", rating: "4.2 Google (3,497)", note: "Lake views. Better for dinner.", tag: "Views" },
    ],
  },
  d29: {
    when: "Leave Tahoe by 11 am. Eat on the road or at Heavenly Village before you go.",
    lunch: [
      { name: "Grab food in Heavenly Village", area: "South Lake Tahoe", note: "Quick sandwiches or pizza before the drive. Not researched." },
      { name: "Pack snacks", area: "In the car", note: "The drive is 3.5 to 5 hr with chains and snow possible." },
    ],
    dinner: [
      { name: "Maggiano's Little Italy", area: "Santana Row", rating: "4.5 OpenTable", note: "Italian, big portions. Easy for 16 and picky eaters.", tag: "Group" },
      { name: "Left Bank", area: "Santana Row", rating: "4.4 OpenTable (5,455)", note: "French brasserie." },
      { name: "Ozumo", area: "Santana Row", rating: "4.5 OpenTable", note: "Japanese: sushi and robata grill." },
      { name: "Meso Modern Mediterranean", area: "Santana Row", rating: "4.3 OpenTable", note: "Shared plates. Good patio." },
    ],
  },
  d30: {
    when: "Aquarium 10 am to 2 pm, so lunch is late, about 2 pm on Cannery Row or the Monterey wharf.",
    lunch: [
      { name: "Chart House", area: "Cannery Row, Monterey", rating: "4.5 OpenTable (6,864)", note: "Seafood with bay views, near the aquarium.", tag: "Near aquarium" },
      { name: "Old Fisherman's Grotto", area: "Fisherman's Wharf, Monterey", rating: "4.7 OpenTable (1,728)", note: "Seafood and chowder on the wharf.", tag: "Top rated" },
      { name: "Fish Hopper", area: "Cannery Row, Monterey", note: "In an old sardine cannery with bay views. Sea otters may be visible from the windows.", tag: "Views" },
      { name: "Rosine's", area: "Monterey", note: "Family-owned comfort food with big portions, often tops local polls.", tag: "Kid friendly" },
    ],
    dinner: [
      { name: "Nora's", area: "Carmel", rating: "4.8 OpenTable (435)", note: "Comfort food, $30 and under.", tag: "Value" },
      { name: "Anton & Michel", area: "Carmel", rating: "4.5 OpenTable, Gayot 14/20", note: "Italian dinner. Reserve ahead." },
    ],
  },
  d31: {
    when: "Lunch about 12 to 1 pm on the Big Sur coast.",
    lunch: [
      { name: "Nepenthe", area: "Big Sur", note: "Cliff terrace with ocean views. Lunch 11:30 am to 4:30 pm, open daily. Call about a table for 16.", tag: "Views" },
      { name: "Big Sur Bakery", area: "Big Sur", note: "Wood-fired breads and morning buns. Lunch noon to 2 pm Wed to Sun, no reservations. Closed Tuesday.", tag: "Casual" },
    ],
    dinner: [
      { name: "New Year's Eve dinner", area: "San Jose", note: "Book now for 16. Not researched yet." },
    ],
  },
  d01: {
    when: "Lunch around 1 pm in Napa after the temple.",
    lunch: [
      { name: "Oxbow Public Market", area: "Downtown Napa", note: "Food hall with a deck on the river. Hog Island oysters, C Casa tacos, Gott's and more, so picky eaters can each pick. Check Jan 1 hours.", tag: "Picky eaters" },
      { name: "Gott's Roadside", area: "Napa or St. Helena", note: "Burgers, shakes and garlic fries. Check holiday hours.", tag: "Kid friendly" },
      { name: "Bouchon Bakery", area: "Yountville", note: "Quick French bakery lunch. Lines are common.", tag: "Quick" },
    ],
  },
  d02: {
    when: "Lunch about 12:30 near Pier 33 after Alcatraz, or pack a bite before Muir Woods.",
    lunch: [
      { name: "Scoma's", area: "Fisherman's Wharf", rating: "4.7 OpenTable (5,699)", note: "Seafood since 1965 on the wharf.", tag: "Top rated" },
      { name: "Bistro Boudin", area: "Fisherman's Wharf", rating: "4.4 OpenTable", note: "Sourdough bread bowls and chowder.", tag: "Kid friendly" },
      { name: "Freddie's Sandwiches", area: "Fisherman's Wharf", note: "Grab-and-go sandwiches. Quickest option.", tag: "Quick" },
    ],
  },
  d03: { when: "Fly home.", lunch: [] },
};

export const GOOD_FOOD: { title: string; spots: Spot[] }[] = [
  {
    title: "Safe for picky eaters",
    spots: [
      { name: "In-N-Out", area: "Fisherman's Wharf", note: "Burgers and fries. Lowest risk." },
      { name: "Gott's Roadside", area: "Napa and St. Helena", note: "Burgers, shakes, garlic fries." },
      { name: "Golden Boy Pizza", area: "North Beach, SF", note: "Cheap square slices." },
      { name: "Maggiano's Little Italy", area: "Santana Row", rating: "4.5 OpenTable", note: "Pasta and big portions for groups." },
      { name: "Oxbow Public Market", area: "Napa", note: "Lots of stalls so everyone chooses." },
      { name: "Ferry Building Marketplace", area: "Embarcadero, SF", note: "Many vendors under one roof." },
    ],
  },
  {
    title: "Best food in SF",
    spots: [
      { name: "Yank Sing", area: "SoMa, SF", rating: "Michelin Bib Gourmand", note: "Cart-style dim sum, widely called the place for dim sum in town. Pricier. Reserve.", tag: "Bib Gourmand" },
      { name: "Burma Superstar", area: "Inner Richmond", rating: "8.8 / 10 Foursquare", note: "Tea leaf salad, curries and noodles." },
      { name: "Good Mong Kok Bakery", area: "Chinatown", note: "Takeout dim sum and buns. A chef's Chinatown pick." },
      { name: "Tartine Bakery", area: "Mission", note: "Pastries and bread." },
      { name: "Mitchell's Ice Cream", area: "Mission", note: "Ube and mango flavors." },
      { name: "Dosa", area: "SF", note: "South Indian dosas." },
    ],
  },
  {
    title: "Seafood and coast",
    spots: [
      { name: "Scoma's", area: "Fisherman's Wharf", rating: "4.7 OpenTable", note: "Classic wharf seafood." },
      { name: "Sushi Ran", area: "Sausalito", rating: "4.8 OpenTable", note: "Top-rated sushi." },
      { name: "Abalonetti", area: "Monterey wharf", note: "Famous for Monterey calamari, over 20 preparations." },
      { name: "Hog Island Oyster Co.", area: "Oxbow, Napa", note: "Oysters from Tomales Bay." },
    ],
  },
  {
    title: "Sweets and bakeries",
    spots: [
      { name: "Ghirardelli Square", area: "Wharf, SF", note: "Hot fudge sundaes." },
      { name: "Boudin Bakery", area: "Wharf, SF", note: "Sourdough and animal-shaped loaves." },
      { name: "Big Sur Bakery", area: "Big Sur", note: "Morning buns and jelly donuts." },
      { name: "Bouchon Bakery", area: "Yountville", note: "French pastries." },
    ],
  },
];
