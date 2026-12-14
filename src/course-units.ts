import type { CourseUnit, WorkshopSession } from "./course-types";
type UnitSeed = Omit<CourseUnit, "sessions"> & {
  reading: string;
  teaching: string;
  model: string;
  criteria: string[];
  tasks: [string, string, string, string, string, string];
};
const readers: UnitSeed[] = [
  {
    id: "r-cause",
    track: "Reader",
    title: "Events, causes, and a fable",
    skill: "Cause and evidence",
    diagnosticSkill: "Meaning",
    minGrade: 1,
    books: ["aesop"],
    sources: ["comprehension", "elementary"],
    goal: "Build an explanation that distinguishes a sequence from a cause, then write a fable whose ending follows from its events.",
    reading:
      "Read The Crow and the Pitcher, then The Hare and the Tortoise in The Aesop for Children.",
    teaching:
      "A retelling says what happened. An explanation also shows why one event made another possible. Replace a vague “then” with “because” only when the story supports the connection. Keep an observation separate from a guess.",
    model:
      "The crow does not simply try harder to reach the water. Dropping pebbles changes its height. This explanation names both the action and the result; “the crow was clever” alone does not show how the problem was solved.",
    criteria: [
      "I put the important events in a useful order.",
      "I explain a cause using a specific event.",
      "My ending follows from my characters’ actions.",
    ],
    tasks: [
      "Write three important events from the crow’s story. For each, name what changes. Omit a detail and explain why your retelling still makes sense.",
      "Draw or describe the pitcher before and after the pebbles. Explain why a different action produces a different result. Distinguish what the text says from what you know about objects in water.",
      "Combine “The crow was thirsty. The water was too low. The crow dropped pebbles.” into two sentences. Try because, but, or so. Explain how your connecting words change the meaning.",
      "Write a new fable with a concrete obstacle, an attempted solution that fails, and a changed method that works. Add a moral that depends on these particular events.",
      "Read The Hare and the Tortoise. Test whether your moral would fit it just as well. Revise a vague moral or an unearned ending in your fable; keep both versions.",
      "Explain whether the race’s outcome depends more on persistence, the hare’s choice, or both. Use two events. Transfer the cause-and-effect method without copying the crow explanation.",
    ],
    support: {
      teaching: "Look for the obstacle, action, and result separately.",
      task: "Complete in your own words: The crow could not __. It changed __ by __. That helped because __.",
      model:
        "The narrow neck blocks the crow’s reach. The pebbles raise the water. The changed water level makes drinking possible.",
    },
    challenge:
      "Explain a plausible situation in which persistence would not solve the crow’s problem. Revise your moral to acknowledge that limit.",
  },
  {
    id: "r-character",
    track: "Reader",
    title: "A character beyond a label",
    skill: "Inference",
    diagnosticSkill: "Meaning",
    minGrade: 1,
    books: ["peter"],
    sources: ["comprehension", "elementary"],
    goal: "Follow changing choices across a whole story and write an evidence-based character portrait.",
    reading:
      "Read The Tale of Peter Rabbit in full, in short sections. Pause at the warning, the chase, and the return home.",
    teaching:
      "A character can make different choices at different moments. Record an action before naming a trait. Words such as might and suggests help distinguish an inference from a stated fact. A later event may complicate your first judgment.",
    model:
      "The opening tells us where the rabbits live and their names. It does not yet prove that Peter is disobedient. A claim about his choices needs evidence from after the warning, not just his name in the opening.",
    criteria: [
      "I use actions from two different moments.",
      "I distinguish a stated detail from an inference.",
      "I revise a label when later evidence complicates it.",
    ],
    tasks: [
      "Before reading beyond the opening, list what you know and two questions it cannot answer. Read through the warning. Write a prediction, clearly marked as a prediction.",
      "Compare Peter’s decision with his siblings’ decision. Explain one possible motive and another possibility. Find an action that each interpretation must account for.",
      "Rewrite “Peter is bad” as two sentences describing an action and a possible motive. Use although or yet to keep a complication visible.",
      "Write a character portrait in two connected paragraphs: an early impression and a later complication. Include an action from the escape or return.",
      "Reread your strongest label. Replace it with a more precise claim and add a detail that resists your first impression. Explain the effect of that revision.",
      "Choose another character in this story. Write a new portrait from that character’s actions. State one thing the story leaves unknown instead of inventing a motive as fact.",
    ],
    support: {
      teaching: "Separate the action from the feeling you infer.",
      task: "Make two columns: Peter does / I think this may mean. Put a passage location next to the action.",
      model:
        "A named action can support a possible motive. A label by itself is not evidence; the same action may allow more than one explanation.",
    },
    challenge:
      "Write two readings of the same action, then explain which is better supported and what further detail could change your judgment.",
  },
  {
    id: "r-sentences",
    track: "Reader",
    title: "Who does what?",
    skill: "Sentence structure",
    diagnosticSkill: "Sentences",
    minGrade: 2,
    books: ["alice"],
    sources: ["elementary", "comprehension"],
    goal: "Use grammar to explain meaning, then compose a scene in which word order matters.",
    reading:
      "Read Alice’s fall in Chapter I, then the dialogue with the Caterpillar in Chapter V.",
    teaching:
      "Grammar gives words different jobs. Identify who performs the action, what the action is, and who or what receives it. Changing word order can change a claim even when every word stays the same. Punctuation helps a reader follow those relationships.",
    model:
      "“Cats eat bats” and “Bats eat cats” use the same words, but cats and bats trade roles. Alice’s uncertainty about the answers does not make the two questions mean the same thing.",
    criteria: [
      "I identify who does what to whom.",
      "My sentence changes have an explained effect.",
      "My dialogue gives speakers clear, distinct intentions.",
    ],
    tasks: [
      "Write the two questions from Alice’s fall. Under each, label the doer, action, and receiver. Explain why the reversal matters even without knowing either answer.",
      "Create three pairs of sentences that reverse the doer and receiver. Choose a pair whose reversal creates a surprising situation, and explain it.",
      "Combine two short sentences from your own pairs using while or although. Check that a reader can tell which action belongs to which subject. Punctuate one line of dialogue.",
      "Write a short scene where two speakers misunderstand a sentence. Let the misunderstanding arise from word order or a pronoun, then show how one speaker repairs it.",
      "Read the Caterpillar dialogue. Compare a question in that exchange with one in your scene. Revise your scene so the misunderstanding has a clear cause rather than random nonsense.",
      "Take a sentence from a different page of Alice. Rewrite it with a changed subject, a changed action, and a changed receiver in three separate versions. Explain the change in each meaning.",
    ],
    support: {
      teaching: "Start with one action before combining sentences.",
      task: "Write “A cat follows a dog.” Mark who follows and who is followed. Reverse the animals and explain the change.",
      model:
        "In the first sentence, the cat is following. Reversing the animals makes the dog the follower. The verb stays the same.",
    },
    challenge:
      "Create an ambiguous pronoun reference, then resolve it in two different ways. Explain which interpretation each revision rules out.",
  },
  {
    id: "r-paragraph",
    track: "Reader",
    title: "A paragraph that earns its claim",
    skill: "Paragraph development",
    diagnosticSkill: "Revision",
    minGrade: 3,
    books: ["willows"],
    sources: ["elementary", "comprehension"],
    goal: "Develop a focused literary paragraph, then revise its organization and transitions.",
    reading:
      "Read Chapter I, The River Bank, of The Wind in the Willows. Begin with Rat’s invitation and follow the developing encounter.",
    teaching:
      "A paragraph needs a job. A claim tells the reader what you will explain; evidence makes it concrete; commentary explains how the evidence supports the claim. Transitions should name a relationship, not merely add “also.”",
    model:
      "The cautious looks leave the friendship uncertain. Rat’s invitation creates an opening for contact. Together, the actions suggest a relationship beginning through a small risk; they do not prove that the animals already know one another well.",
    criteria: [
      "My paragraph has one main job.",
      "My commentary explains the quoted or paraphrased detail.",
      "My order helps the reader follow a change or contrast.",
    ],
    tasks: [
      "Read the opening encounter twice. Record a cautious action and a welcoming action. Explain how both can exist without contradiction.",
      "Write two possible claims about the invitation. Find a detail that supports each and a detail that limits each. Choose the claim that requires the fewest invented facts.",
      "Rewrite a choppy list of your observations as connected sentences. Try yet, after, and because, then keep only the connections the passage supports.",
      "Draft a substantial paragraph about how the encounter begins a relationship. Include a claim, two details, and explanations of their relevance.",
      "Reverse-outline the paragraph: label what each sentence does. Move or remove a sentence with no clear job. Replace a vague transition with a specific relationship.",
      "Choose a later exchange in Chapter I. Write a fresh paragraph testing whether your claim still holds. State how the later moment changes or confirms it.",
    ],
    support: {
      teaching: "Explain one detail thoroughly before adding another.",
      task: "Choose Rat’s invitation. Write what it does, then why it matters after the cautious looks.",
      model:
        "The invitation offers contact after hesitation. The sequence matters: welcome comes after caution, so the passage can hold both feelings at once.",
    },
    challenge:
      "Write a paragraph that presents a strong alternative reading before explaining why your interpretation still accounts for more details.",
  },
  {
    id: "r-poetry",
    track: "Reader",
    title: "Movement in a poem",
    skill: "Form and voice",
    diagnosticSkill: "Meaning",
    minGrade: 2,
    books: ["verses"],
    sources: ["comprehension", "elementary"],
    goal: "Explain how repetition and viewpoint create movement, then craft and revise an original poem.",
    reading:
      "Read The Swing and From a Railway Carriage in A Child’s Garden of Verses. Read aloud or listen after trying the text.",
    teaching:
      "A poem’s arrangement can do something as well as describe something. Track repeated words, line endings, and changes in what the speaker sees. When borrowing a technique, invent your own situation and language.",
    model:
      "In The Swing, repeated upward movement is interrupted by views down into the garden. The viewpoint changes with the motion, so the description lets a reader follow a moving observer rather than inspect one still picture.",
    criteria: [
      "I connect a formal choice to an effect.",
      "My original language uses a deliberate technique.",
      "I explain a revision by reading the two versions.",
    ],
    tasks: [
      "Mark every up and down in The Swing. Sketch or describe the view at two positions. Explain how position changes what is visible.",
      "Read the poem aloud twice, pausing differently. Explain which pauses fit the motion better and which words guided your decision.",
      "Write a sentence about walking, rolling, or climbing. Recast it into lines using repeated syntax. Explain what the line breaks emphasize.",
      "Compose an original poem about repeated movement. Give the reader at least two changing views. Use repetition for a purpose rather than simply to fill lines.",
      "Read From a Railway Carriage. Compare its moving viewpoint with The Swing. Revise one passage in your poem to control speed, keeping the earlier version.",
      "Write a short comparison of the two published poems. Show one shared method and one meaningful difference, supported by precise words or patterns.",
    ],
    support: {
      teaching: "Link a repeated word to a change in view.",
      task: "Compare one upward view and one downward view. Explain what the speaker can see from each.",
      model:
        "The upward view reaches beyond the wall; the downward view returns to garden and roof. Repetition organizes these changing positions.",
    },
    challenge:
      "Make a version with no repeated phrase. Explain what you gain and lose, then decide which version better serves your subject.",
  },
  {
    id: "r-perspectives",
    track: "Reader",
    title: "Two ideas of home",
    skill: "Comparison",
    diagnosticSkill: "Argument",
    minGrade: 3,
    books: ["oz", "willows"],
    sources: ["comprehension", "elementary"],
    goal: "Compare reasons fairly and build a dialogue followed by a comparative explanation.",
    reading:
      "Read Chapter IV of The Wonderful Wizard of Oz and Chapter I of The Wind in the Willows. Focus on home, travel, and what makes a place desirable.",
    teaching:
      "A fair comparison identifies a common question before listing differences. State each character’s reasons in a way that character might recognize. Your conclusion can preserve an unresolved difference instead of declaring an easy winner.",
    model:
      "Dorothy values attachment to home even when it is gray. The Scarecrow reasons from the appeal of beautiful places. Their disagreement concerns what makes a place worth living in, not merely which place has the nicer color.",
    criteria: [
      "I compare both sides using the same question.",
      "I represent the reasons fairly.",
      "My conclusion explains a meaningful similarity or tension.",
    ],
    tasks: [
      "Write the question Dorothy and the Scarecrow are answering differently. Paraphrase each answer, then identify a phrase that supports it.",
      "Find one strength and one limit in each character’s reasoning. Do not make either speaker foolish just to make the other win.",
      "Use whereas and both to write one contrast and one similarity. Check that your grammar compares reasons with reasons, not a reason with a place.",
      "Write a new exchange in which each speaker asks the other a serious question about home. Follow it with a paragraph explaining which difference remains unresolved.",
      "Test your explanation against Mole’s response to the river in The Wind in the Willows. Revise a claim that treats attachment and exploration as simple opposites.",
      "Write two comparative paragraphs about what makes a place desirable in the two works. Organize by an idea, not one disconnected summary per book.",
    ],
    support: {
      teaching: "Start with the same question on both sides.",
      task: "Complete: For Dorothy, home matters because __. For the Scarecrow, a place matters because __. Underline the reasons.",
      model:
        "A comparison becomes meaningful when the two explanations answer the same question: why choose to live in one place rather than another?",
    },
    challenge:
      "Add a third position that neither character states. Explain which evidence it reconciles and which disagreement it cannot remove.",
  },
  {
    id: "r-adaptation",
    track: "Reader",
    title: "A story in another form",
    skill: "Creative adaptation",
    diagnosticSkill: "Revision",
    minGrade: 2,
    books: ["peter", "aesop"],
    sources: ["elementary", "comprehension"],
    goal: "Adapt a complete story into scenes and justify the changes through a written commentary.",
    reading:
      "Reread The Tale of Peter Rabbit, including the return home. Use the crow fable as a shorter comparison of story structure.",
    teaching:
      "An adaptation preserves some relationships while changing how the audience encounters them. A scene needs an action and a change. Stage directions or captions should reveal what a reader needs without copying the narrator’s entire explanation.",
    model:
      "A silent scene at the sand-bank can show departure through movement and props. It cannot reproduce every narrator statement automatically. An adapter must choose what the audience sees and explain what becomes less explicit.",
    criteria: [
      "Each scene creates a change.",
      "I preserve or deliberately alter a relationship in the source.",
      "My commentary explains the effect of specific choices.",
    ],
    tasks: [
      "Divide Peter’s story into a departure, a difficulty, and a return. Give each scene an action that changes the situation.",
      "Choose a viewpoint for your adaptation. List two details that viewpoint can show and one it cannot know. Keep this limit consistent.",
      "Turn a narrative event into dialogue plus a stage direction or a sequence of captions. Remove any line that only repeats what the action already shows.",
      "Draft a three-scene script or captioned storyboard. Give each scene a beginning and a consequence. Add a commentary explaining two departures from the source.",
      "Compare the sequence with the crow fable. Does your adaptation still have a cause-and-effect structure? Revise a scene that only decorates the story without moving it.",
      "Adapt a different short moment from the crow fable into the same form. Explain one technique that transferred and one that had to change.",
    ],
    support: {
      teaching: "A scene needs a before and an after.",
      task: "Describe what Peter wants at the beginning of one scene and what changes by the end. Write only the essential action.",
      model:
        "When a scene changes what a character can do next, it has a structural purpose. A costume description alone does not create that change.",
    },
    challenge:
      "Make a second version from a less sympathetic viewpoint. Explain which interpretation your formal choices encourage and which evidence resists it.",
  },
  {
    id: "r-investigation",
    track: "Reader",
    title: "Questions that lead to an essay",
    skill: "Planning and synthesis",
    diagnosticSkill: "Argument",
    minGrade: 3,
    books: ["aesop", "oz"],
    sources: ["elementary", "comprehension"],
    goal: "Develop a small inquiry across two texts, draft an organized essay, and revise its central claim.",
    reading:
      "Reread The Crow and the Pitcher and selected episodes from Chapters I–VI of The Wonderful Wizard of Oz. Keep exact chapter or fable locations in your notes.",
    teaching:
      "An inquiry question needs more than a copied fact. Gather examples before settling your claim. Group evidence by the idea it helps explain, and keep disagreements visible. A conclusion should show what the comparison taught you.",
    model:
      "“Who helps?” identifies a topic. “When does a solution depend on changing an idea rather than gaining strength?” asks for a relationship that can be tested across episodes. The question may need narrowing after you gather evidence.",
    criteria: [
      "My question can be explored with both texts.",
      "My paragraphs group evidence by an idea.",
      "My final claim reflects a complication discovered while reading.",
    ],
    tasks: [
      "Write three questions about problem solving in the two works. Choose one that cannot be answered with a single name or event. Explain why it is worth exploring.",
      "Collect four moments with locations. For each, write what happened and what it might show about your question. Mark one moment that complicates your first answer.",
      "Group your notes into two ideas. Write a topic sentence for each group and a transition explaining how the ideas connect.",
      "Draft an introduction, two developed body paragraphs, and a conclusion. Explain evidence rather than filling the essay with quotations.",
      "Use a reverse outline to compare the draft with your question. Revise the central claim to account for the complicating moment, then adjust one body paragraph.",
      "Apply your question to a new chapter in Oz. Write an additional paragraph and explain whether it extends, limits, or changes your earlier conclusion.",
    ],
    support: {
      teaching: "Narrow a broad topic into a relationship.",
      task: "Replace “friendship” or “cleverness” with a question beginning When or How. Name two events you could use to explore it.",
      model:
        "A question about when a helper changes the outcome can be investigated with actions. A question asking whether a character is simply good tends to hide the interesting differences.",
    },
    challenge:
      "Write the strongest objection to your essay’s claim, then answer it without dismissing the evidence behind it.",
  },
];
const cultivators: UnitSeed[] = [
  {
    id: "c-atmosphere",
    track: "Cultivator",
    title: "Atmosphere and uncertain evidence",
    skill: "Close reading",
    diagnosticSkill: "Meaning",
    minGrade: 9,
    books: ["udolpho"],
    sources: ["secondary", "adolescent"],
    goal: "Track observation, inference, and formal effect across a Gothic setting, culminating in a qualified close-reading essay.",
    reading:
      "Read Volume I, Chapter I of The Mysteries of Udolpho, then Volume II, Chapter V. Use the chapter links in the online reader.",
    teaching:
      "Begin with what the narrator describes, then distinguish the observer’s response from a claim about the world. Syntax and personification can position a reader without establishing that a fear is true. A strong interpretation explains resistant details as well as convenient ones.",
    model:
      "The opening moves between obscured heights and restful pastures. Calling the mountains threatening captures one part of the view, but the eye’s return to rest complicates a uniformly ominous reading. The contrast is evidence of formal organization, not proof of a later danger.",
    criteria: [
      "I separate observation, inference, and narrative effect.",
      "I explain specific language rather than merely naming a device.",
      "I account for a detail that complicates my thesis.",
    ],
    tasks: [
      "Annotate the opening landscape in three columns: visible feature, attributed action, and reader effect. Identify a place where visibility is partial.",
      "Write two competing accounts of how the landscape works. Select two phrases for each and one phrase neither account explains comfortably.",
      "Paraphrase the long mountain sentence into short declarative sentences. Explain what its original delays, contrasts, and qualifications achieve that your paraphrase loses.",
      "Draft a close-reading essay explaining how the opening organizes comfort and uncertainty. Develop at least three moments and qualify the reach of your claim.",
      "Read the approach to Udolpho in Volume II, Chapter V. Use it to challenge a claim that fear is either always accurate or merely foolish. Revise your thesis and a body paragraph.",
      "Analyze a new setting passage from the next assigned chapter without reusing the opening’s examples. Explain how narrative access shapes what can reasonably be inferred.",
    ],
    support: {
      teaching:
        "Keep a description separate from the conclusion drawn from it.",
      task: "Choose a feature that disappears into cloud. Describe the observable limit, then offer two interpretations of its effect.",
      model:
        "Intermittent visibility limits perception. It may create grandeur or unease; it does not, by itself, establish that an unseen threat exists.",
    },
    challenge:
      "Compare the language of land and property with the management of knowledge. Identify where a formal reading needs historical evidence beyond the excerpt.",
  },
  {
    id: "c-satire",
    track: "Cultivator",
    title: "The standards satire exposes",
    skill: "Satire and narration",
    diagnosticSkill: "Argument",
    minGrade: 8,
    books: ["gulliver"],
    sources: ["secondary", "adolescent"],
    goal: "Analyze the gap between an institution’s claimed purpose and its actual selection rule, then produce a critical adaptation.",
    reading:
      "Read Part I, Chapters III–IV of Gulliver’s Travels. Extend to the relevant political encounters in Part II through an ongoing book project.",
    teaching:
      "Separate the narrator’s report, the institution’s standards, and the implied criticism. Satire often works through a mismatch between a practice and the purpose it claims to serve. An analysis should identify the target and consider whether the narrator is implicated.",
    model:
      "Rope jumping measures a physical performance, yet the reward is political office. The gap invites criticism of selection by spectacle or favor. It does not follow that Swift’s position is simply “all skill is useless”; the issue is relevance to public responsibility.",
    criteria: [
      "I distinguish narrator, practice, and possible target.",
      "I explain a mismatch using textual details.",
      "I test my interpretation against a competing target.",
    ],
    tasks: [
      "Map the rope-dance procedure: eligibility, performance, judge, and reward. State what it measures and what an officeholder might need to do.",
      "Develop three possible targets: candidates, emperor, selection system. Rank them by the passage’s support, then explain why more than one can be implicated.",
      "Examine “which often happens” in the account of vacancies. Rewrite the paragraph without it and explain how the aside affects your view of political stability.",
      "Write an annotated institutional rulebook that transfers the satirical mechanism to an invented, nonviolent institution. Follow it with an analysis of what you preserved and changed.",
      "Use Chapters III–IV to locate a detail that challenges your original account of the narrator’s neutrality. Revise the commentary to distinguish report from endorsement.",
      "Choose a political episode in Part II. Write a comparative analysis of how scale and perspective change the criticism. State the limit of treating the two societies as exact equivalents.",
    ],
    support: {
      teaching: "Name what a test measures before judging it.",
      task: "Write a two-sentence explanation of the gap between jumping highest and governing well. Cite the rule that creates the gap.",
      model:
        "The criterion and the responsibility belong to different domains. Explaining that gap is more precise than calling the scene merely absurd.",
    },
    challenge:
      "Argue that the narrator’s manner of reporting is part of the satire. Test the claim against a moment where his judgment appears reliable.",
  },
  {
    id: "c-perspective",
    track: "Cultivator",
    title: "Perception, analogy, and authority",
    skill: "Limits of perspective",
    diagnosticSkill: "Meaning",
    minGrade: 8,
    books: ["flatland"],
    sources: ["secondary", "adolescent"],
    goal: "Distinguish mathematical description from social justification and write an argument about an unreliable explanatory framework.",
    reading:
      "Read Flatland, Sections 1–4, then the encounters with other dimensions in Part II. Historical social hierarchies are objects of analysis, not classroom norms.",
    teaching:
      "An analogy makes one relation easier to see but can import assumptions unnoticed. Ask where a speaker moves from “this is how we perceive” to “this is how society ought to be.” A correction in one domain does not guarantee self-knowledge in another.",
    model:
      "The opening admission that “my universe” was too narrow records a changed spatial belief. It may encourage trust, but it cannot by itself establish that the narrator has questioned every social classification he describes.",
    criteria: [
      "I locate the boundary between description and justification.",
      "I explain both the usefulness and limits of an analogy.",
      "I test the narrator’s authority across more than one domain.",
    ],
    tasks: [
      "Diagram the opening analogy of figures on paper. List what it helps a reader understand and one feature it cannot represent completely.",
      "Read Sections 1–4. Mark a transition from spatial description to rank or gender. Explain which assumptions enter at that transition.",
      "Rewrite a categorical social claim as a qualified claim. Explain how the altered syntax changes its apparent authority without pretending the historical claim is acceptable.",
      "Draft an essay about whether corrected perception makes the narrator a reliable guide. Use both a geometric claim and a social judgment.",
      "Read a Part II encounter. Find evidence that resists your thesis. Revise a paragraph so it does not treat intellectual openness as all-or-nothing.",
      "Develop a new analogy for a limit in human knowledge, then write a critical note identifying where your analogy stops working. Connect that limit to a specific passage in Flatland.",
    ],
    support: {
      teaching:
        "Do not let an analogy carry more than the stated relationship.",
      task: "Separate one sentence describing shape from one evaluating a group. Explain the different kinds of evidence they would require.",
      model:
        "A geometric observation can be checked by relations of shape. A hierarchy of worth is a social judgment; geometry alone cannot justify it.",
    },
    challenge:
      "Compare the narrator’s treatment of another limited observer with his response to being challenged. Explain any asymmetry in the standards he applies.",
  },
  {
    id: "c-argument",
    track: "Cultivator",
    title: "Reconstruct an argument before answering it",
    skill: "Claims and warrants",
    diagnosticSkill: "Argument",
    minGrade: 9,
    books: ["common-sense"],
    sources: ["secondary", "adolescent"],
    goal: "Reconstruct a political argument fairly, test its warrants, and compose an evidence-based response.",
    reading:
      "Read the opening section of Common Sense, then Of Monarchy and Hereditary Succession. Historical religious reasoning should be analyzed as argument within its context.",
    teaching:
      "A claim needs reasons and often an unstated bridge, or warrant, connecting them. Reconstruct the strongest plausible argument before responding. Agreement with its conclusion is not a substitute for explaining how it works.",
    model:
      "Paine contrasts society’s positive role with government’s restraining role. That distinction does not alone establish that every government is illegitimate. An argument against a particular institution needs additional premises about its form and consequences.",
    criteria: [
      "I distinguish claim, reason, and unstated warrant.",
      "I represent the argument fairly before objecting.",
      "My objection addresses a premise or inference, not merely a preference.",
    ],
    tasks: [
      "Paraphrase the opening contrast between society and government. Identify a claim, a reason, and one assumption necessary to connect them.",
      "Trace an argument against hereditary succession. Number its steps and identify where historical examples or analogies do work.",
      "Analyze the parallel sentences in the opening. Rewrite one as a qualified claim and explain the change in force and precision.",
      "Write an essay reconstructing one argument and presenting a substantial objection. Include Paine’s strongest possible response supported by the selected section.",
      "Audit your draft for a straw-man summary or an unsupported universal. Revise one passage, preserving the objection while improving fairness.",
      "Apply the same reconstruction method to a different argument in the pamphlet. Explain whether its weakest point is factual support, a warrant, or the scope of its conclusion.",
    ],
    support: {
      teaching:
        "Ask what would have to be true for a reason to support its claim.",
      task: "Put one claim after “therefore.” Put the stated reason before it. Add the missing bridge as a separate sentence.",
      model:
        "The bridge should explain relevance. Repeating the conclusion in different words does not add a warrant.",
    },
    challenge:
      "Distinguish a persuasive rhetorical move from a sound inference. Explain a case where they reinforce each other and one where they diverge.",
  },
  {
    id: "c-liberty",
    track: "Cultivator",
    title: "Definitions and difficult cases",
    skill: "Conceptual precision",
    diagnosticSkill: "Vocabulary",
    minGrade: 10,
    books: ["on-liberty"],
    sources: ["secondary", "adolescent"],
    goal: "Track a concept across an essay and test its boundaries through a carefully reasoned case analysis.",
    reading:
      "Read On Liberty, Chapters I–III, then consult Chapter V for applications. Distinguish Mill’s essay from the edition’s later introduction.",
    teaching:
      "Definitions establish a field of inquiry but do not settle every case. Track what a writer includes, excludes, and leaves disputed. A useful counterexample tests a specific boundary; it does not merely express disagreement.",
    model:
      "The opening distinguishes social liberty from freedom of the will. That delimitation tells us what Mill intends to investigate. It does not yet supply a decision procedure for every conflict between an individual and society.",
    criteria: [
      "I use the author’s distinction accurately.",
      "I test a specific boundary through a concrete case.",
      "I acknowledge exclusions or unresolved terms.",
    ],
    tasks: [
      "Draw a map of Mill’s stated topic, excluded topic, and forms of social power. Explain one case that sits near a boundary.",
      "Trace a key term across Chapters I–III. Record contexts where its scope becomes clearer or more difficult. Keep direct wording separate from your paraphrase.",
      "Rewrite a paragraph of your notes to distinguish may, must, and should. Explain how each modal changes the strength or kind of claim.",
      "Construct a difficult hypothetical case and write an analysis of how Mill might address it. State whose interests are affected and what facts your judgment depends on.",
      "Read a relevant application in Chapter V. Revise your case analysis to account for a complication or exclusion. Avoid presenting a principle as a self-applying formula.",
      "Create a second case that changes one important fact. Explain why that change should or should not change the conclusion, using the text’s terms precisely.",
    ],
    support: {
      teaching: "Make the disputed boundary concrete.",
      task: "Describe who acts, who is affected, and which consequence matters in your case. Remove an irrelevant detail.",
      model:
        "A boundary case becomes analyzable when the source of pressure and the affected interest are explicit. Vague references to “freedom” hide the conflict.",
    },
    challenge:
      "Compare a stated universal principle with a historical exclusion. Explain the tension without either erasing the exclusion or reducing the whole argument to it.",
  },
  {
    id: "c-synthesis",
    track: "Cultivator",
    title: "Synthesis without flattening differences",
    skill: "Cross-text synthesis",
    diagnosticSkill: "Argument",
    minGrade: 10,
    books: ["vindication", "on-liberty"],
    sources: ["secondary", "adolescent"],
    goal: "Build a comparative essay about education and independence that preserves the authors’ distinct arguments.",
    reading:
      "Read A Vindication of the Rights of Woman, Chapters III and XII, and On Liberty, Chapter III. Keep the different historical contexts and stated audiences visible.",
    teaching:
      "Synthesis organizes texts around a question while preserving differences in purpose, premises, and scope. A shared word is a starting point, not proof of agreement. Explain how one text changes what you notice in the other.",
    model:
      "Separating morals from local manners challenges the authority of custom. Mill’s account of individuality also makes custom a problem, but the overlap does not erase differences in their discussions of dependence, education, and who can exercise judgment.",
    criteria: [
      "I compare a shared question rather than matching keywords.",
      "I preserve a significant difference in scope or reasoning.",
      "My synthesis produces a claim that neither summary alone supplies.",
    ],
    tasks: [
      "Frame a question about how education enables independent judgment. Write a provisional answer from each author, with a chapter location.",
      "Build a four-row evidence matrix: custom, reason, dependence, education. Leave a cell blank when a selected passage does not support a claim.",
      "Write a comparative sentence using while, then another using similarly. Explain whether the connection is about a premise, a method, or a conclusion.",
      "Draft a comparative essay organized around two tensions. Integrate both texts within each section and explain what the comparison reveals.",
      "Find a quotation that your draft makes sound more universal than its context permits. Restore the qualification and revise the comparative claim accordingly.",
      "Choose a new passage from either assigned chapter. Explain how it complicates one row of your evidence matrix and rewrite the relevant paragraph without repeating your original examples.",
    ],
    support: {
      teaching: "Compare reasons at the same level of abstraction.",
      task: "Choose one claim about custom from each text. State the problem each author thinks custom creates.",
      model:
        "Two writers may both challenge custom while assigning it different causes or remedies. Naming that difference makes the synthesis more precise.",
    },
    challenge:
      "Write an objection to your comparative framework: what important part of either work does your shared question obscure? Revise the frame to reduce that loss.",
  },
  {
    id: "c-adaptation",
    track: "Cultivator",
    title: "Creative choices as interpretation",
    skill: "Creative-critical practice",
    diagnosticSkill: "Revision",
    minGrade: 8,
    books: ["gulliver", "flatland"],
    sources: ["secondary"],
    goal: "Produce an adaptation with a sustained critical rationale that tests its own interpretive choices.",
    reading:
      "Select one complete episode from Gulliver’s Travels or Flatland already read in a book project. Revisit the surrounding section before adapting it.",
    teaching:
      "A creative adaptation is an argument made through form, viewpoint, omissions, and emphasis. Preserve a record of choices and link each to source details. A critical rationale should explain costs as well as gains.",
    model:
      "Moving an institutional satire into a visitor’s handbook can make rules explicit and expose their contradictions. It can also lose the uncertainty of a narrator who discovers them gradually. Both consequences belong in the rationale.",
    criteria: [
      "My formal choices enact a defensible reading.",
      "My rationale cites precise source details.",
      "I explain a loss, risk, or alternative created by adaptation.",
    ],
    tasks: [
      "Choose a complete episode and formulate an interpretive claim. Identify three details your adaptation must preserve for that claim to remain defensible.",
      "Compare two possible forms: script, annotated map, field guide, or epistolary sequence. Explain what each can show and conceal. Choose one with a reason.",
      "Write one moment in two voices. Compare sentence length, qualification, and evaluative diction. Explain which voice better serves your interpretation.",
      "Produce a complete short adaptation in the chosen form, followed by a critical rationale connecting at least three choices to the source.",
      "Use an alternative reading of the episode to critique your adaptation. Revise a moment that makes your interpretation seem inevitable when the source is more ambiguous.",
      "Adapt a second, contrasting moment in the same form. Explain whether your formal method still works and what you had to change.",
    ],
    support: {
      teaching: "Translate a claim into an observable creative decision.",
      task: "Name one detail, the interpretation it supports, and a staging or language choice that will make that relationship visible.",
      model:
        "An ominous tone is too general as a plan. Delaying a specific piece of information is a concrete formal choice whose effect can be explained.",
    },
    challenge:
      "Create a deliberately conflicting adaptation of one moment, then compare how the two versions distribute sympathy and knowledge.",
  },
  {
    id: "c-inquiry",
    track: "Cultivator",
    title: "An extended literary inquiry",
    skill: "Research, architecture, revision",
    diagnosticSkill: "Revision",
    minGrade: 3,
    books: ["alice", "verses"],
    sources: ["secondary", "retrieval"],
    goal: "Develop a sustained essay or creative-critical portfolio from an ongoing book project, with a proposal, evidence archive, draft, and revision memo.",
    reading:
      "Use a prepared book project with at least three completed reading milestones. Retain chapter references and revisit earlier notes before choosing a question.",
    teaching:
      "A sustained project needs an arguable question, a manageable scope, and an architecture that follows the reasoning. Revision may change the question itself. Keep a distinction between the primary text, contextual information, and your interpretation.",
    model:
      "A proposal about “power” is too broad to guide selection. A question about how three selection rituals reward visible performance narrows the evidence and invites comparison. If one ritual resists that pattern, the project should address it rather than quietly discard it.",
    criteria: [
      "My question and scope fit the evidence I actually read.",
      "The project’s structure follows a developing argument.",
      "My revision memo identifies a substantive change and its reason.",
    ],
    tasks: [
      "Use your saved project notes to write a proposal: question, selected chapters, provisional claim, and a competing explanation. Identify a gap in the evidence.",
      "Create an evidence archive with six entries from at least three milestones. Record location, exact wording or clear paraphrase, interpretation, and a limit for each.",
      "Build a reverse outline of a model passage’s argument, then plan your own sections. Give every section a claim and explain why it belongs in that position.",
      "Draft a sustained essay or a creative work with critical commentary. Build at least three developed sections and an ending that follows from the inquiry.",
      "Write a revision memo identifying a structural weakness, a counterexample, and a sentence-level habit. Revise each, preserving the previous draft.",
      "Revisit a previously unused passage. Write an addendum explaining whether it extends, limits, or overturns a central claim, and state the next question your project opens.",
    ],
    support: {
      teaching:
        "Narrow by a relationship, a small corpus, and a testable claim.",
      task: "Rewrite your topic as a question about how or when something changes across three named moments. Explain what would count as counterevidence.",
      model:
        "A project can be demanding without being sprawling. A bounded question permits close attention to the details that could disprove the first idea.",
    },
    challenge:
      "Add a second primary text with a genuine disagreement. Explain why the comparison belongs in the inquiry instead of serving as an ornamental quotation.",
  },
];
const lessonTitles = [
  "Read and investigate",
  "Test an interpretation",
  "Sentence and structure lab",
  "Develop the piece",
  "Revise with evidence",
  "Independent transfer",
];
function expand(u: UnitSeed): CourseUnit {
  const sessions: WorkshopSession[] = u.tasks.map((task, i) => ({
    title: lessonTitles[i],
    teaching:
      i === 0
        ? `${u.reading} ${u.teaching}`
        : i === 3
          ? "Bring forward your notes and sentence work. Make a complete first draft before opening the comparison. Your earlier work is available below."
          : i === 4
            ? "Read the first draft as someone who has not seen your notes. Make a substantive change to reasoning, structure, or evidence before polishing punctuation."
            : i === 5
              ? "Work with fresh evidence before reopening the example. Explain how the method transfers and where it needs changing."
              : u.teaching,
    task,
    model: u.model,
    review: u.criteria,
    transfer:
      i === 5
        ? u.challenge
        : `Apply today’s method to your linked project’s current reading. ${u.tasks[5]}`,
  }));
  return { ...u, sessions };
}
const vocabSeeds = [
  [
    "v-meaning",
    "Context and a precise meaning",
    "Meaning",
    "sprout",
    "shelter",
    "infer a meaning without assuming that every nearby word is a definition",
    "Identify a clue and an uncertainty. Replace the word with your best paraphrase, then test whether the sentence still makes sense.",
    "A clue constrains a meaning; it may not establish every shade of meaning. “Protection” may fit shelter, but the sentence must tell you whether it names a place or an action.",
  ],
  [
    "v-associations",
    "Word families and boundaries",
    "Vocabulary",
    "observe",
    "deliberate",
    "distinguish a definition, a synonym, an association, and an example",
    "Sort your connections by relationship. Give an example that fits the word and a near-example that does not. Explain the boundary.",
    "A nest may be associated with shelter without being a synonym for it. A synonym should fit the intended sense and grammatical role, not just bring the same topic to mind.",
  ],
  [
    "v-morphology",
    "Parts that help—and mislead",
    "Words",
    "benevolent",
    "ambiguous",
    "use meaningful parts as a hypothesis and verify the whole word",
    "Record the documented parts, their literal sense, and the current meaning. State where the literal reading is useful and where it becomes misleading.",
    "A word’s history does not dictate every present use. Check the source entry and an actual sentence before treating a familiar-looking sequence of letters as a meaningful root.",
  ],
  [
    "v-register",
    "Precision, register, and tone",
    "Revision",
    "meticulous",
    "ephemeral",
    "choose a word for a particular audience and distinguish near-synonyms",
    "Write the same idea for a friend, a formal report, and a literary narrator. Explain one change of register without assuming longer words are better.",
    "A precise word reduces ambiguity in a context. A rare word that distracts from the intended meaning is not automatically an improvement over a familiar one.",
  ],
  [
    "v-polysemy",
    "One word, different senses",
    "Vocabulary",
    "equivocal",
    "liminal",
    "separate contextual senses and avoid using a definition mechanically",
    "Compare a literal and a figurative use when the dictionary supports both. Identify the shared relation and the change in context. Do not invent an unsupported sense.",
    "The dictionary is evidence about documented senses, while a sentence shows which sense is active. A memorized first definition may not fit a later occurrence.",
  ],
  [
    "v-rare",
    "Rare words with a purpose",
    "Vocabulary",
    "anfractuous",
    "catachresis",
    "explain and use uncommon vocabulary without substituting ornament for thought",
    "Write a plain-language explanation, a justified example, and a tempting misuse. Explain why the misuse fails. Verify the term’s register and grammatical role.",
    "For a technical rhetorical term, an example must display the named mechanism. Merely using unusual language does not demonstrate that mechanism.",
  ],
  [
    "v-transfer",
    "A personal lexicon in use",
    "Revision",
    "quiddity",
    "palimpsest",
    "retain, retrieve, and apply words in a sustained piece",
    "Select words from different review dates. Retrieve each meaning before checking. Use only the words that earn their place, and explain why you rejected the others.",
    "A useful lexicon records mistakes and revised uses as well as definitions. Knowing when a word does not fit is part of precise use.",
  ],
];
const vocabulary: CourseUnit[] = vocabSeeds.map(
  ([id, title, skill, w1, w2, goal, method, model], i) => ({
    id,
    track: "Vocabulary",
    title,
    skill,
    diagnosticSkill:
      skill === "Words"
        ? "Words"
        : skill === "Revision"
          ? "Revision"
          : "Vocabulary",
    minGrade: 0,
    books: [],
    sources: ["retrieval", "foundations"],
    goal: `Learn to ${goal}.`,
    support: {
      teaching: "Return to one context and one word before comparing several.",
      task: "Write a possible meaning, underline the clue, and say what still needs checking. Compare only after trying.",
      model,
    },
    challenge:
      "Find a fresh occurrence in your current Gutenberg reading. Explain how its sense, grammar, and tone differ from the practice context.",
    sessions: [
      {
        title: "Infer before looking",
        teaching: `${method} Your placement determines the practice words; you may choose another collection.`,
        task: "For each of your three practice words, save an initial inference, the clue that led to it, and your uncertainty. Do not open the definition until you have attempted an explanation.",
        model,
        review: [
          "I identified a specific contextual clue.",
          "I distinguished an inference from a verified meaning.",
        ],
        transfer:
          "Repeat with one unfamiliar word from your current reading, recording its sentence and source location.",
      },
      {
        title: "Map and verify",
        teaching:
          "Compare your first inference with the source-linked entry. Use the word-parts note to distinguish a base, inflection, derivation, or historical root. Correct your own map rather than copying a definition.",
        task: `${method} For each word, record a known synonym or explain why none is exact. Separate associations from synonyms.`,
        model,
        review: [
          "My word map distinguishes kinds of connections.",
          "I verified a sense and corrected a misleading inference.",
        ],
        transfer:
          "Compare one word with a near-synonym in a new sentence. Explain where the substitute fails.",
      },
      {
        title: "Use, contrast, and explain",
        teaching:
          "An example should make the intended sense inferable. A near-miss tests the boundary. Keep the word’s grammatical role and register appropriate.",
        task: "Write an original example and a tempting misuse for each word. Explain why the second fails. Then write a short connected paragraph using only the words that fit naturally.",
        model,
        review: [
          "My examples show the intended senses.",
          "I explain the misuse precisely.",
        ],
        transfer:
          "Revise a sentence from your ongoing project using one word only if it improves precision. Explain a decision to keep a simpler word if that works better.",
      },
      {
        title: "Retrieve after a pause",
        teaching:
          "Return on a later day. Cover your notes, retrieve the meaning, and create a different example. Your existing word-practice schedule keeps returning words at spaced intervals.",
        task: "Without reopening your word map, explain each meaning and write a new context. Then compare and record which word needs another round. Do not count a copied definition as independent recall.",
        model,
        review: [
          "I attempted recall before checking.",
          "I identified a specific gap or a successful transfer.",
        ],
        transfer:
          "Explain one word aloud in everyday language, then write a fresh example with a different subject.",
      },
      {
        title: "Edit a small lexicon",
        teaching:
          "Build a record that helps future use: context, inference, verified meaning, connections, examples, and a corrected mistake.",
        task: "Assemble your three entries and revise a connected piece. Add a usage note for each word, including a situation where it would be a poor choice. Schedule any uncertain words for review in word practice.",
        model,
        review: [
          "Each entry includes a corrected misconception or boundary.",
          "My final piece uses words for meaning rather than display.",
        ],
        transfer:
          "Apply the same method to three words in another reading passage, then compare what transferred and what still needed reference help.",
      },
    ],
  }),
);
export const courseUnits: CourseUnit[] = [
  ...readers.map(expand),
  ...cultivators.map(expand),
  ...vocabulary,
];
