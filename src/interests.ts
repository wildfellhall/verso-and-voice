import type { Book, Profile } from "./types";
export const interestGroups = [
  {
    name: "Animals & nature",
    topics: [
      "Forest animals",
      "Pets",
      "Birds",
      "Oceans & rivers",
      "Gardens & plants",
      "Wildlife observation",
    ],
  },
  {
    name: "Imaginary worlds",
    topics: [
      "Magic",
      "Fairy tales",
      "Myths & legends",
      "Talking animals",
      "Secret places",
      "Time travel",
    ],
  },
  {
    name: "People & history",
    topics: [
      "Friendship",
      "Family & home",
      "School & growing up",
      "History & society",
      "Fairness & freedom",
      "Leadership & ambition",
    ],
  },
  {
    name: "Science & discovery",
    topics: [
      "Inventions & machines",
      "Exploration & maps",
      "Journeys & survival",
      "Scientific questions",
      "Space & astronomy",
      "Weather & seasons",
    ],
  },
  {
    name: "Art & making",
    topics: [
      "Art & drawing",
      "Poetry & wordplay",
      "Theater & dialogue",
      "Storytelling",
      "Music",
      "Humor",
    ],
  },
  {
    name: "Mysteries",
    topics: [
      "Detectives",
      "Clues & puzzles",
      "Secrets & identity",
      "Unexpected twists",
      "Difficult choices",
      "Gothic & suspense",
    ],
  },
  {
    name: "Philosophy & ideas",
    topics: [
      "Philosophy & ethics",
      "Justice & moral choices",
      "Knowledge & doubt",
      "Self & identity",
      "Utopias & imagined societies",
      "Technology & humanity",
    ],
  },
  {
    name: "Politics & society",
    topics: [
      "Power & authority",
      "Liberty & rights",
      "Law & citizenship",
      "Revolution & reform",
      "Equality & education",
      "Empire & colonialism",
    ],
  },
  {
    name: "Satire & criticism",
    topics: [
      "Satire & irony",
      "Unreliable narrators",
      "Social class",
      "Language & persuasion",
      "Tradition & change",
      "Public opinion",
    ],
  },
];
export const specificInterests = interestGroups.flatMap((g) => g.topics);
const tags: Record<string, string[]> = {};
function tag(ids: string, topics: string[]) {
  for (const id of ids.split(" ")) tags[id] = [...(tags[id] ?? []), ...topics];
}
tag(
  "peter benjamin nutkin tom-kitten jemima tailor jeremy tiggy moppet timmy aesop willows jungle",
  ["Talking animals"],
);
tag("peter benjamin nutkin timmy jungle burgess-animals", ["Forest animals"]);
tag("tom-kitten moppet black-beauty call-wild white-fang", ["Pets"]);
tag("jemima burgess-birds happy-prince phoenix", ["Birds"]);
tag(
  "jeremy willows moby-dick crusoe treasure kidnapped gulliver odyssey burgess-animals",
  ["Oceans & rivers"],
);
tag("garden anne verses heidi walden", ["Gardens & plants"]);
tag("burgess-birds burgess-animals walden white-fang", [
  "Wildlife observation",
]);
tag(
  "alice looking-glass oz five-children phoenix amulet enchanted-castle light-princess princess-goblin peter-pan tempest midsummer",
  ["Magic"],
);
tag(
  "blue-fairy andersen light-princess princess-goblin north-wind happy-prince velveteen",
  ["Fairy tales"],
);
tag("wonder-book odyssey iliad midsummer tempest", ["Myths & legends"]);
tag("garden princess-goblin enchanted-castle journey-earth northanger", [
  "Secret places",
]);
tag("time-machine amulet", ["Time travel"]);
tag(
  "willows anne railway heidi little-men eight-cousins betsy alice happy-prince velveteen oz peter-pan",
  ["Friendship"],
);
tag(
  "women little-men eight-cousins rebecca little-princess garden betsy heidi railway pollyanna copperfield silas timmy",
  ["Family & home"],
);
tag(
  "anne betsy little-men little-princess rebecca tom-sawyer daddy-long-legs",
  ["School & growing up"],
);
tag(
  "douglass prince-pauper huck-finn crusoe kidnapped two-cities scarlet innocence oliver copperfield amulet walden civil-disobedience",
  ["History & society"],
);
tag(
  "douglass huck-finn prince-pauper civil-disobedience two-cities oliver tempest julius",
  ["Fairness & freedom"],
);
tag("julius macbeth hamlet iliad frankenstein moby-dick", [
  "Leadership & ambition",
]);
tag("time-machine war-worlds journey-earth around-world railway frankenstein", [
  "Inventions & machines",
]);
tag(
  "around-world journey-earth lost-world treasure kidnapped crusoe gulliver odyssey",
  ["Exploration & maps"],
);
tag(
  "crusoe kidnapped treasure around-world journey-earth call-wild white-fang odyssey",
  ["Journeys & survival"],
);
tag(
  "frankenstein jekyll time-machine journey-earth lost-world burgess-birds burgess-animals walden",
  ["Scientific questions"],
);
tag("war-worlds", ["Space & astronomy"]);
tag("heidi north-wind verses shropshire north-boston walden call-wild", [
  "Weather & seasons",
]);
tag("dorian women little-princess rebecca tailor", ["Art & drawing"]);
tag(
  "verses dickinson nonsense songs-innocence north-boston sonnets shropshire alice looking-glass",
  ["Poetry & wordplay"],
);
tag("hamlet macbeth tempest midsummer twelfth julius earnest much-ado", [
  "Theater & dialogue",
]);
tag(
  "women rebecca anne little-princess treasure-seekers enchanted-castle alice little-men",
  ["Storytelling"],
);
tag("twelfth little-men", ["Music"]);
tag(
  "alice looking-glass nonsense earnest twelfth midsummer treasure-seekers tom-sawyer gulliver",
  ["Humor"],
);
tag("holmes treasure-seekers", ["Detectives"]);
tag("holmes treasure-seekers jekyll northanger garden", ["Clues & puzzles"]);
tag("jekyll prince-pauper twelfth earnest daddy-long-legs great-expectations", [
  "Secrets & identity",
]);
tag("holmes jekyll northanger great-expectations alice", ["Unexpected twists"]);
tag(
  "huck-finn hamlet julius macbeth frankenstein jane-eyre sense persuasion scarlet light-princess",
  ["Difficult choices"],
);
tag(
  "frankenstein dorian walden civil-disobedience gulliver hamlet aesop dickinson",
  ["Philosophy & ethics"],
);
tag("pride emma sense persuasion northanger innocence", [
  "Family & home",
  "Difficult choices",
]);
tag("pride emma northanger much-ado", ["Humor", "Secrets & identity"]);
tag("pinocchio pollyanna christmas-carol", [
  "Difficult choices",
  "Family & home",
]);
tag("pinocchio", ["Magic", "Journeys & survival"]);
tag("wuthering", [
  "Family & home",
  "Secrets & identity",
  "Weather & seasons",
  "Difficult choices",
]);
tag(
  "gulliver northanger earnest pride twelfth alice looking-glass happy-prince",
  ["Satire & irony"],
);
tag("gulliver julius macbeth hamlet prince-pauper civil-disobedience tempest", [
  "Power & authority",
]);
tag("civil-disobedience douglass huck-finn jane-eyre walden", [
  "Liberty & rights",
]);
tag("civil-disobedience julius tempest gulliver scarlet", [
  "Law & citizenship",
]);
tag("civil-disobedience douglass", ["Revolution & reform"]);
tag("douglass jane-eyre little-princess little-men", ["Equality & education"]);
tag("crusoe tempest gulliver jungle heart-darkness", ["Empire & colonialism"]);
tag("frankenstein jekyll northanger wuthering jane-eyre scarlet", [
  "Gothic & suspense",
]);
tag("gulliver frankenstein jekyll time-machine", ["Technology & humanity"]);
tag("gulliver time-machine alice looking-glass", [
  "Utopias & imagined societies",
]);
tag("holmes hamlet northanger gulliver frankenstein", ["Knowledge & doubt"]);
tag("aesop huck-finn frankenstein hamlet merchant-venice scarlet", [
  "Justice & moral choices",
]);
tag("alice looking-glass jekyll frankenstein jane-eyre", ["Self & identity"]);
tag("gulliver frankenstein great-expectations wuthering", [
  "Unreliable narrators",
]);
tag("pride emma persuasion earnest great-expectations prince-pauper", [
  "Social class",
]);
tag("julius earnest gulliver civil-disobedience douglass", [
  "Language & persuasion",
]);
tag("walden persuasion emma northanger", ["Tradition & change"]);
tag("julius pride scarlet gulliver earnest", ["Public opinion"]);
export const topicsFor = (book: Book) => [
  ...new Set([...(tags[book.id] ?? []), ...(book.topics ?? [])]),
];
export const matchedInterests = (book: Book, profile: Profile | null) =>
  topicsFor(book).filter((t) => profile?.interests.includes(t));
export function recommendationScore(book: Book, profile: Profile | null) {
  if (!profile) return 0;
  return (
    matchedInterests(book, profile).length * 4 +
    book.interests.filter((t) => profile.interests.includes(t)).length +
    Number(book.course === profile.course)
  );
}
export const readingSkills = [
  "Retelling",
  "Inference",
  "Language & poetry",
  "Argument",
  "Synthesis",
  "Creative writing",
];
export function skillsFor(book: Book) {
  return [
    "Inference",
    "Synthesis",
    "Creative writing",
    ...([
      "Stories",
      "Novels",
      "Fables",
      "Myths",
      "Satire",
      "Gothic fiction",
    ].includes(book.genre)
      ? ["Retelling"]
      : []),
    ...(["Poetry", "Plays"].includes(book.genre) ||
    ["alice", "looking-glass", "walden"].includes(book.id)
      ? ["Language & poetry"]
      : []),
    ...(book.course === "Cultivator" || book.genre === "Fables"
      ? ["Argument"]
      : []),
  ];
}
