import type { Day } from "./types";

// Hotel pins are placeholders at city centers. Replace lat/lng with your real hotels.
const SF_HOTEL = { lat: 37.7879, lng: -122.4075, approx: true, neighborhood: "SF hotel (set your hotel)" };
const SJ_HOTEL = { lat: 37.3382, lng: -121.8863, approx: true, neighborhood: "San Jose hotel (set your hotel)" };

export const TRIP = {
  title: "SF Bay Area family trip",
  start: "2026-12-25",
  end: "2027-01-03",
  range: "Dec 25 to Jan 3",
  duration: "10 days, 9 nights",
  party: "16 people, 4 cars",
  hotels: "SF Dec 25 to 27 · Tahoe Dec 28 · San Jose Dec 29 to Jan 1 · SF Jan 1 to 3",
};

export const DAYS: Day[] = [
  {
    id: "d25", date: "2026-12-25", short: "Dec 25", label: "Fri Dec 25", title: "Arrive", base: "SF hotel",
    items: [{ id: "n25-1", type: "note", time: "9:00 pm", title: "Arrive in SF and check in", tip: "Nothing planned tonight." }],
  },
  {
    id: "d26", date: "2026-12-26", short: "Dec 26", label: "Sat Dec 26", title: "San Francisco classics", base: "SF hotel",
    drive: "20 min to Sausalito, then in the city",
    items: [
      { id: "s26-1", time: "9:30 am", title: "Golden Gate Bridge from Battery Spencer", category: "sights", badges: ["Free", "Parking is tight"], neighborhood: "Marin Headlands", duration: "1 hr", lat: 37.8326, lng: -122.4829, tip: "If parking is full, use the Vista Point lot. Morning fog is common, so check a live camera first." },
      { id: "s26-2", time: "11:00 am", title: "Sausalito waterfront and lunch", category: "food", badges: ["Lunch"], neighborhood: "Sausalito", duration: "2 hr", lat: 37.859, lng: -122.4852, arrive: { mode: "drive", dur: "15 min" }, tip: "Walk the waterfront and look back at the city skyline." },
      { id: "s26-3", time: "2:00 pm", title: "Fisherman's Wharf, Pier 39 and Ghirardelli Square", category: "sights", badges: ["Check Ghirardelli hours"], neighborhood: "Fisherman's Wharf", duration: "2.5 hr", lat: 37.8087, lng: -122.4098, arrive: { mode: "drive", dur: "35 min" }, tip: "Sea lions at Pier 39. Sundaes at Ghirardelli." },
      { id: "s26-4", time: "4:30 pm", title: "Powell-Hyde cable car and Lombard Street", category: "culture", badges: ["Lines are long"], neighborhood: "Russian Hill", duration: "1.25 hr", lat: 37.8021, lng: -122.4187, arrive: { mode: "cable car", dur: "10 min", note: "Board at the wharf end" }, tip: "Get off at the top of the crooked block and walk down." },
      { id: "s26-5", time: "6:15 pm", title: "Chinatown: Grant Ave, tea shop and dinner for 16", category: "food", badges: ["Reserve for 16", "Tea"], neighborhood: "Chinatown", duration: "2.25 hr", lat: 37.7908, lng: -122.4058, arrive: { mode: "drive", dur: "10 min" }, tip: "Walk Grant Avenue from the Dragon Gate." },
    ],
  },
  {
    id: "d27", date: "2026-12-27", short: "Dec 27", label: "Sun Dec 27", title: "Palace, Cal Academy, the park", base: "SF hotel",
    drive: "15 to 25 min between stops",
    items: [
      { id: "s27-1", time: "10:00 am", title: "Palace of Fine Arts", category: "sights", badges: ["Free"], neighborhood: "Marina", duration: "45 min", lat: 37.8029, lng: -122.4484 },
      { id: "s27-2", time: "11:00 am", title: "California Academy of Sciences", category: "museum", badges: ["Opens at 11", "Book planetarium", "Ticket needed"], neighborhood: "Golden Gate Park", duration: "3 hr", lat: 37.7699, lng: -122.4661, arrive: { mode: "drive", dur: "15 min" }, ticketUrl: "https://www.calacademy.org/", tip: "Book planetarium shows with your tickets." },
      { id: "s27-3", time: "2:15 pm", title: "Golden Gate Park and the tea garden", category: "nature", badges: ["Check tea garden hours"], neighborhood: "Golden Gate Park", duration: "1.25 hr", lat: 37.7702, lng: -122.4703, arrive: { mode: "walk", dur: "6 min" } },
      { id: "s27-4", time: "4:00 pm", title: "Lands End and Sutro Baths ruins", category: "nature", neighborhood: "Outer Richmond", duration: "1.5 hr", lat: 37.78, lng: -122.5136, arrive: { mode: "drive", dur: "15 min" }, tip: "Sunset is a little before 5 pm, so use the daylight." },
      { id: "n27-1", type: "note", time: "Evening", title: "Dinner, then pack", tip: "Pack an overnight bag per family for Tahoe." },
    ],
  },
  {
    id: "d28", date: "2026-12-28", short: "Dec 28", label: "Mon Dec 28", title: "Drive to Lake Tahoe", base: "Tahoe hotel",
    drive: "3.5 to 6 hr",
    items: [
      { id: "s28-1", time: "8:00 am", title: "Leave SF hotel", category: "travel", badges: ["Chains"], lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, approx: true, neighborhood: SF_HOTEL.neighborhood, tip: "Carry chains. Check Caltrans QuickMap and 511.org before leaving." },
      { id: "s28-2", time: "12:30 pm", title: "Arrive in South Lake Tahoe, lunch, check in", category: "nature", badges: ["Snow possible"], neighborhood: "South Lake Tahoe", duration: "2.5 hr", lat: 38.9399, lng: -119.9772, arrive: { mode: "drive", dur: "3.5 to 6 hr", note: "Longer with snow" }, tip: "If chain controls or closures hit, wait rather than push through." },
      { id: "s28-3", time: "3:00 pm", title: "Lakeside walk and dinner near the hotel", category: "nature", neighborhood: "South Lake Tahoe", duration: "3 hr", lat: 38.9345, lng: -119.966, arrive: { mode: "drive", dur: "5 min" } },
    ],
  },
  {
    id: "d29", date: "2026-12-29", short: "Dec 29", label: "Tue Dec 29", title: "Heavenly, then San Jose", base: "San Jose hotel",
    drive: "3.5 to 5 hr",
    items: [
      { id: "s29-1", time: "9:00 am", title: "Heavenly gondola", category: "adventure", badges: ["Weather dependent"], neighborhood: "Heavenly Village", duration: "1.5 hr", lat: 38.9569, lng: -119.9423, tip: "Often closes in wind or low visibility. Skip it if so." },
      { id: "n29-1", type: "note", time: "11:00 am", title: "Leave Tahoe", tip: "Leave by 11 so the mountain drive is in daylight." },
      { id: "s29-2", time: "5:30 pm", title: "San Jose hotel, dinner at Santana Row", category: "food", neighborhood: "Santana Row, San Jose", duration: "evening", lat: 37.3213, lng: -121.9476, arrive: { mode: "drive", dur: "3.5 to 5 hr", note: "More with snow" } },
    ],
  },
  {
    id: "d30", date: "2026-12-30", short: "Dec 30", label: "Wed Dec 30", title: "Monterey and Carmel", base: "San Jose hotel",
    drive: "About 1.25 hr each way",
    items: [
      { id: "s30-1", time: "8:30 am", title: "Leave San Jose hotel", category: "travel", lat: SJ_HOTEL.lat, lng: SJ_HOTEL.lng, approx: true, neighborhood: SJ_HOTEL.neighborhood },
      { id: "s30-2", time: "10:00 am", title: "Monterey Bay Aquarium", category: "museum", badges: ["Timed tickets", "Book ahead", "10 am to 2 pm"], neighborhood: "Cannery Row, Monterey", duration: "4 hr", lat: 36.6183, lng: -121.9018, arrive: { mode: "drive", dur: "1.25 hr" }, ticketUrl: "https://www.montereybayaquarium.org/", tip: "Buy timed tickets online in advance. Adults are about $65." },
      { id: "s30-3", time: "2:30 pm", title: "17-Mile Drive", category: "sights", badges: ["Per-car fee"], neighborhood: "Pebble Beach", duration: "2 hr", lat: 36.5681, lng: -121.9505, arrive: { mode: "drive", dur: "20 min" }, tip: "Check the closing time at the gate." },
      { id: "s30-4", time: "4:30 pm", title: "Carmel-by-the-Sea walk and dinner", category: "food", badges: ["Dinner"], neighborhood: "Carmel", duration: "2.5 hr", lat: 36.5552, lng: -121.9233, arrive: { mode: "drive", dur: "15 min" } },
      { id: "n30-1", type: "note", time: "9:00 pm", title: "Back in San Jose", tip: "About 1.5 hr from Carmel." },
    ],
  },
  {
    id: "d31", date: "2026-12-31", short: "Dec 31", label: "Thu Dec 31", title: "Big Sur and New Year's Eve", base: "San Jose hotel",
    drive: "2 to 2.5 hr each way",
    items: [
      { id: "s31-1", time: "8:00 am", title: "Leave San Jose hotel", category: "travel", badges: ["Check Highway 1"], lat: SJ_HOTEL.lat, lng: SJ_HOTEL.lng, approx: true, neighborhood: SJ_HOTEL.neighborhood, tip: "Check Caltrans QuickMap for Highway 1 the night before." },
      { id: "s31-2", time: "10:00 am", title: "Bixby Creek Bridge", category: "sights", badges: ["Free"], neighborhood: "Big Sur coast", duration: "45 min", lat: 36.3715, lng: -121.9019, arrive: { mode: "drive", dur: "2 to 2.5 hr" }, tip: "Photo pullouts are on the north side of the bridge." },
      { id: "s31-3", time: "11:00 am", title: "Big Sur pullouts and lunch", category: "nature", neighborhood: "Big Sur", duration: "2.5 hr", lat: 36.2704, lng: -121.8081, arrive: { mode: "drive", dur: "40 min" } },
      { id: "n31-1", type: "note", time: "2:00 pm", title: "Drive back to San Jose", tip: "Plan 2.5 to 3 hr. Be off the coast road before dark." },
      { id: "s31-4", time: "7:30 pm", title: "New Year's Eve dinner in San Jose", category: "food", badges: ["Reserve for 16"], neighborhood: "San Jose", duration: "evening", lat: 37.3361, lng: -121.8906, arrive: { mode: "drive", dur: "2.5 to 3 hr" } },
    ],
  },
  {
    id: "d01", date: "2027-01-01", short: "Jan 1", label: "Fri Jan 1", title: "Temple, Napa, back to SF", base: "SF hotel",
    drive: "San Jose to Livermore 45 min, to Napa 1.25 hr, to SF 1.25 hr",
    items: [
      { id: "s01-1", time: "7:30 am", title: "Check out of San Jose hotel", category: "travel", lat: SJ_HOTEL.lat, lng: SJ_HOTEL.lng, approx: true, neighborhood: SJ_HOTEL.neighborhood },
      { id: "s01-2", time: "8:30 am", title: "Shiva temple stop in Livermore", category: "culture", badges: ["Call ahead", "Hours not published"], neighborhood: "Livermore", duration: "45 min", lat: 37.6819, lng: -121.768, approx: true, arrive: { mode: "drive", dur: "45 min" }, tip: "Call (925) 449-6255. Confirm the Shiva Murugan temple's location and hours before choosing." },
      { id: "s01-3", time: "11:00 am", title: "Napa Valley: lunch and one or two wineries", category: "wine", badges: ["Reserve for 16", "Check Jan 1 hours"], neighborhood: "Napa", duration: "5 hr", lat: 38.2995, lng: -122.2833, arrive: { mode: "drive", dur: "1.25 hr" }, tip: "New Year's Day hours may be limited. Confirm and reserve." },
      { id: "s01-4", time: "4:00 pm", title: "Drive to SF and check in", category: "travel", lat: SF_HOTEL.lat, lng: SF_HOTEL.lng, approx: true, neighborhood: SF_HOTEL.neighborhood, arrive: { mode: "drive", dur: "1.25 hr" } },
      { id: "n01-1", type: "note", time: "Cousins", title: "Cousins fly out", tip: "Time to confirm." },
    ],
  },
  {
    id: "d02", date: "2027-01-02", short: "Jan 2", label: "Sat Jan 2", title: "Alcatraz", base: "SF hotel",
    drive: "10 to 40 min",
    items: [
      { id: "s02-1", time: "8:30 am", title: "Alcatraz, your family only", category: "sights", badges: ["Family only", "Book ahead", "Ticket needed"], neighborhood: "Pier 33", duration: "3 hr", lat: 37.8087, lng: -122.4093, ticketUrl: "https://www.alcatrazcitycruises.com/", tip: "Earliest sailing. Closed Dec 25 and Jan 1. Adults from about $47.95." },
      { id: "s02-2", time: "1:00 pm", title: "Muir Woods trail", category: "nature", optional: true, badges: ["Optional", "Parking reservation"], neighborhood: "Mill Valley", duration: "2.5 hr", lat: 37.897, lng: -122.5811, arrive: { mode: "drive", dur: "40 min" }, ticketUrl: "https://gomuirwoods.com/", tip: "Every car needs a parking reservation. Entry is $15 for ages 16 and up.", },
      { id: "s02-3", time: "4:00 pm", title: "Sausalito snack or dinner", category: "food", optional: true, badges: ["Optional"], neighborhood: "Sausalito", duration: "1.5 hr", lat: 37.859, lng: -122.4852, arrive: { mode: "drive", dur: "25 min" } },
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
  ["Dec 26", "Bridge views suffer in rain and fog.", "Keep Sausalito lunch, the wharf, cable car and Chinatown. Redo the bridge stop on Jan 2 if it clears."],
  ["Dec 27", "Cal Academy is indoors. Lands End and the tea garden are not.", "Keep Palace of Fine Arts and Cal Academy. Skip Lands End."],
  ["Dec 28", "Rain in town means snow higher up. Chains are likely.", "Leave by 8 am, carry chains, check Caltrans. If roads close, wait."],
  ["Dec 29", "The gondola often closes for wind or visibility.", "Skip it and leave Tahoe early."],
  ["Dec 30", "The aquarium is indoors. 17-Mile Drive views are weak.", "Do the aquarium, then Carmel shops. Skip the drive if visibility is poor."],
  ["Dec 31", "Highway 1 can close in heavy rain.", "Swap to Winchester Mystery House (indoor) and a long dinner."],
  ["Jan 1", "Tasting rooms and the temple are indoors. The Napa River can flood.", "Keep both, book indoor tours, leave early."],
  ["Jan 2", "Alcatraz can cancel in high wind or fog. Muir Woods gets slippery.", "Keep Alcatraz. Swap Muir Woods for the Exploratorium."],
];
export const RAIN_NOTE = "Pack a hooded rain jacket per person, waterproof shoes, spare socks and a towel in each car. The forecast I could pull ran only through Dec 25, so recheck each night.";

export const BOOKINGS: [string, string, string][] = [
  ["Alcatraz (your family)", "Sat Jan 2", "Closed Dec 25 and Jan 1. Adults from about $47.95. Book only at alcatrazcitycruises.com."],
  ["Monterey Bay Aquarium", "Wed Dec 30", "Timed tickets online, about $65 per adult."],
  ["Cal Academy", "Sun Dec 27", "Open 11 am to 6 pm. Book planetarium shows."],
  ["Napa wineries", "Fri Jan 1", "Reserve for 16. Confirm Jan 1 hours."],
  ["Shiva temple", "Fri Jan 1", "Livermore: (925) 449-6255, hours not published."],
  ["Muir Woods parking", "Sat Jan 2", "Reservation per car at GoMuirWoods.com. Entry $15 for ages 16 and up."],
  ["Big Sur", "Thu Dec 31", "No ticket. Check Caltrans QuickMap."],
  ["Group dinners", "Dec 26, Dec 31", "Reserve a room or two tables of eight."],
  ["Tahoe hotel", "Mon Dec 28", "Check the cancellation policy in case of storms."],
];

export const FOOD: [string, string, string][] = [
  ["Ferry Building Marketplace", "Embarcadero, SF", "Many vendors, so picky eaters each choose."],
  ["Burma Superstar", "Richmond, SF", "Tea leaf salad, many vegetarian dishes. Reserve."],
  ["Golden Boy Pizza", "North Beach, SF", "Cheap square slices kids like."],
  ["Tartine Bakery", "Mission, SF", "Pastries and bread."],
  ["Mitchell's Ice Cream", "Mission, SF", "Ube and mango flavors."],
  ["Dosa", "SF", "South Indian dosas."],
  ["In-N-Out", "Fisherman's Wharf", "Safe pick for the pickiest eater."],
  ["Oxbow Public Market", "Napa", "Food hall for Napa day."],
  ["Gott's Roadside", "St. Helena or Napa", "Burgers and sides."],
  ["Bouchon Bakery", "Yountville", "Quick Napa lunch."],
];
export const FOOD_NOTE = "Hours were not checked for Dec 25 to Jan 1. Call before you go.";

export const EXTRAS: [string, string, string][] = [
  ["Winchester Mystery House", "San Jose", "Open 10 to 4 on weekdays. Good rain backup."],
  ["Painted Ladies and Twin Peaks", "SF", "Quick evening stop."],
  ["Computer History Museum", "Mountain View", "Closed Mon and Tue."],
  ["Stanford campus", "Palo Alto", "Easy walk."],
  ["Tandem paragliding", "Daly City", "About $189 each, weather decides."],
  ["Zip lining", "Felton", "Mount Hermon, about an hour south of San Jose. Confirm winter days."],
  ["Exploratorium", "Pier 15, SF", "Rain-day backup near Alcatraz."],
  ["Tahoe snow play", "Tahoe", "Tubing at the top of the Heavenly gondola, seasonal."],
];

export const TAHOE_TIPS = [
  "Carry chains unless the vehicle has snow tires and four-wheel drive. Check your rental agreement.",
  "The Emerald Bay road can close for days. Use Highway 50 or Interstate 80.",
  "Leave SF by 8 am on Dec 28 and leave Tahoe by 11 am on Dec 29 so the mountain drive is in daylight.",
  "If chain controls or closures hit, wait rather than push through, and call the hotel about late check-in.",
  "Skiing does not fit one night. The Heavenly gondola is the realistic version.",
  "Check Caltrans QuickMap and 511.org before each drive. Each family needs an overnight bag and warm layers.",
];

export const CAR_TIPS = [
  "Name one lead car per day and share live location in a group chat.",
  "Pick a named parking lot as the meeting point for each stop.",
  "Park once per neighborhood and walk. Never leave bags visible in a parked car in San Francisco.",
  "Reserve dinners as two tables of eight where you can.",
  "Pre-book timed tickets in one order so everyone gets the same entry time.",
  "Start early on the long days (Tahoe, Big Sur, Napa) so the drive home is not in the dark.",
];

export const SOURCES: [string, string][] = [
  ["Alcatraz, National Park Service", "https://www.nps.gov/alca/faqs.htm"],
  ["Alcatraz City Cruises FAQ", "https://alcatrazcruises.com/frequently-asked-questions/"],
  ["Muir Woods fees and reservations", "https://www.nps.gov/muwo/planyourvisit/fees.htm"],
  ["California Academy of Sciences hours", "https://calendar.calacademy.org/admission"],
  ["Shiva-Vishnu Temple, Livermore", "https://hindutone.com/temples/usa/california/shiva-vishnu-temple-livermore/"],
  ["Kid-friendly wineries in Napa Valley", "https://www.napavalley.com/blog/kid-friendly-wineries-napa-valley/"],
  ["Napa Valley holiday hours", "https://www.visitnapavalley.com/events/holidays/holiday-hours/"],
];
