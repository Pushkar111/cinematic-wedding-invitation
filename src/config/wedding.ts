// Fictional sample edition. All values here are public in the browser.
export type Picture = { src: string; alt: string };
export type Venue = { name: string; address: string; mapUrl: string };
export type Celebration = {
  id: string;
  title: string;
  start: string;
  end: string;
  venue: Venue;
  dress: string;
  description: string;
  art: Picture;
  color: string;
};
type Wedding = {
  bride: string;
  groom: string;
  monogram: [string, string];
  families: string;
  message: string;
  date: string;
  timeZone: string;
  city: string;
  language: "en" | "hi" | "gu";
  story: { title: string; memory: string; art: Picture }[];
  events: [Celebration, ...Celebration[]];
  gallery: Picture[];
  music: string;
  motion: "system" | "reduced";
  rsvp: { endpoint: string; deadline: string; maxGuests: number };
  share: { url: string; title: string; description: string; image: string };
  theme: { night: string; ivory: string; gold: string; paper: string };
};
const painting = (name: string, alt: string) => ({
  src: "/artwork/" + name + ".webp",
  alt,
});
const tea = painting(
  "chai",
  "Two cups of chai on a rain-washed windowsill by the lake",
);
const walk = painting(
  "sunset",
  "Two figures beneath a scalloped arch at sunset",
);
const hands = painting(
  "hands",
  "Hands clasped over red silk, with mehendi and gold bangles",
);
const courtyard = painting(
  "palace",
  "Fireworks over a courtyard strung with marigolds",
);
const palace: Venue = {
  name: "Jagmandir Island Palace",
  address: "Lake Pichola, Udaipur, Rajasthan",
  mapUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Jagmandir+Island+Palace+Udaipur",
};
const terrace: Venue = {
  name: "Fateh Prakash Palace",
  address: "City Palace Road, Udaipur, Rajasthan",
  mapUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Taj+Fateh+Prakash+Palace+Udaipur",
};
const vows = "2028-02-18T17:30:00+05:30";
export const wedding: Wedding = {
  bride: "Anaya",
  groom: "Kabir",
  monogram: ["A", "K"],
  families: "The Mehta & Kapoor families",
  message:
    "We’ve saved a place for you by the lake. Come share a meal, dance with our families and be beside us as we make our vows.",
  language: "en",
  date: vows,
  timeZone: "Asia/Kolkata",
  city: "Udaipur, India",
  theme: {
    night: "#06132b",
    ivory: "#fff5df",
    gold: "#f1ca83",
    paper: "#fbf1dc",
  },
  music: "/audio/crossing.mp3",
  motion: "system",
  story: [
    {
      title: "Two cups of chai",
      memory:
        "The rain had stopped an hour ago. Neither of us mentioned it. We ordered another round of chai and watched the boats come in.",
      art: tea,
    },
    {
      title: "The long way home",
      memory:
        "One evening walk became a hundred. Somewhere between the lake steps and the turn for home, we began saying ‘we’.",
      art: walk,
    },
    {
      title: "A quiet yes",
      memory:
        "Back at the same window, with the same two cups, Kabir asked. Anaya said yes before he could finish.",
      art: hands,
    },
  ],
  events: [
    {
      id: "mehendi",
      title: "Mehendi",
      start: "2028-02-17T11:00:00+05:30",
      end: "2028-02-17T14:00:00+05:30",
      venue: terrace,
      dress: "Garden pastels",
      description:
        "Join us on the terrace for henna, a long lunch and songs from both families.",
      art: painting("henna", "Bangles and henna cones on emerald velvet"),
      color: "#23504a",
    },
    {
      id: "sangeet",
      title: "Sangeet",
      start: "2028-02-17T19:00:00+05:30",
      end: "2028-02-17T23:00:00+05:30",
      venue: terrace,
      dress: "Jewel tones",
      description:
        "Our families have been rehearsing in secret. Come cheer them on and stay for the dancing.",
      art: painting("music", "A dholak and lantern beneath the evening sky"),
      color: "#44274b",
    },
    {
      id: "wedding",
      title: "Wedding",
      start: vows,
      end: "2028-02-18T19:30:00+05:30",
      venue: palace,
      dress: "Traditional festive attire",
      description:
        "As the sun dips behind the Aravallis, we’ll take our vows beneath a canopy of roses.",
      art: painting("vows", "A rose-covered mandap beside the lake"),
      color: "#782632",
    },
    {
      id: "reception",
      title: "Reception",
      start: "2028-02-18T20:00:00+05:30",
      end: "2028-02-18T23:30:00+05:30",
      venue: palace,
      dress: "Evening wear",
      description:
        "A lakeside dinner under the lights, followed by our first dance as newlyweds.",
      art: courtyard,
      color: "#172949",
    },
  ],
  gallery: [
    painting("lane", "Anaya and Kabir in a lane filled with bougainvillea"),
    painting("lotus", "Lamps drift between the pink lotus flowers at dusk"),
    painting(
      "letter",
      "A letter sealed with a flower next to a camera and teacup",
    ),
    painting("dance", "A dance on a terrace above the city lights"),
  ],
  rsvp: {
    endpoint: process.env.NEXT_PUBLIC_RSVP_ENDPOINT || "",
    maxGuests: 5,
    deadline: "15 January 2028",
  },
  share: {
    url: process.env.NEXT_PUBLIC_INVITATION_URL || "",
    title: "Anaya & Kabir | A wedding in Udaipur",
    description: "Join us by Lake Pichola on 18 February 2028.",
    image: "/artwork/share.jpg",
  },
};

const chapters = {
  en: {
    wedding: "The wedding of",
    open: "Open invitation",
    skip: "Skip intro",
    story: "Our story",
    events: "Celebrations",
    gallery: "Our gallery",
    love: "With love,",
    back: "Back to the lake",
    map: "Directions",
    dress: "Dress code",
  },
  hi: {
    wedding: "शुभ विवाह",
    open: "निमंत्रण खोलें",
    skip: "कार्यक्रम देखें",
    story: "हमारी कहानी",
    events: "विवाह उत्सव",
    gallery: "हमारी यादें",
    love: "सप्रेम,",
    back: "झील पर लौटें",
    map: "रास्ता देखें",
    dress: "परिधान",
  },
  gu: {
    wedding: "શુભ લગ્ન",
    open: "આમંત્રણ ખોલો",
    skip: "કાર્યક્રમ જુઓ",
    story: "અમારી વાર્તા",
    events: "લગ્નોત્સવ",
    gallery: "અમારી યાદો",
    love: "સ્નેહસહ,",
    back: "સરોવર પર પાછા જાઓ",
    map: "રસ્તો જુઓ",
    dress: "પહેરવેશ",
  },
};
export const labels = chapters[wedding.language];

export function localDate(
  iso: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
) {
  return new Intl.DateTimeFormat(
    wedding.language === "en" ? "en-IN" : wedding.language,
    { ...options, timeZone: wedding.timeZone },
  ).format(new Date(iso));
}
