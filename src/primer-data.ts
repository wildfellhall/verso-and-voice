import type { PrimerLesson } from "./course-types";
// Original cumulative instruction, informed by IES foundational-reading guidance.
// Whole-word audio anchors are used deliberately: ordinary TTS is not a phoneme model.
const rows: Omit<PrimerLesson, "id" | "extension">[] = [
  {
    section: "Sounds and short words",
    title: "First sounds: m, a, s, t",
    focus: "Match four sounds to print",
    newLetters: ["m", "a", "s", "t"],
    instruction:
      "Listen to mat. Close your lips and hum its first sound. That is the sound for m. Open your mouth for the first sound in apple: short a. Let air hiss for the first sound in sun: s. Tap your tongue behind your top teeth for the quick first sound in top: t. Keep that last sound short; do not add “uh.” Point to each letter as you make its sound.",
    oral: "Listen to mat. Say it slowly. Move a counter for each sound you hear. Then bring the sounds together again.",
    oralModel:
      "Mat has three sounds. The letters m, a, and t each show one. Say the sounds, then slide them together: mat.",
    model: ["am", "mat", "sat"],
    spell: ["mat", "am"],
    transfer: ["at", "Sam"],
    chain: ["mat", "sat"],
    passage: "Sam sat.",
    supportedWords: [],
    question: "Who sat? Say the name, then point to it.",
    compose:
      "Build a sentence that tells who sat. Choose Sam or a name you know. A name starts with a capital.",
  },
  {
    section: "Sounds and short words",
    title: "Change the first sound",
    focus: "n and p; blend and segment",
    newLetters: ["n", "p"],
    instruction:
      "Listen to nap. For n, touch your tongue behind your top teeth and hum through your nose. For p, close your lips, then let out a little puff. Say map, then tap. Only the first sound changes. Read the whole word after each change.",
    oral: "Say pan slowly. Tap once for each sound. Say pan again without stretching it.",
    oralModel:
      "Pan has three sounds, shown by p, a, and n. The last sound is the same as the first sound in nap.",
    model: ["nap", "pan", "map"],
    spell: ["nap", "map"],
    transfer: ["pat", "man"],
    chain: ["map", "tap", "tan", "pan"],
    passage: "Sam sat. Pam sat.",
    supportedWords: [],
    question: "How many people sat? Point to both names.",
    compose:
      "Make a sentence about Pam. Then change the name and read your new sentence.",
  },
  {
    section: "Sounds and short words",
    title: "Hear the middle",
    focus: "Short i and f",
    newLetters: ["i", "f"],
    instruction:
      "Listen to it. Its first sound is short i. Compare sat and sit: the middle changes. For f, put your top teeth gently on your lower lip and blow, as at the start of fan. Keep your voice quiet for that sound.",
    oral: "Say fin. Tap its sounds. Now say fan. Which sound changed?",
    oralModel:
      "Fin and fan have the same first and last sounds. Their middle sounds differ: short i in fin, short a in fan.",
    model: ["sit", "fit", "fan"],
    spell: ["sit", "fan"],
    transfer: ["pit", "tin"],
    chain: ["sat", "sit", "fit", "fin"],
    passage: "Sam sat. Tim sat. Tim taps.",
    supportedWords: [],
    question: "Who taps? What did both people do?",
    compose: "Make a sentence about Tim. Use sat, taps, or a verb you know.",
  },
  {
    section: "Sounds and short words",
    title: "Quick consonants",
    focus: "d and hard c",
    newLetters: ["d", "c"],
    instruction:
      "Listen to dad. Make its first sound with a quick tongue tap and your voice. Listen to cat. Here c has the same sound as the start of kite. These are quick sounds; avoid adding another vowel. Say each sound in cat, then blend.",
    oral: "Say cat. Change its first sound to the first sound in mat. What word do you make?",
    oralModel:
      "Changing the first sound of cat to the first sound of mat makes mat. The middle and end stay the same.",
    model: ["dad", "cat", "can"],
    spell: ["cat", "dad"],
    transfer: ["dim", "dip"],
    chain: ["cat", "mat", "map", "cap"],
    passage: "A cat sat. A cat can nap.",
    supportedWords: ["a"],
    question: "What can the cat do? Which words tell you?",
    compose:
      "Make a different sentence beginning A cat. You can use sat, naps, or taps.",
  },
  {
    section: "Sounds and short words",
    title: "Another short vowel",
    focus: "r and short o",
    newLetters: ["r", "o"],
    instruction:
      "Listen to rat. For r, pull your tongue back slightly without touching the roof of your mouth. Listen to on for short o. Compare pat and pot. Use the sound in your own accent; do not change the letters when your accent changes.",
    oral: "Say pot, then pat. Tap three sounds for each. Which position changes?",
    oralModel: "Only the middle sound changes. P and t stay in their places.",
    model: ["rat", "on", "cot"],
    spell: ["rat", "cot"],
    transfer: ["rim", "rod"],
    chain: ["cat", "cot", "pot", "pat"],
    passage: "A rat ran. A cat sat on a mat.",
    supportedWords: ["a"],
    question: "Which animal moved? Which animal stayed on the mat?",
    compose:
      "Tell where a cat sat. Then read your sentence to see whether it gives a place.",
  },
  {
    section: "Sounds and short words",
    title: "Hear every sound",
    focus: "g and h",
    newLetters: ["g", "h"],
    instruction:
      "Listen to gap. Start the sound at the back of your mouth with your voice. Here g has the sound in goat. For h, gently breathe out, as at the start of hat. Read each letter, including the last one; do not guess a word from its first letter.",
    oral: "Say hot. Replace the first sound with the first sound in got. Say the new word.",
    oralModel: "Hot becomes got. The vowel and the final sound stay the same.",
    model: ["hat", "got", "gap"],
    spell: ["hat", "got"],
    transfer: ["hog", "tag"],
    chain: ["hat", "hot", "got", "gap"],
    passage: "A hog ran. A cat hid. Sam had a hat.",
    supportedWords: ["a"],
    question: "Which animal hid? Does the text say why?",
    compose:
      "Write one thing the text tells you. Say an idea of your own separately.",
  },
  {
    section: "Sounds and short words",
    title: "Short u and b",
    focus: "Distinguish short vowels",
    newLetters: ["u", "b"],
    instruction:
      "Listen to up for short u. Compare cap, cop, and cup. For b, close your lips and let your voice start as you open them. Compare bat and pat. Your mouth begins in the same place, but your voice works differently.",
    oral: "Say bug slowly and tap the sounds. Now change the last sound to the last sound in bun.",
    oralModel:
      "Bug becomes bun. The last sound changes; the first two stay the same.",
    model: ["up", "bun", "bug"],
    spell: ["bun", "bug"],
    transfer: ["bus", "rub"],
    chain: ["bat", "but", "bun", "sun"],
    passage: "A bug hid in a cup. Sam got a bun.",
    supportedWords: ["a"],
    question: "Where did the bug hide? Which thing did Sam get?",
    compose: "Make a sentence about a bug or a bun. Give the reader an action.",
  },
  {
    section: "Sounds and short words",
    title: "All five short vowels",
    focus: "Short e and l",
    newLetters: ["e", "l"],
    instruction:
      "Listen to egg for short e. Compare pin and pen. For l, touch your tongue behind your top teeth and let your voice continue, as at the start of lip. Blend from left to right; then check that the word you said matches every letter.",
    oral: "Say lip, lap, and log. Which first sound stays the same?",
    oralModel:
      "All three begin with the sound shown by l. Their other sounds change.",
    model: ["leg", "lip", "pen"],
    spell: ["pen", "leg"],
    transfer: ["hen", "lap"],
    chain: ["pin", "pen", "pet", "let"],
    passage: "A hen sat in a pen. A bug hid on a log. Ben had a red cup.",
    supportedWords: ["a"],
    question: "Where are the hen and bug? Are they in the same place?",
    compose:
      "Write a sentence with a place. Try in or on to connect the action to its place.",
  },
  {
    section: "Sounds and short words",
    title: "One sound, two letters",
    focus: "k and ck",
    newLetters: ["k", "ck"],
    instruction:
      "Listen to kit. K has the same sound as c in cat. In back, c and k work together to spell one sound. After a short vowel at the end of these short words, we often use ck. Count sounds and letters separately.",
    oral: "Say back and tap the sounds. Does the ending need two taps?",
    oralModel:
      "Back has three sounds but four letters. The letters c and k work together at the end.",
    model: ["kit", "back", "sick"],
    spell: ["back", "sick"],
    transfer: ["sock", "duck"],
    chain: ["back", "pack", "pick", "sick"],
    passage: "A duck sat on a rock. A hen ran back. Nick had a red sock.",
    supportedWords: ["a"],
    question:
      "What did the hen do? Find the word that tells you its direction.",
    compose:
      "Write about something coming back. Use a name or an animal and a complete action.",
  },
  {
    section: "Sounds and short words",
    title: "New beginnings",
    focus: "w and j",
    newLetters: ["w", "j"],
    instruction:
      "Listen to wet. Round your lips, then open them into the vowel. Listen to jam for j: begin with your tongue behind the ridge above your teeth, then release with your voice. These beginnings change a word: wet and jet have different first sounds.",
    oral: "Say jam. Change its first sound to the first sound in Sam.",
    oralModel:
      "Jam becomes Sam. Both have the same short vowel and final sound.",
    model: ["wet", "jam", "jet"],
    spell: ["wet", "jam"],
    transfer: ["win", "jog"],
    chain: ["wet", "jet", "pet", "pen"],
    passage: "Jen got wet. Jen ran back. A hen sat in a pen.",
    supportedWords: ["a"],
    question:
      "What happened before Jen ran back? Does the text tell you how she got wet?",
    compose: "Write two sentences: something happens, then someone acts.",
  },
  {
    section: "Sounds and short words",
    title: "Voice and breath",
    focus: "v and consonant y",
    newLetters: ["v", "y"],
    instruction:
      "Listen to van. Put your top teeth on your lower lip and use your voice. Compare fan: the mouth position is similar, but f has only air. Listen to yes for y at the start of a word. Y can do other jobs later.",
    oral: "Say fan, then van. Touch your throat gently. Which first sound uses your voice?",
    oralModel:
      "V in van uses your voice. F in fan uses air without the same vibration.",
    model: ["van", "yes", "yet"],
    spell: ["van", "yes"],
    transfer: ["yak", "yam"],
    chain: ["fan", "van", "vat", "vet"],
    passage: "A vet had a van. A cat sat in it. Can a cat sit in a van? Yes!",
    supportedWords: ["a"],
    question: "What does it stand for in the second sentence?",
    compose: "Write a question with Can. Then write an answer that fits it.",
  },
  {
    section: "Sounds and short words",
    title: "Finish the alphabet patterns",
    focus: "z, x, qu",
    newLetters: ["z", "x", "q", "qu"],
    instruction:
      "Listen to zip. Z is the voiced partner of s: let your voice buzz. At the end of box, x usually represents two sounds, like the end of backs. In quit, q and u work together for the two sounds at the start of quick. A letter does not always equal one sound.",
    oral: "Say box slowly. Listen carefully at the end. How many sounds do you hear?",
    oralModel:
      "Box has four sounds. X spells the last two. There are only three letters.",
    model: ["zip", "box", "quit"],
    spell: ["zip", "box"],
    transfer: ["quiz", "wax"],
    chain: ["zip", "zap", "tap", "tax"],
    passage: "A fox hid in a box. Max had a quiz. Can Max quit? Not yet.",
    supportedWords: ["a"],
    question:
      "What does the text say about the fox? Which question concerns Max?",
    compose:
      "Make two connected sentences about a fox and a box. Change the action from the passage.",
  },
  {
    section: "Sounds and short words",
    title: "Mix the short vowels",
    focus: "Cumulative reading and spelling",
    newLetters: [],
    instruction:
      "Cover the word. Listen, say it, stretch it, and spell it. Read your spelling back. Check the middle sound as well as the first and last. When you read a sentence, reread smoothly after you work out its words.",
    oral: "Say pin, pen, pan, and pun. Keep the first and last sounds; change only the middle.",
    oralModel:
      "Each word begins with p and ends with n. The vowel changes the word.",
    model: ["bed", "pig", "mug"],
    spell: ["red", "pig"],
    transfer: ["cut", "hot"],
    chain: ["pin", "pen", "pan", "pun"],
    passage:
      "A red hen hid in a pen. A big pig sat in mud. A cat had a nap on a mat.",
    supportedWords: ["a"],
    question:
      "Tell one detail about each animal. Do not add a detail the text does not give.",
    compose:
      "Write two sentences about one animal. Keep both sentences about the same animal.",
  },
  {
    section: "Letter teams and blends",
    title: "Double letters",
    focus: "ff, ll, ss, zz",
    newLetters: ["ff", "ll", "ss", "zz"],
    instruction:
      "In hill, the two l letters spell one sound. Short words often double f, l, s, or z after a short vowel. Listen to buzz. Count its sounds, then inspect its four letters. A doubled ending is not said twice.",
    oral: "Say hill and tap its sounds. Count the letters separately.",
    oralModel:
      "Hill has three sounds and four letters. The final ll spells one sound.",
    model: ["hill", "puff", "mess"],
    spell: ["hill", "puff"],
    transfer: ["miss", "buzz"],
    chain: ["hill", "fill", "fell", "tell"],
    passage: "Jill sat on a hill. A gust hit Jill. Jill fell in soft mud.",
    supportedWords: ["a", "soft"],
    question:
      "Which event happened just before Jill fell? Does that prove the gust caused the fall?",
    compose:
      "Write two connected sentences. Use then to show order if you want.",
  },
  {
    section: "Letter teams and blends",
    title: "A quiet letter team",
    focus: "sh",
    newLetters: ["sh"],
    instruction:
      "Listen to ship. Push your lips slightly forward and let air flow quietly. The letters s and h together spell that first sound. Do not say an s sound and then an h sound when sh is a team.",
    oral: "Say shop. Change its last sound to the last sound in shot.",
    oralModel:
      "Shop becomes shot. Sh stays together and spells one sound in each word.",
    model: ["ship", "shop", "fish"],
    spell: ["ship", "fish"],
    transfer: ["wish", "mash"],
    chain: ["ship", "shop", "shot", "shut"],
    passage: "A fish hid. A ship had a red flag. Josh sat on a rock.",
    supportedWords: ["a", "flag"],
    question: "What can you tell about the ship? What cannot you tell?",
    compose:
      "Make a sentence about the fish and a sentence about a possible next event.",
  },
  {
    section: "Letter teams and blends",
    title: "Another sound team",
    focus: "ch",
    newLetters: ["ch"],
    instruction:
      "Listen to chin. Begin behind your top teeth and release a quick burst of air. C and h work together for this sound. Compare ship and chip: the vowel and final sound stay the same.",
    oral: "Say chin. Replace its first sound with the first sound in shin.",
    oralModel:
      "Chin becomes shin. Each first sound is written with two letters.",
    model: ["chin", "chip", "chop"],
    spell: ["chin", "chip"],
    transfer: ["much", "chum"],
    chain: ["chip", "ship", "shop", "chop"],
    passage: "Chip had a fish. Chip set it in a dish. A cat had a wish.",
    supportedWords: ["a"],
    question:
      "What might the cat want? Which detail supports your idea, and what is still a guess?",
    compose:
      "Write a sentence about what the cat might do. Mark it as your own idea.",
  },
  {
    section: "Letter teams and blends",
    title: "Two sounds for th",
    focus: "Voiced and unvoiced th",
    newLetters: ["th"],
    instruction:
      "Place your tongue gently between your teeth and let air pass, as in thin. Now add your voice, as in this. Both sounds can be spelled th. Practice the before reading: its vowel often sounds relaxed, and the word can sound different when stressed.",
    oral: "Say thin and this. Touch your throat gently. Which beginning uses your voice?",
    oralModel:
      "This begins with voiced th. Thin begins with unvoiced th. Both have three sounds.",
    model: ["thin", "this", "that"],
    spell: ["thin", "that"],
    transfer: ["thud", "them"],
    chain: ["thin", "shin", "ship", "chip"],
    passage:
      "The cat sat with Beth. Beth had a thin book. The cat hit the book with its chin.",
    supportedWords: ["the", "book"],
    question: "Who had the book? How did the cat touch it?",
    compose:
      "Write one sentence with with. Explain what your added phrase tells the reader.",
  },
  {
    section: "Letter teams and blends",
    title: "Endings you can hear",
    focus: "ng and nk",
    newLetters: ["ng", "nk"],
    instruction:
      "Listen to sing. Its last sound is made at the back of your mouth while air goes through your nose. N and g spell that one sound. In sink, you hear that sound followed by the quick sound of k. Count carefully.",
    oral: "Say sing, then sink. What happens at the end of sink?",
    oralModel:
      "Sing has three sounds. Sink has four: it adds the k sound after the nasal sound.",
    model: ["sing", "ring", "sink"],
    spell: ["ring", "sink"],
    transfer: ["song", "bank"],
    chain: ["sing", "ring", "rang", "rank"],
    passage: "The ring sank. Beth sat on the bank. Can Beth get the ring?",
    supportedWords: ["the"],
    question: "What problem does Beth have? Does the passage solve it?",
    compose:
      "Write an ending for Beth. Keep it possible in the setting and explain that it is your ending.",
  },
  {
    section: "Letter teams and blends",
    title: "Keep both beginning sounds",
    focus: "s blends",
    newLetters: ["st", "sp", "sn", "sm", "sk"],
    instruction:
      "Listen to stop. S and t each keep their own sound. Slide through both before the vowel. Compare sip and skip. A blend adds a sound; it does not replace two sounds with one as sh does.",
    oral: "Say sip, then skip. Which sound was added, and where?",
    oralModel:
      "Skip adds the k sound after s. Sip has three sounds; skip has four.",
    model: ["stop", "spin", "snap"],
    spell: ["stop", "spin"],
    transfer: ["step", "skid"],
    chain: ["sip", "skip", "skin", "spin"],
    passage:
      "Stan can skip. Stan can spin. Stan hit a step and sat. The spin had to stop.",
    supportedWords: ["the", "to"],
    question: "Why might Stan stop? Which event supports your explanation?",
    compose:
      "Write two sentences using a cause and a result. Read every consonant in your blends.",
  },
  {
    section: "Letter teams and blends",
    title: "Blends with l",
    focus: "bl, cl, fl, gl, pl, sl",
    newLetters: ["bl", "cl", "fl", "gl", "pl", "sl"],
    instruction:
      "Listen to clap. Keep both c and l sounds. A blend may have two letters at the start while a digraph such as sh has one sound. Say clap slowly, then read it smoothly.",
    oral: "Say lap. Add the first sound of cat at the beginning. What is your new word?",
    oralModel: "Adding that sound makes clap. There are four sounds.",
    model: ["clap", "flag", "slip"],
    spell: ["clap", "flag"],
    transfer: ["slid", "glad"],
    chain: ["lap", "clap", "clan", "plan"],
    passage:
      "Glen had a plan. Glen set a flag on the hill. The flag fell flat.",
    supportedWords: ["the", "a"],
    question:
      "What went wrong with Glen’s plan? What would you need to know to fix it?",
    compose:
      "Give Glen a new action in two sentences. Use one word that begins with a blend.",
  },
  {
    section: "Letter teams and blends",
    title: "Blends with r",
    focus: "br, cr, dr, fr, gr, pr, tr",
    newLetters: ["br", "cr", "dr", "fr", "gr", "pr", "tr"],
    instruction:
      "Listen to frog. Keep f and r before the vowel. Some blends sound different in different accents. Use your normal speech, but check that every letter of the written blend is present.",
    oral: "Say rug. Add the first sound of drum before it. Say the new word.",
    oralModel: "Rug becomes drug. One sound was added at the start.",
    model: ["frog", "drip", "grab"],
    spell: ["frog", "drip"],
    transfer: ["grin", "crab"],
    chain: ["rip", "drip", "trip", "trap"],
    passage: "A frog sat on a log. A drop hit the frog. The frog sprang off.",
    supportedWords: ["the", "sprang"],
    question:
      "Which event could explain the frog’s movement? What other explanation could fit?",
    compose: "Write a three-event story about the frog. Make the order clear.",
  },
  {
    section: "Letter teams and blends",
    title: "Read to the last sound",
    focus: "Final blends and cumulative check",
    newLetters: ["nd", "nt", "mp", "ft", "st", "sk", "lp"],
    instruction:
      "Listen to tent. Do not lose the last t. Say a word slowly when spelling; when reading, check the end before deciding which word it is. Compare ten and tent.",
    oral: "Say ten, then tent. What did the final sound add?",
    oralModel: "Tent has a final t after n. The added sound changes the word.",
    model: ["tent", "lamp", "gift"],
    spell: ["tent", "lamp"],
    transfer: ["nest", "help"],
    chain: ["ten", "tent", "sent", "send"],
    passage:
      "A lamp lit the tent. A moth hit the lamp. Ben bent the flap back, and the moth went past him.",
    supportedWords: ["the"],
    question: "How might opening the flap help the moth? Use two details.",
    compose:
      "Write a short problem and solution. Check all the sounds at the ends of your words.",
  },
  {
    section: "Vowels and word parts",
    title: "A vowel changes",
    focus: "a–consonant–e",
    newLetters: ["a_e"],
    instruction:
      "Read cap, then cape. In cape, the final e is silent and a says its long sound, like its name. The pattern has exceptions, so read the whole word and check meaning. Compare the number of letters with the number of sounds.",
    oral: "Say cap, then cape. Which sound changed? Did you add a spoken e?",
    oralModel:
      "The middle vowel changed. Cape still has three sounds. Its final e is not a separate sound.",
    model: ["cape", "made", "late"],
    spell: ["cape", "made"],
    transfer: ["game", "safe"],
    chain: ["cap", "cape", "tape", "tame"],
    passage:
      "Kate made a cake. A cat sat by the cake. Kate set the cake in a safe spot.",
    supportedWords: ["the", "by"],
    question:
      "Why might Kate move the cake? What can you infer without pretending it is certain?",
    compose: "Write about an object being moved. Give a reason using because.",
  },
  {
    section: "Vowels and word parts",
    title: "Short i, long i",
    focus: "i–consonant–e",
    newLetters: ["i_e"],
    instruction:
      "Read pin, then pine. The final silent e helps mark the long i. Keep the middle vowel in mind while spelling. Compare kit and kite, then read both in sentences.",
    oral: "Say kit and kite. Tap the sounds in each.",
    oralModel:
      "Both have three sounds. The vowel changes; the silent e changes the spelling pattern.",
    model: ["kite", "pine", "ride"],
    spell: ["kite", "ride"],
    transfer: ["line", "time"],
    chain: ["pin", "pine", "fine", "five"],
    passage:
      "Mike had a kite. The line hit a pine. Mike had to tug the line to get the kite back.",
    supportedWords: ["the", "to"],
    question: "What caused the difficulty? What action helped?",
    compose:
      "Explain Mike’s problem and solution in your own two or three sentences.",
  },
  {
    section: "Vowels and word parts",
    title: "More silent-e words",
    focus: "o–e and u–e",
    newLetters: ["o_e", "u_e"],
    instruction:
      "Compare hop and hope. Final e can mark long o. In cube, long u sounds like the word you at the beginning; in flute, it sounds like the vowel in food. Listen to the whole word before spelling.",
    oral: "Say hop, then hope. Did the beginning or ending consonant change?",
    oralModel:
      "The consonants stay the same; the vowel changes. Both have three sounds.",
    model: ["home", "hope", "cube"],
    spell: ["home", "cube"],
    transfer: ["note", "flute"],
    chain: ["hop", "hope", "rope", "robe"],
    passage:
      "Rose left a note at home. The note had a code. Mike read the code and came to the gate.",
    supportedWords: ["the", "to", "read"],
    question:
      "How did the note help Mike? Which detail is missing about the code?",
    compose:
      "Write a note that tells someone where to go and why. Check that it can be understood.",
  },
  {
    section: "Vowels and word parts",
    title: "Long e teams",
    focus: "ee and ea",
    newLetters: ["ee", "ea"],
    instruction:
      "Listen to seed and leaf. Ee and ea can both spell long e. These spellings need word knowledge: a sound alone cannot tell you which team a word uses. Study, cover, spell, and compare. Ea has other pronunciations in words such as bread.",
    oral: "Say seed, then feed. Replace only the first sound.",
    oralModel: "The first sound changes, but the long e and final d remain.",
    model: ["seed", "leaf", "green"],
    spell: ["seed", "leaf"],
    transfer: ["team", "deep"],
    chain: ["seed", "feed", "feet", "meet"],
    passage:
      "A seed fell by a stream. A green leaf hid it. A sheep came to feed by the stream.",
    supportedWords: ["the", "by", "to"],
    question:
      "What could happen to the seed? Separate what happened from your prediction.",
    compose:
      "Write a prediction and explain which detail made you think of it.",
  },
  {
    section: "Vowels and word parts",
    title: "Long a teams",
    focus: "ai and ay",
    newLetters: ["ai", "ay"],
    instruction:
      "Listen to rain and day. Ai often appears inside a word; ay often ends a word or syllable. This is a useful pattern, not a rule with no exceptions. Compare the spelling after your first attempt.",
    oral: "Say rain. Change its last sound to the last sound in rail.",
    oralModel: "Rain becomes rail. The vowel stays long a.",
    model: ["rain", "day", "train"],
    spell: ["rain", "day"],
    transfer: ["mail", "play"],
    chain: ["rain", "rail", "tail", "sail"],
    passage:
      "Rain fell all day. A snail hid by the rail. May made a small shade to keep the rain off.",
    supportedWords: ["all", "small", "the", "to", "by"],
    question:
      "How did May respond to the rain? What could her action tell you about her?",
    compose: "Write a character inference with a detail that supports it.",
  },
  {
    section: "Vowels and word parts",
    title: "Long o teams",
    focus: "oa and ow",
    newLetters: ["oa", "ow"],
    instruction:
      "Listen to boat and snow. Oa often occurs inside a word; ow can spell long o at the end. Ow also has another sound in cow, which comes later. Use context to check a word after decoding, not to skip its letters.",
    oral: "Say boat. Change its first sound to the first sound in goat.",
    oralModel: "Boat becomes goat. The long o and final t stay.",
    model: ["boat", "snow", "road"],
    spell: ["boat", "snow"],
    transfer: ["grow", "soap"],
    chain: ["boat", "goat", "coat", "coal"],
    passage:
      "Snow fell on the road. Joan put on a coat. A goat stood by the gate and ate hay.",
    supportedWords: ["the", "put", "stood", "by"],
    question:
      "Which details tell you about the weather? Which one is strongest?",
    compose:
      "Describe weather through two concrete details without naming the weather in your first sentence.",
  },
  {
    section: "Vowels and word parts",
    title: "Vowels beside r",
    focus: "ar",
    newLetters: ["ar"],
    instruction:
      "Listen to car and park. The vowel changes beside r. Treat ar as a pattern when reading and spelling, and use the pronunciation of your own accent. Read the word in a phrase after working it out.",
    oral: "Say park. Remove the last sound. What remains?",
    oralModel:
      "Removing the k sound from park leaves par, a word used in golf.",
    model: ["car", "park", "star"],
    spell: ["park", "star"],
    transfer: ["farm", "dark"],
    chain: ["car", "cart", "part", "park"],
    passage:
      "A star shone above the farm. Mark shut the gate. In the dark, a small shape ran past the barn.",
    supportedWords: ["the", "above", "small"],
    question: "What does Mark see? What does the text leave unknown?",
    compose:
      "Write two sentences that create a mystery without telling the answer.",
  },
  {
    section: "Vowels and word parts",
    title: "Another r pattern",
    focus: "or",
    newLetters: ["or"],
    instruction:
      "Listen to corn and fork. Or commonly spells this vowel-plus-r pattern. Some words, such as word, behave differently. Learn a word’s pronunciation and check its spelling rather than forcing every word into one rule.",
    oral: "Say corn. Replace its last sound with the last sound in cord.",
    oralModel: "Corn becomes cord. Only the final consonant changes.",
    model: ["corn", "fork", "storm"],
    spell: ["corn", "fork"],
    transfer: ["horn", "short"],
    chain: ["corn", "cord", "ford", "form"],
    passage:
      "A storm came to the farm. Mark put corn in the barn. The goat came in before the storm hit.",
    supportedWords: ["the", "to", "put", "before"],
    question:
      "Which action prepared for the storm? Explain how the sequence matters.",
    compose:
      "Write instructions for preparing for rain. Put the steps in an order that works.",
  },
  {
    section: "Vowels and word parts",
    title: "One sound, several spellings",
    focus: "er, ir, ur",
    newLetters: ["er", "ir", "ur"],
    instruction:
      "Listen to her, bird, and turn. In many US accents these vowel patterns sound alike. You cannot hear which spelling a word uses; connect its meaning to its written form, cover it, and retrieve it.",
    oral: "Say bird, then burn. Which consonants differ?",
    oralModel:
      "The beginning b stays. The ending changes, and the similar vowel sound uses a different spelling.",
    model: ["her", "bird", "turn"],
    spell: ["bird", "turn"],
    transfer: ["fern", "shirt"],
    chain: ["bird", "birth", "burn", "turn"],
    passage:
      "A bird sat on a fern. Her wing hurt. Mark put a dish of water near the fern and stood back.",
    supportedWords: ["the", "put", "of", "water", "near", "stood"],
    question:
      "What might standing back allow the bird to do? Keep your inference tied to the action.",
    compose:
      "Explain how to help without crowding. Use a concrete action and its purpose.",
  },
  {
    section: "Vowels and word parts",
    title: "Two sounds for oo",
    focus: "oo in moon and book",
    newLetters: ["oo"],
    instruction:
      "Listen to moon and book. The same letters can spell different vowel sounds. Read the whole sentence to check which known word fits, then inspect every letter. Practice each group separately before mixing them.",
    oral: "Say moon and spoon. What was added at the beginning?",
    oralModel:
      "Spoon begins with a blend instead of m. The vowel and final sound match moon.",
    model: ["moon", "book", "food"],
    spell: ["moon", "book"],
    transfer: ["stool", "foot"],
    chain: ["moon", "soon", "spoon"],
    passage:
      "The moon shone on the pool. A frog took one look and jumped in. Its foot sent a small splash into the dark.",
    supportedWords: ["the", "one", "jumped", "small", "into"],
    question:
      "Which details help you picture the setting? Which detail shows movement?",
    compose:
      "Describe a place in two sentences, then add an action that changes it.",
  },
  {
    section: "Vowels and word parts",
    title: "A moving vowel",
    focus: "ou and ow",
    newLetters: ["ou"],
    instruction:
      "Listen to cloud and cow. Your mouth moves during the vowel. Ou often appears inside these words; ow can appear at the end. Compare snow and cow to see that ow has more than one pronunciation.",
    oral: "Say cow. Add the last sound of loud to make a new word.",
    oralModel:
      "Cow plus the d sound makes cowed. The spelling changes when that ending is written.",
    model: ["cloud", "cow", "shout"],
    spell: ["cloud", "cow"],
    transfer: ["round", "town"],
    chain: ["out", "shout", "spout"],
    passage:
      "A dark cloud hung above the town. A cow ran down the road. Jo gave a shout and shut the farm gate.",
    supportedWords: ["the", "above"],
    question:
      "How might Jo’s two actions be connected? Which connection is still uncertain?",
    compose:
      "Write a cause-and-effect paragraph with three sentences. Avoid claiming more than the text shows.",
  },
  {
    section: "Vowels and word parts",
    title: "Another moving vowel",
    focus: "oi and oy",
    newLetters: ["oi", "oy"],
    instruction:
      "Listen to coin and toy. Oi often appears inside a word; oy often appears at the end. Look at the position and the whole word. Read, cover, spell, and check both spellings.",
    oral: "Say toy. Change its first sound to the first sound in boy.",
    oralModel: "Toy becomes boy. The vowel sound remains the same.",
    model: ["coin", "toy", "point"],
    spell: ["coin", "toy"],
    transfer: ["join", "soil"],
    chain: ["toy", "boy", "joy"],
    passage:
      "Roy found a coin by the tree. He could buy a toy, but the coin was not his. He took it to the shop.",
    supportedWords: [
      "the",
      "by",
      "tree",
      "he",
      "could",
      "buy",
      "was",
      "his",
      "to",
    ],
    question:
      "What choice does Roy face? Explain what his action might suggest, without inventing an ending.",
    compose:
      "Write a short ending in which someone makes a choice. Give a reason for the choice.",
  },
  {
    section: "Vowels and word parts",
    title: "Endings that change meaning",
    focus: "Plural s and es",
    newLetters: ["es"],
    instruction:
      "Compare cat and cats, then dish and dishes. An ending can mean more than one. Listen: s can sound like the end of cats or the end of dogs; es adds a syllable in dishes. Keep the base word when spelling these examples.",
    oral: "Say dish, then dishes. Clap the syllables in each.",
    oralModel:
      "Dish has one syllable. Dishes has two; the ending adds a syllable and means more than one.",
    model: ["cats", "dogs", "dishes"],
    spell: ["dishes", "dogs"],
    transfer: ["shops", "buses"],
    chain: ["box", "boxes"],
    passage:
      "The shop had boxes of shells. Two girls put the shells in dishes. They left space for people to look.",
    supportedWords: [
      "the",
      "of",
      "two",
      "girls",
      "put",
      "they",
      "space",
      "for",
      "people",
    ],
    question:
      "Why might leaving space help? Use the arrangement in your explanation.",
    compose:
      "Write a description with at least two plural nouns. Check whether each needs s or es.",
  },
  {
    section: "Vowels and word parts",
    title: "Actions across time",
    focus: "ed and ing; base changes",
    newLetters: ["ed", "ing"],
    instruction:
      "Compare jump, jumped, and jumping. Ed can sound different in jumped, filled, and landed, but it keeps its spelling. For making, drop the final silent e. For running, double n after the short vowel. Study each base before adding an ending.",
    oral: "Say jumped, filled, and landed. Which one adds a syllable to its base?",
    oralModel:
      "Landed adds a syllable. Jumped ends with a t sound; filled ends with a d sound. All use ed.",
    model: ["jumped", "making", "running"],
    spell: ["jumped", "making"],
    transfer: ["landed", "hummed"],
    chain: ["hop", "hopped", "hopping"],
    passage:
      "The rain had stopped. Jo was making a boat. She tested it in a puddle, then changed the shape of its sail.",
    supportedWords: ["the", "was", "she", "tested", "changed", "shape", "of"],
    question:
      "What makes Jo’s work a test rather than just play? What would you ask her next?",
    compose:
      "Describe something you tried and changed. Use past-tense verbs accurately.",
  },
  {
    section: "Vowels and word parts",
    title: "Read a longer word",
    focus: "Closed syllables",
    newLetters: [],
    instruction:
      "A longer word can contain chunks you already know. In rabbit, read rab, then bit, then blend them. Each written syllable ends with a consonant and usually has a short vowel. Say the real word naturally after blending.",
    oral: "Say rabbit. Clap its syllables, then say the whole word smoothly.",
    oralModel:
      "Rabbit has two syllables. Clapping syllables is different from tapping all of its separate sounds.",
    model: ["rabbit", "sunset", "picnic"],
    spell: ["rabbit", "sunset"],
    transfer: ["napkin", "basket"],
    chain: ["sun", "sunset"],
    passage:
      "At sunset, a rabbit ran past the picnic basket. A napkin fell from the top. Jo picked it up and kept the path clear.",
    supportedWords: ["the", "from", "picked", "clear"],
    question:
      "Retell the events in order. Which detail helps you locate the scene in time?",
    compose:
      "Write a four-sentence scene with a setting, an event, a response, and an ending.",
  },
  {
    section: "Vowels and word parts",
    title: "An unstressed ending",
    focus: "Consonant–le",
    newLetters: ["le"],
    instruction:
      "Listen to table and little. The last syllable is not stressed. In these words, consonant plus le forms the final syllable. Compare the long first vowel in table with the short one in little. Use spelling and pronunciation together.",
    oral: "Say little. Clap its syllables. Which syllable do you say more strongly?",
    oralModel:
      "Little has two syllables. The first receives the stronger stress.",
    model: ["table", "little", "candle"],
    spell: ["table", "little"],
    transfer: ["puddle", "apple"],
    chain: ["candle", "handle"],
    passage:
      "A little candle stood on the table. Its light made a circle on the wall. Outside that circle, the room looked very different.",
    supportedWords: [
      "a",
      "stood",
      "light",
      "circle",
      "wall",
      "outside",
      "room",
      "looked",
      "very",
      "different",
      "the",
    ],
    question:
      "How does the light change the room? Explain what you know and what you imagine.",
    compose:
      "Describe one place in light and darkness. Make your details show the difference.",
  },
  {
    section: "Vowels and word parts",
    title: "Small parts, new meanings",
    focus: "un and re",
    newLetters: [],
    instruction:
      "Read pack, then unpack and repack. Un can mean reverse an action; re can mean again. First find the familiar base, then check what the added part does. Not every word starting with these letters contains a prefix.",
    oral: "Say repack. Clap its syllables. What does re add to the meaning?",
    oralModel:
      "Repack has two syllables and means pack again. Removing re leaves the base pack.",
    model: ["unpack", "repack", "unsafe"],
    spell: ["unpack", "repack"],
    transfer: ["unzip", "refill"],
    chain: ["pack", "unpack", "repack"],
    passage:
      "Jo unpacked the basket, then repacked it. The glass jar was unsafe beside the stone. She wrapped the jar and tried again.",
    supportedWords: [
      "the",
      "glass",
      "jar",
      "was",
      "beside",
      "stone",
      "she",
      "wrapped",
      "tried",
      "again",
    ],
    question: "Why did Jo repack? Which change made a difference?",
    compose:
      "Explain a revision you made. Use a before-and-after structure and one word with a meaningful prefix.",
  },
  {
    section: "Vowels and word parts",
    title: "Read, explain, and write",
    focus: "Cumulative transfer to a paragraph",
    newLetters: [],
    instruction:
      "Work out unfamiliar words in parts. Reread the paragraph smoothly, then explain what happened and why. When writing, say your sentence, spell by sounds and known patterns, read it back, and revise one detail. Use the audio after your own reading attempt when you need it.",
    oral: "Say sunlight. Name the two familiar words inside it. Explain how both parts help with meaning.",
    oralModel:
      "Sun and light form sunlight. Word parts help with reading, spelling, and meaning together.",
    model: ["sunlight", "unpack", "replay"],
    spell: ["sunlight", "replay"],
    transfer: ["sunset", "repaint"],
    chain: ["play", "replay", "replayed"],
    passage:
      "Jo made a small paper boat and set it in a stream. It tipped beside a stone. She took it out, folded its sides again, and tried a second time. The boat floated past the stone. Jo wrote down what she had changed.",
    supportedWords: [
      "small",
      "paper",
      "the",
      "stream",
      "tipped",
      "beside",
      "she",
      "took",
      "folded",
      "sides",
      "again",
      "tried",
      "second",
      "floated",
      "wrote",
      "what",
      "changed",
    ],
    question:
      "What did Jo learn from the first test? Give two details to support your explanation.",
    compose:
      "Write your own four- or five-sentence account of trying, noticing, and revising. End with what the character learns.",
  },
];
const openingSteps: Record<number, string[]> = {
  0: [
    "Listen to mat. Close your lips and hum its first sound. The letter m shows that sound. Try it, then point to m.",
    "Listen to apple. Open your mouth for its first sound: short a. The letter a can show that sound. Try it, then point to a.",
    "Listen to sun. Let air hiss for its first sound. The letter s shows that sound. Try it, then point to s.",
    "Listen to top. Tap your tongue behind your top teeth for its quick first sound. The letter t shows that sound. Keep it short; do not add “uh.”",
  ],
  1: [
    "Listen to nap. Touch your tongue behind your top teeth and hum through your nose for the first sound. The letter n shows that sound.",
    "Listen to pan. Close your lips, then let out a little puff for the first sound. The letter p shows that sound. Compare map and tap: only the first sound changes.",
  ],
  2: [
    "Listen to it. Its first sound is short i. Compare sat and sit: the middle changes.",
    "Listen to fan. Put your top teeth gently on your lower lip and blow for its first sound. The letter f shows that sound. Keep your voice quiet.",
  ],
  3: [
    "Listen to dad. Make its first sound with a quick tongue tap and your voice. The letter d shows that sound.",
    "Listen to cat. Here c has the same sound as the start of kite. Keep the sound quick; do not add a vowel. Say each sound in cat, then blend.",
  ],
  4: [
    "Listen to rat. For its first sound, pull your tongue back slightly without touching the roof of your mouth. The letter r shows that sound.",
    "Listen to on for short o. Compare pat and pot. Use your own accent; the written vowel changes the word.",
  ],
  5: [
    "Listen to gap. Start its first sound at the back of your mouth with your voice. Here g has the sound in goat.",
    "Listen to hat. Gently breathe out for its first sound. The letter h shows it. Read all the letters before deciding on the word.",
  ],
  6: [
    "Listen to up for short u. Compare cap, cop, and cup. The middle sound changes.",
    "Listen to bat. Close your lips and let your voice start as you open them. The letter b shows its first sound. Compare bat and pat.",
  ],
  7: [
    "Listen to egg for short e. Compare pin and pen. Look at the letter in the middle.",
    "Listen to lip. Touch your tongue behind your top teeth and let your voice continue for its first sound. The letter l shows that sound.",
  ],
};
export const primerLessons: PrimerLesson[] = rows.map((row, i) => ({
  ...row,
  instructionSteps: openingSteps[i] ?? [row.instruction],
  id: `p-${String(i + 1).padStart(2, "0")}`,
  extension: `Use ${row.transfer.join(" and ")} in a new sentence or short explanation. Say how the spelling pattern works, then try writing it without a model.`,
}));
export const primerLetters = (index: number) =>
  [
    ...new Set(
      primerLessons
        .slice(0, index + 1)
        .flatMap((l) => l.newLetters)
        .join("")
        .replaceAll("_", "")
        .split(""),
    ),
  ].sort();
