import type { Day } from "./types";

// Hotel pins are placeholders at city centers. Replace lat/lng with your real hotels.
const SF_HOTEL = { lat: 37.78679, lng: -122.40832, neighborhood: "The Barnes, 225 Powell St" };
const SJ_HOTEL = { lat: 37.3382, lng: -121.8863, approx: true, neighborhood: "San Jose hotel (set your hotel)" };

export const TRIP = {
  title: "SF Bay Area family trip",
  start: "2026-12-25",
  end: "2027-01-03",
  range: "Dec 25 to Jan 3",
  duration: "10 days, 9 nights",
  party: "16 people · Veg days Sat, Tue, Thu",
  hotels: "SF: The Barnes, 225 Powell St (Dec 25 to 28 and Jan 1 to 3) · San Jose Dec 29 to 31. Cars from Mon Dec 28. No cars Sat or Sun.",
};

const VEG = "Veg day";
const NONVEG = "Non-veg OK";

export const DAYS: Day[] = [
  {
    id: "d25", date: "2026-12-25", short: "Dec 25", label: "Fri Dec 25", title: "Arrive", base: "SF hotel",
    items: [{ id: "n25-1", type: "note", time: "9:00 pm", title: "Arrive in SF and check in", tip: "Nothing planned tonight." }],
  },
  {
    id: "d26", date: "2026-12-26", short: "Dec 26", label: "Sat Dec 26", title: "Chinatown, Nob Hill, walk to the Wharf", base: "The Barnes",
    drive: "Walking day, north from the hotel. Rain until about 3 pm.",
    items: [
      { id: "n26-0", type: "note", time: VEG, title: "Vegetarian day", tip: "No meat today. One person is gluten free." },
      { id: "s26-0", time: "10:50 am", title: "Leave The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood, tip: "Walk up Powell, right on Post, left on Grant Ave." },
      { id: "s26-1", time: "11:00 am", title: "Dragon Gate", category: "culture", badges: ["Free", "Start of Chinatown"], neighborhood: "Grant Ave and Bush St", duration: "10 min", lat: 37.7906, lng: -122.4058, arrive: { mode: "walk", dur: "6 min" } },
      { id: "s26-2", time: "11:10 am", title: "Walk Grant Ave, Waverly Place and Ross Alley", category: "culture", badges: ["Mostly covered"], neighborhood: "Chinatown", duration: "1 hr", lat: 37.7945, lng: -122.4068, arrive: { mode: "walk", dur: "5 min" }, tip: "Head north on Grant. Waverly Place has the temple balconies. Ross Alley has the fortune cookie factory." },
      { id: "s26-3", time: "12:15 pm", title: "Veg dim sum lunch", category: "food", badges: ["Veg", "GF items marked"], neighborhood: "Chinatown, 735 Jackson St", duration: "1.25 hr", lat: 37.7962, lng: -122.4065, arrive: { mode: "walk", dur: "3 min" }, tip: "House of Dim Sum marks GF items. Ask which are fried." },
      { id: "s26-4", time: "1:45 pm", title: "Grace Cathedral", category: "culture", badges: ["Indoors", "Check hours"], neighborhood: "Nob Hill", duration: "1 hr", lat: 37.7919, lng: -122.413, arrive: { mode: "walk", dur: "15 min", note: "Uphill on Clay or Sacramento. Rideshare if pouring" }, tip: "Stained glass and the indoor labyrinth." },
      { id: "s26-5", time: "2:50 pm", title: "Huntington Park", category: "sights", badges: ["Skip if raining"], neighborhood: "Nob Hill", duration: "15 min", lat: 37.7923, lng: -122.4123, arrive: { mode: "walk", dur: "1 min" } },
      { id: "s26-6", time: "3:15 pm", title: "Lombard Street (top of the crooked block)", category: "sights", badges: ["Rain should be easing"], neighborhood: "Russian Hill", duration: "30 min", lat: 37.8021, lng: -122.4187, arrive: { mode: "cable car", dur: "10 min", note: "Powell-Hyde cable car from Hyde and California, or walk 25 min uphill" }, tip: "Walk down the steps beside the curves." },
      { id: "s26-7", time: "4:00 pm", title: "Ghirardelli Square", category: "food", badges: ["Sundaes"], neighborhood: "Fisherman's Wharf", duration: "40 min", lat: 37.8059, lng: -122.4227, arrive: { mode: "walk", dur: "10 min", note: "Down Hyde St" } },
      { id: "s26-8", time: "4:50 pm", title: "Pier 39 sea lions at sunset", category: "sights", badges: ["Check tide"], neighborhood: "Fisherman's Wharf", duration: "1 hr", lat: 37.8087, lng: -122.4098, arrive: { mode: "walk", dur: "20 min", note: "East along Jefferson St" }, tip: "Sunset is about 5 pm." },
      { id: "s26-9", time: "6:15 pm", title: "Dinner at Cioppino's", category: "food", badges: ["Veg pizza and pasta", "GF pasta", "Call for 16"], neighborhood: "Fisherman's Wharf", duration: "1.5 hr", lat: 37.8077, lng: -122.418, arrive: { mode: "walk", dur: "15 min", note: "Back west along Jefferson St" }, tip: "400 Jefferson St. Call 415-771-9311 for group menus." },
      { id: "s26-10", time: "8:00 pm", title: "Back to The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood, arrive: { mode: "cable car", dur: "20 min", note: "Powell-Hyde cable car ends at Powell and Market, 2 blocks from the hotel. Or rideshare" } },
      { id: "s26-11", time: "Late", title: "AURA light show at Grace Cathedral", category: "culture", optional: true, badges: ["Optional", "Tickets"], neighborhood: "Nob Hill", duration: "1 hr", lat: 37.7919, lng: -122.413, ticketUrl: "https://auragracecathedral.com/", tip: "Check session times. About a 10 min rideshare from the hotel." },
    ],
  },
  {
    id: "d27", date: "2026-12-27", short: "Dec 27", label: "Sun Dec 27", title: "Bridge, tea garden, coast, Painted Ladies", base: "The Barnes",
    drive: "Dry day. Rideshare, 4 XL cars, west then back east.",
    items: [
      { id: "n27-0", type: "note", time: NONVEG, title: "Non-veg day", tip: "Best weather of the trip. Famous dinner tonight." },
      { id: "s27-0", time: "9:00 am", title: "Leave The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood, tip: "Book 4 XL rideshares to the Golden Gate Bridge Welcome Center." },
      { id: "s27-1", time: "9:30 am", title: "Golden Gate Bridge walk", category: "sights", badges: ["Free"], neighborhood: "Presidio", duration: "1.25 hr", lat: 37.8077, lng: -122.475, arrive: { mode: "drive", dur: "25 min" }, tip: "Start at the Welcome Center. Walk out even if it is foggy." },
      { id: "s27-2", time: "11:15 am", title: "Palace of Fine Arts", category: "sights", badges: ["Free"], neighborhood: "Marina", duration: "45 min", lat: 37.8029, lng: -122.4484, arrive: { mode: "drive", dur: "8 min" } },
      { id: "s27-3", time: "12:30 pm", title: "Lunch at Clementina", category: "food", badges: ["100% gluten free", "Book for 16"], neighborhood: "Inner Richmond", duration: "1 hr", lat: 37.783, lng: -122.4625, arrive: { mode: "drive", dur: "12 min" }, tip: "343 Clement St. Gluten-free Italian, so everyone shares one menu." },
      { id: "s27-4", time: "1:45 pm", title: "Japanese Tea Garden", category: "nature", badges: ["Ticket", "Tea house"], neighborhood: "Golden Gate Park", duration: "1 hr", lat: 37.7701, lng: -122.4706, arrive: { mode: "drive", dur: "8 min" }, tip: "Drum bridge, pagoda, koi pond, and tea and snacks at the tea house. Winter hours end at 4:45 pm." },
      { id: "s27-5", time: "3:00 pm", title: "Lands End and Sutro Baths ruins", category: "nature", neighborhood: "Outer Richmond", duration: "1 hr", lat: 37.7804, lng: -122.5137, arrive: { mode: "drive", dur: "12 min" }, tip: "The Cliff House is still closed." },
      { id: "s27-6", time: "4:30 pm", title: "Twin Peaks sunset", category: "sights", badges: ["Skip if foggy"], neighborhood: "Twin Peaks", duration: "30 min", lat: 37.7544, lng: -122.4477, arrive: { mode: "drive", dur: "20 min" }, tip: "Sunset is about 5 pm." },
      { id: "s27-7", time: "5:15 pm", title: "Painted Ladies at Alamo Square", category: "sights", badges: ["Free", "Dusk photos"], neighborhood: "Alamo Square", duration: "20 min", lat: 37.7762, lng: -122.4328, arrive: { mode: "drive", dur: "12 min" } },
      { id: "s27-8", time: "5:45 pm", title: "Dinner at State Bird Provisions", category: "food", badges: ["Famous", "Michelin star", "Hard to book"], neighborhood: "Fillmore", duration: "2 hr", lat: 37.7835, lng: -122.433, arrive: { mode: "walk", dur: "10 min" }, ticketUrl: "https://www.opentable.com/r/state-bird-provisions-san-francisco", tip: "Book small groups, or send one person to hold the walk-in line at 5:30. Backup: Mensho Tokyo." },
      { id: "s27-9", time: "8:00 pm", title: "Back to The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood, arrive: { mode: "drive", dur: "15 min" } },
    ],
  },
  {
    id: "d28", date: "2026-12-28", short: "Dec 28", label: "Mon Dec 28", title: "Muir Woods and Napa", base: "SF hotel",
    drive: "About 1.25 hr each way to Napa",
    items: [
      { id: "n28-0", type: "note", time: NONVEG, title: "Non-veg day", tip: "Heavy rain. Pick up the cars at 8 am." },
      { id: "s28-0", time: "8:00 am", title: "Pick up cars, leave The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood },
      { id: "s28-1", time: "9:30 am", title: "Muir Woods (if open)", category: "nature", optional: true, badges: ["Parking reservation", "No cell service"], neighborhood: "Mill Valley", duration: "1.5 hr", lat: 37.897, lng: -122.5811, arrive: { mode: "drive", dur: "45 min" }, ticketUrl: "https://gomuirwoods.com/", tip: "Download the pass. Refunded if the park closes for weather." },
      { id: "s28-2", time: "12:45 pm", title: "Lunch at Oxbow Public Market", category: "food", badges: ["Food hall"], neighborhood: "Downtown Napa", duration: "1.25 hr", lat: 38.3016, lng: -122.2846, arrive: { mode: "drive", dur: "1.25 hr" } },
      { id: "s28-3", time: "2:00 pm", title: "Two wine tastings", category: "wine", badges: ["Book for 16", "Indoors"], neighborhood: "Napa Valley", duration: "2.5 hr", lat: 38.33, lng: -122.31, approx: true, arrive: { mode: "drive", dur: "15 min" } },
      { id: "s28-4", time: "6:30 pm", title: "Dinner at Khao Tiew", category: "food", badges: ["Famous Thai", "No reservations", "Closes 8:30"], neighborhood: "West Portal", duration: "1.5 hr", lat: 37.74, lng: -122.4655, arrive: { mode: "drive", dur: "1.25 hr" }, tip: "272 Claremont Blvd. Waits can be an hour, so arrive early and split up." },
    ],
  },
  {
    id: "d29", date: "2026-12-29", short: "Dec 29", label: "Tue Dec 29", title: "Embarcadero, then San Jose", base: "San Jose hotel",
    drive: "About 1 hr on Hwy 280",
    items: [
      { id: "n29-0", type: "note", time: VEG, title: "Vegetarian day", tip: "Heavy rain and wind. Skip the coast road." },
      { id: "s29-0", time: "10:30 am", title: "Check out of The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood },
      { id: "s29-1", time: "11:00 am", title: "Lunch at Osha Thai Embarcadero", category: "food", badges: ["Veg friendly", "Groups"], neighborhood: "Embarcadero", duration: "1 hr", lat: 37.795, lng: -122.3965, arrive: { mode: "drive", dur: "10 min" }, tip: "100 Drumm St. Lunch Mon to Fri 11 to 3." },
      { id: "s29-2", time: "12:00 pm", title: "Ferry Building and Mariposa Bakery", category: "food", badges: ["Indoors", "GF bakery"], neighborhood: "Embarcadero", duration: "45 min", lat: 37.7955, lng: -122.3937, arrive: { mode: "walk", dur: "3 min" }, tip: "Mariposa is fully gluten free. Stock up on snacks." },
      { id: "s29-3", time: "2:30 pm", title: "Winchester Mystery House", category: "museum", badges: ["Tickets", "Indoors"], neighborhood: "San Jose", duration: "1.5 hr", lat: 37.3184, lng: -121.9511, arrive: { mode: "drive", dur: "1.25 hr" }, ticketUrl: "https://winchestermysteryhouse.com/" },
      { id: "s29-4", time: "6:30 pm", title: "Veg dinner at Santana Row", category: "food", badges: ["Veg"], neighborhood: "Santana Row", duration: "1.5 hr", lat: 37.3213, lng: -121.9476, arrive: { mode: "drive", dur: "5 min" }, tip: "Maggiano's for easy veg pasta. Copita (100% GF Mexican) has a Willow Glen spot, confirm the address." },
    ],
  },
  {
    id: "d30", date: "2026-12-30", short: "Dec 30", label: "Wed Dec 30", title: "Monterey Bay Aquarium", base: "San Jose hotel",
    drive: "About 1.25 hr each way",
    items: [
      { id: "n30-0", type: "note", time: NONVEG, title: "Non-veg day", tip: "Strong coastal wind. Use inland roads (101 and 156)." },
      { id: "s30-1", time: "8:15 am", title: "Leave San Jose", category: "travel", lat: SJ_HOTEL.lat, lng: SJ_HOTEL.lng, approx: true, neighborhood: SJ_HOTEL.neighborhood },
      { id: "s30-2", time: "10:00 am", title: "Monterey Bay Aquarium", category: "museum", badges: ["Timed tickets", "Book ahead"], neighborhood: "Cannery Row", duration: "4 hr", lat: 36.6183, lng: -121.9018, arrive: { mode: "drive", dur: "1.25 hr" }, ticketUrl: "https://www.montereybayaquarium.org/" },
      { id: "s30-3", time: "2:30 pm", title: "Late lunch on Cannery Row", category: "food", neighborhood: "Monterey", duration: "1 hr", lat: 36.615, lng: -121.899, arrive: { mode: "walk", dur: "5 min" }, tip: "Rosine's (non-seafood) or Chart House." },
      { id: "s30-4", time: "6:30 pm", title: "Dinner in San Jose", category: "food", lat: SJ_HOTEL.lat, lng: SJ_HOTEL.lng, approx: true, neighborhood: "San Jose", arrive: { mode: "drive", dur: "1.25 hr" } },
    ],
  },
  {
    id: "d31", date: "2026-12-31", short: "Dec 31", label: "Thu Dec 31", title: "Coast or Tech, then New Year's Eve", base: "San Jose hotel",
    drive: "Option A is about 1.5 hr each way",
    items: [
      { id: "n31-0", type: "note", time: VEG, title: "Vegetarian day", tip: "Pick Option A or B in the morning from the radar." },
      { id: "s31-1", time: "9:30 am", title: "Option A: Point Lobos", category: "nature", optional: true, badges: ["Weather call"], neighborhood: "Carmel", duration: "1.5 hr", lat: 36.5163, lng: -121.9384, tip: "Can close after storms. Call (831) 624-4909." },
      { id: "s31-2", time: "11:30 am", title: "Option A: Bixby Creek Bridge", category: "sights", optional: true, badges: ["Check Hwy 1"], neighborhood: "Big Sur", duration: "30 min", lat: 36.3715, lng: -121.9019, arrive: { mode: "drive", dur: "20 min" } },
      { id: "s31-3", time: "1:00 pm", title: "Option A: Veg lunch in Carmel", category: "food", optional: true, neighborhood: "Carmel", duration: "1 hr", lat: 36.5552, lng: -121.9233, arrive: { mode: "drive", dur: "25 min" } },
      { id: "s31-4", time: "10:00 am", title: "Option B: The Tech Interactive", category: "museum", optional: true, badges: ["Indoors", "NYE laser show 1:30"], neighborhood: "Downtown San Jose", duration: "3 hr", lat: 37.3315, lng: -121.8901 },
      { id: "s31-5", time: "7:30 pm", title: "New Year's Eve veg dinner", category: "food", badges: ["Book for 16"], neighborhood: "San Jose", duration: "evening", lat: 37.3361, lng: -121.8906 },
    ],
  },
  {
    id: "d01", date: "2027-01-01", short: "Jan 1", label: "Fri Jan 1", title: "Temple and famous Mission food", base: "SF hotel",
    drive: "San Jose to Livermore 45 min, to SF 1 hr",
    items: [
      { id: "n01-0", type: "note", time: NONVEG, title: "Non-veg day", tip: "Holiday: confirm every restaurant's hours. Cousins fly out today." },
      { id: "s01-0", time: "8:30 am", title: "Check out in San Jose", category: "travel", lat: SJ_HOTEL.lat, lng: SJ_HOTEL.lng, approx: true, neighborhood: SJ_HOTEL.neighborhood },
      { id: "s01-1", time: "9:30 am", title: "Shiva-Vishnu Temple", category: "culture", badges: ["Check holiday hours"], neighborhood: "Livermore", duration: "1 hr", lat: 37.695, lng: -121.796, approx: true, arrive: { mode: "drive", dur: "45 min" }, tip: "1232 Arrowhead Ave." },
      { id: "s01-2", time: "12:30 pm", title: "La Taqueria", category: "food", badges: ["Famous", "Line is normal"], neighborhood: "Mission", duration: "1 hr", lat: 37.7509, lng: -122.4181, arrive: { mode: "drive", dur: "1 hr" }, tip: "2889 Mission St. Famous Mission-style burritos." },
      { id: "s01-3", time: "2:00 pm", title: "Dolores Park and Dolores Deluxe", category: "food", badges: ["Famous sandwiches"], neighborhood: "Mission", duration: "1.5 hr", lat: 37.7553, lng: -122.4265, arrive: { mode: "drive", dur: "8 min" }, tip: "3500 22nd St, two minutes from the park." },
      { id: "s01-3b", time: "4:00 pm", title: "Check in at The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood, arrive: { mode: "drive", dur: "15 min" } },
      { id: "s01-4", time: "6:30 pm", title: "Dinner at Mensho Tokyo", category: "food", badges: ["Famous ramen", "No reservations"], neighborhood: "Lower Nob Hill", duration: "1.5 hr", lat: 37.7866, lng: -122.4147, arrive: { mode: "walk", dur: "10 min", note: "West on Geary from the hotel" }, tip: "672 Geary St. 28 seats and long lines, so split up." },
    ],
  },
  {
    id: "d02", date: "2027-01-02", short: "Jan 2", label: "Sat Jan 2", title: "Alcatraz and Exploratorium", base: "SF hotel",
    drive: "Mostly walking along the Embarcadero",
    items: [
      { id: "n02-0", type: "note", time: VEG, title: "Vegetarian day", tip: "Forecast not out yet." },
      { id: "s02-0", time: "7:50 am", title: "Leave The Barnes", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, neighborhood: SF_HOTEL.neighborhood },
      { id: "s02-1", time: "8:30 am", title: "Alcatraz, your family only", category: "sights", badges: ["Family only", "Ticket needed"], neighborhood: "Pier 33", duration: "3 hr", lat: 37.8087, lng: -122.404, arrive: { mode: "drive", dur: "12 min", note: "Rideshare, or the F streetcar" }, ticketUrl: "https://www.alcatrazcitycruises.com/", tip: "Ferries can cancel in high wind." },
      { id: "s02-2", time: "12:30 pm", title: "Lunch at XICA", category: "food", badges: ["100% gluten free", "Veg tacos"], neighborhood: "Levi's Plaza", duration: "1 hr", lat: 37.8013, lng: -122.4024, arrive: { mode: "walk", dur: "12 min" }, tip: "1265 Battery St." },
      { id: "s02-3", time: "1:30 pm", title: "Exploratorium", category: "museum", badges: ["Tickets", "Indoors"], neighborhood: "Pier 15", duration: "3 hr", lat: 37.8017, lng: -122.3973, arrive: { mode: "walk", dur: "8 min" }, ticketUrl: "https://www.exploratorium.edu/" },
      { id: "s02-4", time: "4:30 pm", title: "Sausalito (if clear)", category: "food", optional: true, badges: ["Optional"], neighborhood: "Sausalito", duration: "2 hr", lat: 37.859, lng: -122.4852, arrive: { mode: "drive", dur: "30 min" }, tip: "Copita on Bridgeway is 100% gluten free." },
    ],
  },
  {
    id: "d03", date: "2027-01-03", short: "Jan 3", label: "Sun Jan 3", title: "Fly home", base: "",
    items: [
      { id: "s03-1", time: "Morning", title: "Fly home from SFO", category: "travel", neighborhood: "SFO", lat: 37.6213, lng: -122.379, tip: "Return the cars with time to spare." },
    ],
  },
];

export const RAIN: [string, string, string][] = [
  ["Dec 26", "Rain until about 3 pm.", "Chinatown and Grace Cathedral are indoors or covered. Rideshare up Nob Hill if pouring. Skip Huntington Park."],
  ["Dec 27", "Dry day.", "If fog covers the bridge, walk it anyway and retry views on Jan 1."],
  ["Dec 28", "Heavy rain.", "Skip Muir Woods if it closes. Napa tastings are indoors."],
  ["Dec 29", "Heavy rain, gusts to 39 mph.", "Leave SF before noon. Winchester is indoors."],
  ["Dec 30", "Rain, strong coastal wind.", "The aquarium is indoors. Skip 17-Mile Drive."],
  ["Dec 31", "Rain likely.", "Option B (The Tech Interactive) if Hwy 1 or Point Lobos is closed."],
  ["Jan 1", "Drizzle, clearing at night.", "Restaurants may close for the holiday. Call first."],
  ["Jan 2", "Forecast not out.", "Alcatraz can cancel in wind. Move the Exploratorium earlier."],
];
export const RAIN_NOTE = "Forecast from Dec 26. Recheck each night. Pack hooded rain jackets and waterproof shoes.";

export const BOOKINGS: [string, string, string][] = [
  ["Rental cars (4)", "Mon Dec 28", "Confirm pickup place and time."],
  ["Cioppino's dinner for 16", "Sat Dec 26", "Call 415-771-9311. Ask for veg and GF."],
  ["AURA (optional)", "Sat Dec 26", "auragracecathedral.com"],
  ["Clementina lunch for 16", "Sun Dec 27", "343 Clement St."],
  ["State Bird Provisions", "Sun Dec 27", "Small groups on OpenTable, or walk-in line before 5:30."],
  ["Muir Woods parking", "Mon Dec 28", "One reservation per car at GoMuirWoods.com."],
  ["Napa tasting for 16", "Mon Dec 28", "Call ahead."],
  ["Winchester Mystery House", "Tue Dec 29", "Book a time for the group."],
  ["Monterey Bay Aquarium", "Wed Dec 30", "Timed tickets online only."],
  ["New Year's Eve veg dinner", "Thu Dec 31", "San Jose, for 16."],
  ["Alcatraz (your family)", "Sat Jan 2", "Book a changeable ticket."],
  ["XICA lunch", "Sat Jan 2", "OpenTable."],
  ["Exploratorium", "Sat Jan 2", "Open Saturday 10 to 5."],
];

export const FOOD: [string, string, string][] = [];
export const FOOD_NOTE = "Holiday hours change. Call before you go.";

export const EXTRAS: [string, string, string][] = [
  ["Cal Academy", "Golden Gate Park", "Skipped. Nobody was interested."],
  ["Battery Spencer", "Marin Headlands", "Classic bridge photo if you have a car and a clear day."],
  ["Mensho Tokyo", "Lower Nob Hill", "Backup dinner on Sun Dec 27."],
  ["Computer History Museum", "Mountain View", "Closed Mon and Tue."],
  ["Stanford campus", "Palo Alto", "Easy walk."],
];

export const FOOD_RULES = [
  "Veg days: Saturday, Tuesday and Thursday (Dec 26, Dec 29, Dec 31, Jan 2). No meat those days.",
  "The famous meat spots are on Sun, Mon, Wed and Fri: State Bird, Khao Tiew, La Taqueria, Dolores Deluxe and Mensho.",
  "One person is gluten free. Dedicated GF spots: Clementina, XICA, Copita and Mariposa Bakery.",
  "At other places, say celiac, ask about shared fryers and GF soy sauce.",
  "Famous spots with no reservations (Khao Tiew, La Taqueria, Mensho): split into groups of 4.",
];

export const CAR_TIPS = [
  "Sat and Sun have no cars: walk, or book 4 XL rideshares together.",
  "Name one lead car per day and share live location in the group chat.",
  "Park once per neighborhood and walk. Never leave bags visible in a parked car in SF.",
  "Pre-book timed tickets in one order so everyone gets the same entry time.",
];

export const SOURCES: [string, string][] = [
  ["Alcatraz, National Park Service", "https://www.nps.gov/alca/faqs.htm"],
  ["Muir Woods fees and reservations", "https://www.nps.gov/muwo/planyourvisit/fees.htm"],
  ["State Bird Provisions, Michelin Guide", "https://guide.michelin.com/en/california/san-francisco/restaurant/state-bird-provisions"],
  ["Mensho, Michelin Guide", "https://guide.michelin.com/en/california/san-francisco/restaurant/mensho"],
  ["La Taqueria, Time Out", "https://www.timeout.com/san-francisco/restaurants/la-taqueria"],
  ["Clementina, SFist", "https://sfist.com/2026/04/09/san-francisco-gets-its-first-gluten-free-celiac-safe-italian-restaurant-clementina"],
  ["Copita, Resy", "https://resy.com/cities/sau/copita"],
  ["XICA, Atly", "https://www.atly.com/gluten-free/location/XICA1"],
];
