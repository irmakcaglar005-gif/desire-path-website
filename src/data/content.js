// All site copy that repeats or lives in lists. Edit here to update the pages.

export const TEAMS = [
  { key: "w", letter: "W", name: "Website", text: "Designs and builds this site — the public home of our research, people and play." },
  { key: "s", letter: "S", name: "Social Media", text: "Shares stories from the table and grows the community on and off campus." },
  { key: "r", letter: "R", name: "Research", text: "Codes qualitative data, reviews literature and drafts grant proposals." },
  { key: "g", letter: "G", name: "Game Design", text: "Turns findings into cards, scenarios and archetypes for analog and digital play." },
];

export const PHASES = [
  ["Phase 1", "Grants & metrics", "Secure external funding and build a mixed-methods evaluation framework with clear feedback loops."],
  ["Phase 2", "Multi-cohort expansion", "Test the framework across universities, high schools and varied cultural contexts."],
  ["Phase 3", "Digital deployment", "Turn the analog cards, traits and scenario triggers into an accessible digital platform."],
];

export const DECKS = [
  ["subway", "Subway", "Crowded cars, blocked doors, delays and strangers on the platform."],
  ["apartment", "Apartment", "Roommates, landlords, neighbors and the cost of a place to live."],
  ["campus", "Campus", "Classes, study spots, group projects and finding your people at NYU."],
  ["career", "Career", "Bosses, recommendation letters, deadlines and side hustles."],
  ["sociability", "Sociability", "Friends, dates, plans and the pressure to fit in."],
  ["resource", "Resource", "Wild cards such as a subway map, health insurance or Broadway tickets. Use one in your story to double your points."],
];

export const STEPS = [
  ["#1F5FAD", "01", "Move", "Roll and move around the board. The color of the space you land on decides which deck you draw from."],
  ["#C2410C", "02", "Draw", "Read the card out loud: a real scenario set in an NYC neighborhood, like Union Square or Williamsburg."],
  ["#E0A800", "03", "Respond", "Pick Fight, Flee, Fawn, Freeze or Flop. The card tells you which traits go up or down."],
  ["#2E7D4F", "04", "Reflect", "The table talks: would you do the same thing in real life? Play a Resource card in your story to double your points."],
];

export const ZONES = [
  ["subway", "Subway", "Commutes, crowds, delays and strangers. Sensory and systemic stress."],
  ["apartment", "Apartment", "Roommates, landlords and neighbors. Home is where the boundaries get tested."],
  ["career", "Career", "Bosses, deadlines, letters and side hustles. Pressure to perform."],
  ["campus", "Campus", "Classes, libraries and group projects. Finding your place at NYU."],
  ["sociability", "Sociability", "Friends, dates and nights out. The pull to fit in or stay home."],
];

export const CORNERS = [
  ["01 · Top left", "Start", "Everyone begins here with their character sheet and trait points. Roll to see who goes first.", "#B2CDF0"],
  ["02 · Top right", "Power Up", "A good day in the city. Raise one of your traits.", "#8CDC8C"],
  ["03 · Bottom right", "Switch", "Swap something: a trait, a card or your place on the board with another player.", "#F0C85A"],
  ["04 · Bottom left", "Power Down", "A rough day. Lower one of your traits, then keep walking.", "#AA2828"],
];

export const INSTRUCTORS = [
  ["AG", "Ashwin Goutham Gopi", "Adjunct Instructor · NYU Tandon", "ag3167@nyu.edu"],
  ["BJ", "Bertha Jimenez", "Industry Assistant Professor · NYU Tandon", "btj213@nyu.edu"],
];

// Add a member photo by putting the file in public/img/people/ and setting photo: "img/people/name.jpg"
export const PEOPLE = [
  { key: "website", name: "Website", color: "#2E7D4F", lead: "Led by Irmak Caglar", members: [
    { initials: "IC", name: "Irmak Caglar", major: "Computer Science · Tandon", year: "3rd Year", role: "★ Website lead", isLead: true },
    { initials: "HH", name: "Hyewon Hong", major: "Integrated Digital Media · Tandon", year: "Graduate", role: "Website" },
    { initials: "JS", name: "Jerry Shen", major: "Mathematics · Tandon", year: "3rd Year", role: "Website" },
    { initials: "LB", name: "Lalit Barmecha", major: "Computer Science · Tandon", year: "3rd Year", role: "Website" },
  ]},
  { key: "game", name: "Game Design", color: "#E0A800", lead: "Led by Daniel Chung", members: [
    { initials: "DC", name: "Daniel Chung", major: "Business & Technology Mgmt. · Tandon", year: "4th Year", role: "★ Game design lead", isLead: true },
    { initials: "MV", name: "Milka Vincentiya", major: "Urban Data Science · Tandon", year: "Graduate", role: "Game design" },
    { initials: "AJ", name: "Aimee Jiang", major: "Management of Technology · Tandon", year: "Graduate", role: "Game design" },
    { initials: "TS", name: "Tanvi Singh", major: "Integrated Digital Media · Tandon", year: "Graduate", role: "Game design" },
  ]},
  { key: "data", name: "Data Collection", color: "#1F5FAD", lead: "Led by Sydney Weng", members: [
    { initials: "SW", name: "Sydney Weng", major: "Economics & Mathematics · CAS", year: "4th Year", role: "★ Data collection lead", isLead: true },
    { initials: "ES", name: "Eline Son", major: "CS & Data Science · CAS", year: "4th Year", role: "Data collection" },
    { initials: "SI", name: "Sam Izmaylov", major: "Computer Engineering · Tandon", year: "1st Year", role: "Data collection" },
    { initials: "IM", name: "Ian Mangukia", major: "Business & Technology Mgmt. · Tandon", year: "2nd Year", role: "Data collection" },
    { initials: "AM", name: "Amira Malak", major: "Computer Science · CAS", year: "3rd Year", role: "Data collection" },
  ]},
  { key: "social", name: "Social Media & Marketing", color: "#C2410C", lead: "3 members", members: [
    { initials: "FJ", name: "Fred Jin", major: "Management of Technology · Tandon", year: "Graduate", role: "Social media" },
    { initials: "AA", name: "Aisha Azeem", major: "CS & Mathematics · CAS", year: "2nd Year", role: "Social media" },
    { initials: "AP", name: "Ashley Peralta", major: "Economics & Data Science · CAS", year: "3rd Year", role: "Social media" },
  ]},
];

export const TREASURER = { initials: "ZZ", name: "Zoey Zhang", major: "Computer Science · Tandon", year: "4th Year", role: "★ Treasurer", color: "#16161A" };

export const QUOTES = [
  ["“I kept noticing that my in-game choices were sometimes more idealistic than what I’d actually do… Desire Path helped me see that gap.”", "Kayla, 21"],
  ["“Watching my teammates navigate the exact same card choice revealed an incredibly wide spectrum of personal safety definitions.”", "Jack, 20"],
  ["“After hearing stories from my fellow classmates, I found more similarities, and I started to walk out of my comfort zone.”", "Catherine & Ava, 22"],
];
