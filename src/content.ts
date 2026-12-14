import { wordTopic } from "./vocabulary-topics.ts";
import { expandedWords } from "./word-expansion.ts";
import { additionalWords, legacyWordLevels } from "./vocabulary-data.ts";
import { rareWords } from "./rare-vocabulary.ts";
import type { Lesson, Word } from "./types";
export const interests = [
  "Animals & nature",
  "Imaginary worlds",
  "Art & making",
  "People & history",
  "Science & discovery",
  "Mysteries",
];
export const courses = [
  {
    name: "Primer",
    tag: "A beginning in words",
    description: "Practice sounds, spelling, and simple sentences.",
    color: "sage",
    number: "01",
  },
  {
    name: "Reader",
    tag: "Stories to think about",
    description: "Read short texts and write paragraphs and stories.",
    color: "peach",
    number: "02",
  },
  {
    name: "Vocabulary",
    tag: "Words with connections",
    description: "Study meanings and word roots with spaced review.",
    color: "butter",
    number: "03",
  },
  {
    name: "Cultivator",
    tag: "Ideas of your own",
    description: "Develop essays and creative projects from classic texts.",
    color: "lilac",
    number: "04",
  },
];
export const lessons: Lesson[] = [
  {
    id: "sounds",
    title: "Meet the sounds",
    subtitle: "Listen, notice, and say",
    minutes: 8,
    letters: ["m", "a", "s", "t"],
    instruction:
      "A letter can stand for a sound. With a grown-up, say the first sound in mat. Keep your lips together for /m/. Now try the short /a/ in apple, the /s/ in sun, and the quick /t/ in top.",
    adult:
      "Say the sounds, not the letter names. Stretch /m/ and /s/ without adding “uh.” Model short /a/ as in apple; accents vary. Say /t/ briefly. Say mat slowly, then let the learner blend it. Read directions aloud, but let the learner supply their own response.",
    practice: ["m · a · t → mat", "s · a · t → sat", "a · m → am"],
    prompt:
      "Say mat slowly. What three sounds do you hear? Write the letters, or tell a grown-up what to write.",
    model:
      "m — a — t. I hear /m/ at the beginning, /a/ in the middle, and /t/ at the end.",
    compare:
      "Compare each sound with a letter. Which sound did you notice most easily?",
    checks: ["I tried saying each sound.", "I matched sounds to letters."],
    challenge:
      "Can you hear /m/ at the beginning of a word you know? Say the word and explain where you hear it.",
  },
  {
    id: "blend",
    title: "Make a word",
    subtitle: "Bring the sounds together",
    minutes: 8,
    letters: ["m", "a", "s", "t", "n", "p"],
    instruction:
      "Meet n as in nap and p as in pan. Point to each letter, say its sound, then slide the sounds together. Change one letter and listen to what changes.",
    adult:
      "Model /n/ without “uh” and a brief /p/. Use only the six introduced letters for this practice. After modeling mat, let the learner attempt map and tap. If blending is difficult, return to the sounds together rather than ask the learner to guess from a picture.",
    practice: ["m · a · p → map", "t · a · p → tap", "n · a · p → nap"],
    prompt:
      "Build map with the letter tiles. Change one letter to make tap. Explain what changed. You may tell a grown-up.",
    model:
      "I changed m to t. Map became tap. The middle and last sounds stayed the same.",
    compare:
      "Did your explanation name both the changed sound and something that stayed the same?",
    checks: [
      "I blended the sounds into words.",
      "I explained the change in my own way.",
    ],
    challenge:
      "Start with mat. Change one letter to make another word and explain your change.",
  },
  {
    id: "spell",
    title: "Listen and spell",
    subtitle: "From a sound to a letter",
    minutes: 10,
    letters: ["m", "a", "s", "t", "n", "p", "c", "r"],
    instruction:
      "Meet c as in cat and r as in rat. Say a word, stretch its sounds, then choose a letter for each sound. Try writing the word on paper before typing it here.",
    adult:
      "Use the /k/ sound of c in cat; explain that c can represent other sounds in other words later. Model rat once, then say cat and map without showing their written forms. Cover the practice examples if needed. Dictated answers record sound knowledge, not independent handwriting or spelling.",
    practice: ["c · a · t", "r · a · t", "r · a · n"],
    prompt:
      "Ask a grown-up to say cat and map while you look away from the examples. Write each word. Then tell how you worked out one of them.",
    model:
      "cat; map. I said /k/ /a/ /t/ and matched each sound to a letter to spell cat.",
    compare:
      "Read your spelling aloud. Do your letters represent the sounds you heard? Revise if you want to.",
    checks: [
      "I attempted the spelling before seeing the model.",
      "I checked sounds against my letters.",
    ],
    challenge:
      "Ask for a new word made from these sounds, such as cap or pan. Try it without a model.",
  },
  {
    id: "sentence",
    title: "A thought of your own",
    subtitle: "Build your first sentences",
    minutes: 10,
    letters: ["Sam", "a", "cat", "rat", "sat", "ran"],
    instruction:
      "A sentence tells a whole idea. It begins with a capital letter and can end with a period. Say who your sentence is about, then what happened. The little word a often sounds like “uh” when we speak; practice it with a grown-up.",
    adult:
      "Read the directions. Model the difference between “a cat” and “A cat ran.” Then ask for a different idea. Help with typing or handwriting if needed, but preserve the learner’s wording. Talk about why rearranging the words changes meaning.",
    practice: ["Sam sat.", "A cat ran."],
    prompt:
      "Make a new sentence using the words below, or words you already know. Tell who it is about and what happened.",
    model: "A rat sat. This tells us about a rat and what the rat did.",
    compare:
      "Your sentence can be different. Can someone tell who or what it is about and what happened?",
    checks: [
      "My sentence tells a whole idea.",
      "I checked the beginning and ending.",
    ],
    challenge:
      "Make a second sentence about the same character. How does it connect to the first?",
  },
  {
    id: "read",
    title: "A page from an old reader",
    subtitle: "Read, then tell what you know",
    minutes: 10,
    letters: ["the", "is", "on", "cat", "mat"],
    instruction:
      "Before reading, practice short i as in it and short o as in on. In is, s represents /z/. In the, th works together, and the vowel needs practice. A grown-up can help with these new words. Reread the passage, pointing to the words.",
    adult:
      "This passage introduces patterns beyond the first four sessions; it is supported reading, not an unseen decoding test. Model is, on, and the. Separate the child’s listening comprehension from independent word reading. The question mark invites a question; the final sentence answers it.",
    practice: ["is · on · the"],
    passage:
      "The cat. The mat.\nIs the cat on the mat?\nThe cat is on the mat.",
    source: "https://www.gutenberg.org/cache/epub/14640/pg14640-images.html",
    prompt:
      "Where is the cat? Write a sentence about what you read, or dictate it. Point to the words that helped you.",
    model:
      "The cat is on the mat. The last sentence tells me where the cat is.",
    compare:
      "Did you use something the text actually tells you? It does not tell us the cat’s color or how it feels.",
    checks: [
      "I read the passage, with help if needed.",
      "I pointed to words that support my answer.",
    ],
    challenge:
      "Imagine what the cat might do next. Make a new sentence, and explain that it is your idea rather than something the passage says.",
  },
  {
    id: "story",
    title: "Your small story",
    subtitle: "Make something to keep",
    minutes: 12,
    letters: ["Sam", "a", "cat", "rat", "mat", "sat", "ran"],
    instruction:
      "Choose a character. Say one thing that happens and then another. You can draw first, write on paper, or tell your story to a grown-up. Read your sentences back to see whether they belong together.",
    adult:
      "Invite a story using familiar words; help spell unfamiliar words when needed without replacing the child’s ideas. A learner who needs more sound practice can tell the story orally and keep practicing decoding separately. This unit is a beginning, not evidence that the full Primer course is mastered.",
    practice: [
      "Choose someone.",
      "Make something happen.",
      "Tell what happens next.",
    ],
    prompt:
      "Write or dictate two connected sentences for your own small story. Give your story a title if you like.",
    model:
      "Sam and the cat\nSam sat. A cat ran to Sam.\nMy second sentence brings the cat to the person in my first sentence. The word to can be read with help.",
    compare:
      "What connects your sentences? What detail belongs to your own imagination? Read it to someone and ask what they pictured.",
    checks: [
      "My story has two connected ideas.",
      "I read it back and considered one change.",
    ],
    challenge:
      "Add a drawing or a third sentence that tells what changes. Describe how it adds to your story.",
  },
];
export { books, genres } from "./books.ts";
const dictionary = (word: string) =>
  `https://www.merriam-webster.com/dictionary/${word}`;
const originalWords: Word[] = [
  {
    id: "sprout",
    word: "sprout",
    minGrade: 0,
    maxGrade: 2,
    context: "After a few days in the damp soil, the seed began to sprout.",
    meaning: "To begin growing and put out a new shoot.",
    parts:
      "Sprout is a base word. Sprouts, sprouted, and sprouting belong to its word family.",
    example: "We watched the beans sprout by the window.",
    source: dictionary("sprout"),
  },
  {
    id: "shelter",
    word: "shelter",
    minGrade: 0,
    maxGrade: 2,
    context: "The rabbits found shelter under the thick bushes when it rained.",
    meaning:
      "A place or protection that keeps someone safe from weather or danger.",
    parts:
      "Shelter is a base word here. It can also be a verb: the bushes shelter the rabbits.",
    example: "The old tree gave us shelter from the rain.",
    source: dictionary("shelter"),
  },
  {
    id: "observe",
    word: "observe",
    minGrade: 3,
    maxGrade: 5,
    context:
      "Rather than rush past the nest, Mina stopped to observe the birds.",
    meaning: "To notice or watch carefully.",
    parts:
      "Observe, observer, observant, and observation form a related word family. Compare how their jobs in a sentence differ.",
    example: "I observe the sky each evening and record what changes.",
    source: dictionary("observe"),
  },
  {
    id: "predict",
    word: "predict",
    minGrade: 3,
    maxGrade: 5,
    context:
      "The dark clouds helped us predict that the picnic might end early.",
    meaning: "To say what you think will happen before it happens.",
    parts:
      "Historically, pre- means before and dict comes from a Latin word for saying: saying beforehand.",
    example:
      "I predict that the character will return because she left her notebook behind.",
    source: dictionary("predict"),
  },
  {
    id: "transform",
    word: "transform",
    minGrade: 3,
    maxGrade: 5,
    context:
      "Weeks of patient work began to transform the empty patch into a garden.",
    meaning:
      "To change the form, appearance, or character of something substantially.",
    parts:
      "Trans- can suggest across or change; form concerns shape. The present meaning is broader than a literal change of shape.",
    example: "Revising the ending transformed the mood of my story.",
    source: dictionary("transform"),
  },
  {
    id: "perspective",
    word: "perspective",
    minGrade: 6,
    maxGrade: 12,
    context:
      "Reading the same event from the sister’s perspective changed my interpretation.",
    meaning:
      "A way of seeing or considering something, shaped by a position or experience.",
    parts:
      "Its Latin history involves looking through or seeing clearly; spect is associated with looking. Inspect and spectator are related.",
    example: "The two narrators offer contrasting perspectives on the journey.",
    source: dictionary("perspective"),
  },
  {
    id: "benevolent",
    word: "benevolent",
    minGrade: 6,
    maxGrade: 12,
    context:
      "The apparently benevolent stranger offered help without asking for anything in return.",
    meaning: "Disposed to goodwill or kindness toward others.",
    parts:
      "From Latin elements associated with wishing well: bene, well, and a form of velle, to wish.",
    example:
      "The narrator describes a benevolent act, but questions the giver’s motive.",
    source: dictionary("benevolent"),
  },
  {
    id: "synthesis",
    word: "synthesis",
    minGrade: 6,
    maxGrade: 12,
    context:
      "Her essay offered a synthesis of the two accounts, explaining both their agreement and their differences.",
    meaning: "The bringing together of parts or ideas into a connected whole.",
    parts:
      "Greek elements associated with together and putting: a putting together. Synthesize is the related verb.",
    example:
      "My synthesis connects the letters with the narrator’s later account.",
    source: dictionary("synthesis"),
  },
];
export const words: Word[] = [
  ...originalWords.map((w) => ({ ...w, ...legacyWordLevels[w.id] })),
  ...additionalWords,
  ...rareWords,
  ...expandedWords,
].map((word) => ({ ...word, topic: wordTopic(word) }));
export const phases = [
  {
    title: "Read & notice",
    prompt:
      "Read the passage. Record two details that caught your attention and explain why. Add a question you want to explore.",
    model:
      "A useful note identifies a specific word or action, then explains what it makes you wonder. “The character seems interesting” needs a detail to support it.",
  },
  {
    title: "Follow an idea",
    prompt:
      "Respond to the book’s question below. Make an interpretation, refer to a specific detail, and explain the connection. Could another reader see it differently?",
    model:
      "Try the structure: I think … . The phrase or action … suggests this because … . Another reading could be … . Your interpretation should come from your own reading.",
  },
  {
    title: "Make your response",
    prompt:
      "Create your chosen response. Keep two connections to the text, and make deliberate choices about what you add or change. Describe drawings or performances in words here, or write the piece itself.",
    model:
      "A creative change can still be grounded in a text. Identify what you preserved, what you invented, and why that choice serves your idea.",
  },
  {
    title: "Revise & reflect",
    prompt:
      "Return to your response. Revise one part to make your idea clearer. Save the revised work here, then explain what changed and what your project helped you understand.",
    model:
      "A reflection names a particular change and its effect. For example, explain how revising a description makes a character’s uncertainty clearer. There is no single approved interpretation.",
  },
];
export const formats = [
  {
    id: "story",
    name: "A different point of view",
    description: "Reimagine a moment or image from a different viewpoint.",
    interest: "Imaginary worlds",
  },
  {
    id: "art",
    name: "An illustrated reading",
    description: "Create a visual response with notes explaining your choices.",
    interest: "Art & making",
  },
  {
    id: "essay",
    name: "A short literary essay",
    description:
      "Develop an interpretation with evidence and a considered alternative.",
    interest: "People & history",
  },
  {
    id: "fieldnotes",
    name: "A reader’s field notes",
    description:
      "Trace the setting, details, and changes in a literary field journal.",
    interest: "Animals & nature",
  },
];
export const phaseActivities = [
  [
    {
      name: "A close-reading notebook",
      prompt:
        "Collect two precise details and explain what each makes you notice.",
    },
    {
      name: "An annotated sketch",
      prompt:
        "Sketch the moment on paper. Describe two annotations that connect your drawing to exact details in the passage.",
    },
  ],
  [
    {
      name: "An interpretation paragraph",
      prompt:
        "Develop your answer to the book’s question in a connected paragraph, using evidence.",
    },
    {
      name: "Two readings in conversation",
      prompt:
        "Write a short conversation between two readers who interpret the passage differently. Give each reader a specific detail to discuss.",
    },
  ],
  [
    {
      name: "My chosen creative form",
      prompt: "Use the creative form you selected for this project.",
    },
    {
      name: "A letter in response",
      prompt:
        "Write to a character, speaker, or author about a question the passage raises. Explain two connections to the text.",
    },
  ],
  [
    {
      name: "Revise and explain",
      prompt:
        "Write your revised version, then explain one change and what it accomplishes.",
    },
    {
      name: "Before-and-after comparison",
      prompt:
        "Put a small part of your first attempt beside a revision. Explain how your understanding changed and save the complete revised work.",
    },
  ],
];
