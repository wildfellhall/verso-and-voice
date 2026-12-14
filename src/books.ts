import type { Book } from "./types";
import { expandedBooks } from "./expanded-books.ts";
import learningBooks from "./learning-books.json" with { type: "json" };

import ideasBooks from "./ideas-books.json" with { type: "json" };
import ideasOverrides from "./ideas-book-overrides.json" with { type: "json" };
import balancedBooks from "./balanced-books.json" with { type: "json" };

export const genres = [
  "Novels",
  "Stories",
  "Poetry",
  "Fables",
  "Myths",
  "Plays",
  "Memoir",
  "Nature writing",
  "Essays",
  "Satire",
  "Philosophy",
  "Political writing",
  "Gothic fiction",
] as const;

const originalBooks: Book[] = [
  {
    id: "peter",
    genre: "Stories",
    title: "The Tale of Peter Rabbit",
    author: "Beatrix Potter",
    year: "1902",
    minGrade: 1,
    course: "Reader",
    color: "sage",
    motif: "sprig",
    interests: ["Animals & nature", "Art & making"],
    description:
      "A small rabbit, a forbidden garden, and choices with consequences.",
    note: "A short illustrated story. The full text mentions a parent’s death and includes a frightening chase; read with an adult if helpful.",
    excerpt:
      "Once upon a time there were four little Rabbits, and their names were—\nFlopsy, Mopsy, Cotton-tail, and Peter.\nThey lived with their Mother in a sand-bank, underneath the root of a very big fir-tree.",
    source: "https://www.gutenberg.org/cache/epub/14838/pg14838-images.html",
    location: "Opening; names set on one line",
    question:
      "How does the description of the rabbits’ home help you picture their world? Point to one detail.",
  },
  {
    id: "alice",
    genre: "Novels",
    title: "Alice’s Adventures in Wonderland",
    author: "Lewis Carroll",
    year: "1865",
    minGrade: 3,
    course: "Reader",
    color: "lilac",
    motif: "flower",
    interests: ["Imaginary worlds", "Mysteries"],
    description:
      "Language, logic, and familiar rules become wonderfully uncertain.",
    note: "Includes absurd threats and unsettling transformations. The language benefits from shared reading.",
    excerpt:
      "“Do cats eat bats? Do cats eat bats?” and sometimes, “Do bats eat cats?” for, you see, as she couldn’t answer either question, it didn’t much matter which way she put it.",
    source: "https://www.gutenberg.org/cache/epub/11/pg11-images.html",
    location: "Chapter I, excerpt from Alice’s fall",
    question:
      "What changes when Alice reverses cats and bats? Why might the narrator say the order does not matter to her?",
  },
  {
    id: "willows",
    genre: "Novels",
    title: "The Wind in the Willows",
    author: "Kenneth Grahame",
    year: "1908",
    minGrade: 3,
    course: "Reader",
    color: "butter",
    motif: "branch",
    interests: ["Animals & nature", "Imaginary worlds"],
    description:
      "Follow friendship, adventure, and belonging along the riverbank.",
    note: "Rich vocabulary and long sentences invite supported reading. Later chapters include danger, class attitudes, and a mythological episode.",
    excerpt:
      "Then the two animals stood and regarded each other cautiously.\n“Hullo, Mole!” said the Water Rat.\n“Hullo, Rat!” said the Mole.\n“Would you like to come over?” enquired the Rat presently.",
    source: "https://www.gutenberg.org/cache/epub/289/pg289-images.html",
    location: "Chapter I, The River Bank",
    question:
      "What changes between the cautious looks and Rat’s invitation? Explain what you infer about the beginning of this friendship.",
  },
  {
    id: "garden",
    genre: "Novels",
    title: "The Secret Garden",
    author: "Frances Hodgson Burnett",
    year: "1911",
    minGrade: 5,
    course: "Cultivator",
    color: "sage",
    motif: "flower",
    interests: ["Animals & nature", "Mysteries", "Art & making"],
    description:
      "A hidden place invites questions about care, change, and belonging.",
    note: "The full novel contains bereavement, colonial and racist attitudes, and dated ideas about disability. Examine those critically with adult support.",
    excerpt:
      "It was the sweetest, most mysterious-looking place anyone could imagine. The high walls which shut it in were covered with the leafless stems of climbing roses which were so thick that they were matted together.",
    source: "https://www.gutenberg.org/cache/epub/113/pg113-images.html",
    location: "Chapter IX, The Strangest House Anyone Ever Lived In",
    question:
      "How can the garden seem both inviting and shut away? Examine two details and explain the tension.",
  },
  {
    id: "women",
    genre: "Novels",
    title: "Little Women",
    author: "Louisa May Alcott",
    year: "1868–69",
    minGrade: 6,
    course: "Cultivator",
    color: "peach",
    motif: "sprig",
    interests: ["People & history", "Art & making"],
    description:
      "Four sisters pursue work, art, family, and different ideas of a good life.",
    note: "Includes religious references, illness, death, and historical gender expectations. Projects approach these as literary and historical material.",
    excerpt:
      "“Hush! It won’t come to anything, I dare say, but I couldn’t rest till I had tried, and I said nothing about it because I didn’t want anyone else to be disappointed.”",
    source: "https://www.gutenberg.org/cache/epub/514/pg514-images.html",
    location: "Chapter XIV, Secrets; Jo on submitting her stories",
    question:
      "How do Jo’s words reveal both hope and hesitation? Develop an interpretation supported by the language.",
  },
  {
    id: "frankenstein",
    genre: "Novels",
    title: "Frankenstein",
    author: "Mary Shelley",
    year: "1818 · revised 1831",
    minGrade: 9,
    course: "Cultivator",
    color: "lilac",
    motif: "branch",
    interests: ["Science & discovery", "Imaginary worlds", "People & history"],
    description:
      "Ambition and responsibility meet in a story told through competing voices.",
    note: "For older learners: violence, death, isolation, and ethical conflict. Uses Gutenberg’s 24-chapter text; consult the linked edition when comparing versions.",
    excerpt:
      "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday, and my first task is to assure my dear sister of my welfare and increasing confidence in the success of my undertaking.",
    source: "https://www.gutenberg.org/cache/epub/84/pg84-images.html",
    location: "Letter 1, Walton to Mrs. Saville",
    question:
      "How does Walton try to reassure his sister? What uncertainty remains despite his confidence?",
  },
];

const additions: Book[] = [
  {
    id: "aesop",
    title: "The Aesop for Children",
    author: "Aesop",
    year: "1919 edition",
    minGrade: 1,
    course: "Reader",
    genre: "Fables",
    color: "sage",
    motif: "type",
    interests: ["Animals & nature", "Science & discovery"],
    description:
      "Small stories about animals, choices, and resourceful thinking.",
    note: "Begin with the selected fable, read aloud together if helpful. Other fables include predators, death, and dated social assumptions. This edition does not name a translator.",
    excerpt:
      "In a spell of dry weather, when the Birds could find very little to drink, a thirsty Crow found a pitcher with a little water in it. But the pitcher was high and had a narrow neck, and no matter how he tried, the Crow could not reach the water. The poor thing felt as if he must die of thirst.\n\nThen an idea came to him. Picking up some small pebbles, he dropped them into the pitcher one by one. With each pebble the water rose a little higher until at last it was near enough so he could drink.",
    source: "https://www.gutenberg.org/cache/epub/19994/pg19994-images.html",
    location: "The Crow and the Pitcher; narrative before the printed moral",
    question:
      "What does the crow notice and change? Use a detail from the story to explain how its plan works. What lesson would you give this fable?",
  },
  {
    id: "verses",
    title: "A Child’s Garden of Verses",
    author: "Robert Louis Stevenson",
    year: "1885",
    minGrade: 1,
    course: "Reader",
    genre: "Poetry",
    color: "lilac",
    motif: "type",
    interests: ["Animals & nature", "Art & making"],
    description: "Childhood places and pleasures become poems to read aloud.",
    note: "The Swing is a shared-reading selection, not a decodable Primer text. Some other poems in the collection contain colonial and racial stereotypes; review them individually.",
    excerpt:
      "How do you like to go up in a swing,\n       Up in the air so blue?\n  Oh, I do think it the pleasantest thing\n       Ever a child can do!\n\n  Up in the air and over the wall,\n       Till I can see so wide,\n  River and trees and cattle and all\n       Over the countryside--\n\n  Till I look down on the garden green,\n       Down on the roof so brown--\n  Up in the air I go flying again,\n       Up in the air and down!",
    source: "https://www.gutenberg.org/cache/epub/136/pg136-images.html",
    location: "The Swing, complete poem",
    question:
      "Which words help you feel the swing moving? Choose a line and explain what it helps you see or feel. You can draw and tell a grown-up your answer.",
  },
  {
    id: "velveteen",
    title: "The Velveteen Rabbit",
    author: "Margery Williams",
    year: "1922",
    minGrade: 2,
    course: "Reader",
    genre: "Stories",
    color: "sage",
    motif: "type",
    interests: ["Animals & nature", "Imaginary worlds"],
    description: "A toy rabbit wonders what it means to become real.",
    note: "Read together when needed. The full story includes serious illness, separation, and the loss of treasured belongings. Becoming real is a fantasy within the story.",
    excerpt:
      '"What is REAL?" asked the Rabbit one day, when they were lying side by side near the nursery fender, before Nana came to tidy the room. "Does it mean having things that buzz inside you and a stick-out handle?"\n\n"Real isn\'t how you are made," said the Skin Horse. "It\'s a thing that happens to you. When a child loves you for a long, long time, not just to play with, but REALLY loves you, then you become Real."',
    source: "https://www.gutenberg.org/cache/epub/11757/pg11757-images.html",
    location: "The Rabbit asks the Skin Horse about being real",
    question:
      "How is the Skin Horse’s idea of “Real” different from the Rabbit’s first idea? Describe the difference in your own words and point to the conversation.",
  },
  {
    id: "oz",
    title: "The Wonderful Wizard of Oz",
    author: "L. Frank Baum",
    year: "1900",
    minGrade: 3,
    course: "Reader",
    genre: "Novels",
    color: "sage",
    motif: "type",
    interests: ["Imaginary worlds", "Science & discovery"],
    description:
      "Dorothy and her companions discover what they value on a journey home.",
    note: "The full novel includes frightening creatures and fantasy violence. Explore characters’ claims about intelligence critically; a character’s opinion is not a fact about people.",
    excerpt:
      "“That is because you have no brains” answered the girl. “No matter how dreary and gray our homes are, we people of flesh and blood would rather live there than in any other country, be it ever so beautiful. There is no place like home.”\n\nThe Scarecrow sighed.\n\n“Of course I cannot understand it,” he said. “If your heads were stuffed with straw, like mine, you would probably all live in the beautiful places, and then Kansas would have no people at all. It is fortunate for Kansas that you have brains.”",
    source: "https://www.gutenberg.org/cache/epub/55/pg55-images.html",
    location: "Chapter IV, The Road Through the Forest",
    question:
      "Dorothy and the Scarecrow value different things about a home. Explain both views using their words. What might each be overlooking?",
  },
  {
    id: "happy-prince",
    title: "The Happy Prince, and Other Tales",
    author: "Oscar Wilde",
    year: "1888",
    minGrade: 4,
    course: "Reader",
    genre: "Stories",
    color: "sage",
    motif: "type",
    interests: ["Art & making", "People & history"],
    description: "Fairy tales ask what beauty, kindness, and wealth are worth.",
    note: "The selected opening invites discussion of public opinion. The full tales include poverty, death, sacrifice, and Christian imagery, approached here as literary material.",
    excerpt:
      "HIGH above the city, on a tall column, stood the statue of the Happy Prince. He was gilded all over with thin leaves of fine gold, for eyes he had two bright sapphires, and a large red ruby glowed on his sword-hilt.\n\nHe was very much admired indeed. “He is as beautiful as a weathercock,” remarked one of the Town Councillors who wished to gain a reputation for having artistic tastes; “only not quite so useful,” he added, fearing lest people should think him unpractical, which he really was not.",
    source: "https://www.gutenberg.org/cache/epub/902/pg902-images.html",
    location: "The Happy Prince, opening two paragraphs",
    question:
      "Why does the Councillor add “only not quite so useful”? Explain what his comment and the narrator’s description suggest about how he wants others to see him.",
  },
  {
    id: "wonder-book",
    title: "A Wonder Book for Girls & Boys",
    author: "Nathaniel Hawthorne",
    year: "1851",
    minGrade: 4,
    course: "Reader",
    genre: "Myths",
    color: "lilac",
    motif: "type",
    interests: ["Imaginary worlds", "People & history"],
    description:
      "Greek myths retold as stories about wishes, courage, and consequences.",
    note: "Hawthorne’s nineteenth-century retellings are one version of these myths. Mythological figures are studied as literature. The Golden Touch includes a frightening transformation of Midas’s daughter.",
    excerpt:
      'This King Midas was fonder of gold than of anything else in the world. He valued his royal crown chiefly because it was composed of that precious metal. If he loved anything better, or half so well, it was the one little maiden who played so merrily around her father\'s footstool. But the more Midas loved his daughter, the more did he desire and seek for wealth. He thought, foolish man! that the best thing he could possibly do for this dear child would be to bequeath her the immensest pile of yellow, glistening coin, that had ever been heaped together since the world was made. Thus, he gave all his thoughts and all his time to this one purpose. If ever he happened to gaze for an instant at the gold-tinted clouds of sunset, he wished that they were real gold, and that they could be squeezed safely into his strong box. When little Marygold ran to meet him, with a bunch of buttercups and dandelions, he used to say, "Poh, poh, child! If these flowers were as golden as they look, they would be worth the plucking!"',
    source: "https://www.gutenberg.org/cache/epub/32242/pg32242-images.html",
    location: "The Golden Touch, Midas’s love of gold",
    question:
      "Does Midas’s love for his daughter help him understand what she needs? Explain your reading using his wish for wealth and the narrator’s choice of words.",
  },
  {
    id: "black-beauty",
    title: "Black Beauty",
    author: "Anna Sewell",
    year: "1877",
    minGrade: 4,
    course: "Reader",
    genre: "Novels",
    color: "sage",
    motif: "type",
    interests: ["Animals & nature", "People & history"],
    description:
      "A horse’s memories invite readers to consider care from another viewpoint.",
    note: "The opening is suitable for supported reading. The full novel depicts animal cruelty, injury, death, and difficult working conditions.",
    excerpt:
      "The first place that I can well remember was a large pleasant meadow with a pond of clear water in it. Some shady trees leaned over it, and rushes and water-lilies grew at the deep end. Over the hedge on one side we looked into a plowed field, and on the other we looked over a gate at our master's house, which stood by the roadside; at the top of the meadow was a grove of fir trees, and at the bottom a running brook overhung by a steep bank.\n\nWhile I was young I lived upon my mother's milk, as I could not eat grass. In the daytime I ran by her side, and at night I lay down close by her. When it was hot we used to stand by the pond in the shade of the trees, and when it was cold we had a nice warm shed near the grove.",
    source: "https://www.gutenberg.org/cache/epub/271/pg271-images.html",
    location: "Part I, Chapter 1, My Early Home",
    question:
      "How does this narrator experience a safe home? Choose two details and explain how telling the story from an animal’s viewpoint changes what we notice.",
  },
  {
    id: "anne",
    title: "Anne of Green Gables",
    author: "L. M. Montgomery",
    year: "1908",
    minGrade: 5,
    course: "Cultivator",
    genre: "Novels",
    color: "lilac",
    motif: "type",
    interests: ["Art & making", "Animals & nature", "Imaginary worlds"],
    description: "Anne brings imagination and strong opinions to her new home.",
    note: "The novel includes orphanhood, bereavement, historical prejudices, religious references, and gender expectations. This passage contrasts two ideas about a bedroom.",
    excerpt:
      "“Oh, Marilla,” she exclaimed one Saturday morning, coming dancing in with her arms full of gorgeous boughs, “I’m so glad I live in a world where there are Octobers. It would be terrible if we just skipped from September to November, wouldn’t it? Look at these maple branches. Don’t they give you a thrill--several thrills? I’m going to decorate my room with them.”\n\n“Messy things,” said Marilla, whose aesthetic sense was not noticeably developed. “You clutter up your room entirely too much with out-of-doors stuff, Anne. Bedrooms were made to sleep in.”\n\n“Oh, and dream in too, Marilla. And you know one can dream so much better in a room where there are pretty things. I’m going to put these boughs in the old blue jug and set them on my table.”",
    source: "https://www.gutenberg.org/cache/epub/45/pg45-images.html",
    location: "Chapter XVI, Diana Is Invited to Tea with Tragic Results",
    question:
      "What does a bedroom mean to Anne, and what does it mean to Marilla? Explain how their different uses of language reveal what each values.",
  },
  {
    id: "treasure",
    title: "Treasure Island",
    author: "Robert Louis Stevenson",
    year: "1883",
    minGrade: 5,
    course: "Cultivator",
    genre: "Novels",
    color: "sage",
    motif: "type",
    interests: ["Mysteries", "People & history"],
    description:
      "A remembered stranger opens a sea adventure full of uncertain loyalties.",
    note: "The full novel includes violence, alcohol, death, and disability stereotypes. A first impression based on appearance may be incomplete; distinguish observation from inference.",
    excerpt:
      "I remember him as if it were yesterday, as he came plodding to the inn door, his sea-chest following behind him in a hand-barrow--a tall, strong, heavy, nut-brown man, his tarry pigtail falling over the shoulder of his soiled blue coat, his hands ragged and scarred, with black, broken nails, and the sabre cut across one cheek, a dirty, livid white.",
    source: "https://www.gutenberg.org/cache/epub/120/pg120-images.html",
    location:
      "Part I, Chapter I, The Old Sea-dog at the Admiral Benbow; description before the song",
    question:
      "Which two details most shape your first impression of the stranger? Explain what you infer from them and what his appearance cannot tell you.",
  },
  {
    id: "dickinson",
    title: "Poems · First Series",
    author: "Emily Dickinson",
    year: "1890 edition",
    minGrade: 6,
    course: "Cultivator",
    genre: "Poetry",
    color: "lilac",
    motif: "type",
    interests: ["Art & making", "Imaginary worlds"],
    description:
      "Brief poems make familiar experiences strange through image and metaphor.",
    note: "This posthumous edition was edited by Mabel Loomis Todd and T. W. Higginson; its titles and punctuation are not a manuscript transcription. The collection also treats death and religious questions.",
    excerpt:
      "He ate and drank the precious words,\nHis spirit grew robust;\nHe knew no more that he was poor,\nNor that his frame was dust.\nHe danced along the dingy days,\nAnd this bequest of wings\nWas but a book. What liberty\nA loosened spirit brings!",
    source: "https://www.gutenberg.org/cache/epub/2678/pg2678-images.html",
    location: "Life, XXI, A Book; complete poem in the 1890 edited collection",
    question:
      "What do the images of food and wings suggest about reading? Develop an interpretation using both images. Where might the poem’s idea of freedom have limits?",
  },
  {
    id: "holmes",
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    year: "1892",
    minGrade: 7,
    course: "Cultivator",
    genre: "Stories",
    color: "sage",
    motif: "type",
    interests: ["Mysteries", "Science & discovery"],
    description:
      "Observation and inference drive a collection of detective stories.",
    note: "These stories include crime, threats, drugs, violence, and historical prejudices. The selected dialogue distinguishes noticing evidence from merely seeing something.",
    excerpt:
      "“Quite so,” he answered, lighting a cigarette, and throwing himself down into an armchair. “You see, but you do not observe. The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room.”\n\n“Frequently.”\n\n“How often?”\n\n“Well, some hundreds of times.”\n\n“Then how many are there?”\n\n“How many? I don’t know.”",
    source: "https://www.gutenberg.org/cache/epub/1661/pg1661-images.html",
    location:
      "A Scandal in Bohemia, I; the staircase exchange before Holmes’s answer",
    question:
      "What distinction is Holmes trying to make between seeing and observing? Use the staircase exchange to explain it, then suggest a limit to his test.",
  },
  {
    id: "time-machine",
    title: "The Time Machine",
    author: "H. G. Wells",
    year: "1895",
    minGrade: 7,
    course: "Cultivator",
    genre: "Novels",
    color: "lilac",
    motif: "type",
    interests: ["Science & discovery", "Imaginary worlds"],
    description:
      "A traveler’s account raises questions about progress and the future.",
    note: "The opening presents a fictional argument, not a science lesson. The full novel contains violence, death, class conflict, and dated evolutionary assumptions.",
    excerpt:
      "Filby became pensive. “Clearly,” the Time Traveller proceeded, “any real body must have extension in four directions: it must have Length, Breadth, Thickness, and—Duration. But through a natural infirmity of the flesh, which I will explain to you in a moment, we incline to overlook this fact. There are really four dimensions, three which we call the three planes of Space, and a fourth, Time. There is, however, a tendency to draw an unreal distinction between the former three dimensions and the latter, because it happens that our consciousness moves intermittently in one direction along the latter from the beginning to the end of our lives.”\n\n“That,” said a very young man, making spasmodic efforts to relight his cigar over the lamp; “that . . . very clear indeed.”",
    source: "https://www.gutenberg.org/cache/epub/35/pg35-images.html",
    location: "I, Introduction; emphasis markers omitted",
    question:
      "How does the Time Traveller try to make his unusual idea convincing? Compare his explanation with the young man’s response. Does that response sound certain to you? Why?",
  },
  {
    id: "midsummer",
    title: "A Midsummer Night’s Dream",
    author: "William Shakespeare",
    year: "c. 1595–96",
    minGrade: 8,
    course: "Cultivator",
    genre: "Plays",
    color: "sage",
    motif: "type",
    interests: ["Imaginary worlds", "Art & making"],
    description:
      "A comedy of mistaken love also asks what imagination can make believable.",
    note: "These lines come from Theseus’s skeptical speech about imagination in Act V. The full play includes coercion, enchanted attraction, gender expectations, and sexual humor. Read them in that dramatic context.",
    excerpt:
      "The poet’s eye, in a fine frenzy rolling,\nDoth glance from heaven to earth, from earth to heaven;\nAnd as imagination bodies forth\nThe forms of things unknown, the poet’s pen\nTurns them to shapes, and gives to airy nothing\nA local habitation and a name.",
    source: "https://www.gutenberg.org/cache/epub/1514/pg1514-images.html",
    location: "Act V, Scene I; six lines from Theseus’s speech",
    question:
      "How does the speech turn an imagined idea into something concrete? Examine “airy nothing” and “a local habitation.” How could the lines express admiration, skepticism, or both?",
  },
  {
    id: "pride",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: "1813",
    minGrade: 8,
    course: "Cultivator",
    genre: "Novels",
    color: "lilac",
    motif: "type",
    interests: ["People & history", "Art & making"],
    description:
      "First impressions meet wit, social expectations, and changing judgments.",
    note: "The novel concerns marriage, money, class, and gender constraints. In the opening, distinguish the narrator’s ironic presentation from a statement the reader must accept.",
    excerpt:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.\n\nHowever little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
    source: "https://www.gutenberg.org/cache/epub/1342/pg1342-images.html",
    location: "Chapter I, opening two paragraphs",
    question:
      "Whose wishes does this “truth” seem to express? Explain how the second paragraph affects your reading of the first, using particular words as evidence.",
  },
  {
    id: "earnest",
    title: "The Importance of Being Earnest",
    author: "Oscar Wilde",
    year: "1895",
    minGrade: 9,
    course: "Cultivator",
    genre: "Plays",
    color: "sage",
    motif: "type",
    interests: ["Art & making", "People & history"],
    description:
      "Invented identities and verbal wit complicate a comedy of manners.",
    note: "Jack has invented a brother as an excuse to escape his responsibilities. The play satirizes class, marriage, and moral respectability, with adult social situations and innuendo.",
    excerpt:
      "JACK. My dear Algy, I don’t know whether you will be able to understand my real motives. You are hardly serious enough. When one is placed in the position of guardian, one has to adopt a very high moral tone on all subjects. It’s one’s duty to do so. And as a high moral tone can hardly be said to conduce very much to either one’s health or one’s happiness, in order to get up to town I have always pretended to have a younger brother of the name of Ernest, who lives in the Albany, and gets into the most dreadful scrapes. That, my dear Algy, is the whole truth pure and simple.\n\nALGERNON. The truth is rarely pure and never simple. Modern life would be very tedious if it were either, and modern literature a complete impossibility!\n\nJACK. That wouldn’t be at all a bad thing.",
    source: "https://www.gutenberg.org/cache/epub/844/pg844-images.html",
    location: "First Act, Jack explains his invented brother to Algernon",
    question:
      "How does Algernon’s reply challenge Jack’s account of the “truth”? Explain the humor, then consider whether either character gives us a trustworthy explanation.",
  },
  {
    id: "douglass",
    title: "Narrative of the Life of Frederick Douglass",
    author: "Frederick Douglass",
    year: "1845",
    minGrade: 9,
    course: "Cultivator",
    genre: "Memoir",
    color: "lilac",
    motif: "type",
    interests: ["People & history"],
    description: "Douglass recounts his pursuit of literacy under slavery.",
    note: "For older learners with historical support. The full narrative describes slavery, racist language, and severe physical and sexual violence. This excerpt concerns deliberate efforts to learn to read under oppression.",
    excerpt:
      "The plan which I adopted, and the one by which I was most successful, was that of making friends of all the little white boys whom I met in the street. As many of these as I could, I converted into teachers. With their kindly aid, obtained at different times and in different places, I finally succeeded in learning to read. When I was sent of errands, I always took my book with me, and by going one part of my errand quickly, I found time to get a lesson before my return.",
    source: "https://www.gutenberg.org/cache/epub/23/pg23-images.html",
    location: "Chapter VII, excerpt on learning to read",
    question:
      "How does Douglass show his own agency while revealing the restrictions around him? Examine two choices in his account. Why might “converted into teachers” matter?",
  },
];

export const books: Book[] = [
  ...originalBooks,
  ...additions,
  ...expandedBooks,
  ...(learningBooks as Book[]),
  ...(ideasBooks as Book[]),
  ...(balancedBooks as Book[]),
]
  .map((book) => ({
    ...book,
    ...(ideasOverrides as Record<string, Partial<Book>>)[book.id],
  }))
  .sort((a, b) => a.minGrade - b.minGrade);
