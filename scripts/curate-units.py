from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
units={}
def unit(id,title,scope,days,passageCreate,passageCompare,create,revise,stages):
 rows=[line.split('|') for line in stages.strip().splitlines()]
 assert all(len(r)==4 for r in rows),id
 assert len(days)==len(rows)+2,id
 units[id]={'title':title,'scope':scope,'passageCreate':passageCreate,'passageCompare':passageCompare,'create':create,'revise':revise,'stages':[{'title':r[0],'reading':r[1],'prompt':r[2],'creative':r[3],'day':days[n]} for n,r in enumerate(rows)],'createDay':days[-2],'reviseDay':days[-1]}
unit('peter','Peter’s choices','Whole story',[0,1,3,4],
 'Draw the sand-bank home and write two original sentences explaining how the root shelters the rabbits.',
 'A reader calls the home cozy; another calls it hidden. Which details could support each description?',
 'Make a three-scene account of Peter’s departure, escape, and return. Connect each change of feeling to something he does.',
 'Revisit your last scene. Does it show Peter’s experience, or only repeat the narrator’s ending? Add a detail and explain your choice.',
 '''Leaving the sand-bank|Opening through Peter’s first encounter with Mr. McGregor|How do Peter and his siblings respond differently to their mother’s warning?|Draw two routes from the sand-bank and explain the choices behind them.
Finding a way home|Finish the story|Which actions help Peter escape, and which make his situation harder?|Write a short conversation in which Peter explains one mistake and one resourceful choice.''')
unit('alice','Rules in Wonderland','Whole book',[2,5,8,11,13,15],
 'Write two sentences that swap the doer and receiver of an action, as Alice swaps cats and bats. Explain the difference in meaning.',
 'Does the reversal show that language is meaningless, or that Alice cannot judge the answers? Test both ideas against the narrator’s wording.',
 'Create a guide to three Wonderland rules. For each rule, show who uses it, whom it helps, and how Alice questions it.',
 'Revise one rule after comparing the trial with an earlier encounter. Explain whether Alice’s response has changed.',
 '''Changing size|Chapters I–III|How do changes in Alice’s body affect her confidence about who she is?|Annotate a size-change chart with Alice’s questions about herself.
Unsteady language|Chapters IV–VI|How do the Caterpillar and the Cheshire Cat make Alice defend her assumptions?|Write a dialogue in which Alice challenges one answer she receives.
Rules at play|Chapters VII–IX|Who controls the rules at tea and croquet, and what makes those rules hard to follow?|Design a rule sheet with notes showing whose interests each rule serves.
Judging evidence|Chapters X–XII|How does Alice’s response to the trial compare with her earlier obedience?|Write a closing argument that distinguishes evidence from the court’s assertions.''')
unit('willows','Ways of belonging','Whole book',[3,7,11,15,18,20],
 'Storyboard the cautious looks and Rat’s invitation. Add a caption explaining what cannot yet be known about the friendship.',
 'The animals may be cautious because they are unfriendly or because they are strangers. Which wording leaves room for each reading?',
 'Create an annotated map of the riverbank, Wild Wood, Mole’s home, and Toad Hall. Explain how each place changes the meaning of belonging.',
 'Revise the map to include a character who feels excluded. Explain how that complicates its picture of home.',
 '''The river and the road|Chapters I–III|What do Rat, Mole, and Toad each seek in a journey?|Draw three travel invitations, using a detail that reveals each character’s values.
Shelter and responsibility|Chapters IV–VI|How do Badger’s hospitality and the friends’ intervention with Toad differ?|Write two house rules and explain who would welcome or resist them.
Longing and escape|Chapters VII–IX|How do Mole’s search, Toad’s escape, and Rat’s longing complicate loyalty?|Create a conversation between staying and leaving, grounded in two scenes.
Returning home|Chapters X–XII|Does reclaiming Toad Hall change Toad, or only his circumstances?|Annotate a celebration speech to show sincerity, performance, or both.''')
unit('garden','An enclosed place changes','Whole book',[3,6,10,14,18,21,23],
 'Make an annotated sketch of the garden walls and rose stems. Explain how the same details can feel protective or confining.',
 'One reader emphasizes enclosure; another notices possible growth. Test both readings against the leafless, matted stems.',
 'Create a garden journal connecting changes in the place with changes in Mary and Colin. Include a page that questions the novel’s account of illness or disability.',
 'Revise any claim that treats attitude as a medical cure. Separate the novel’s symbolism from a claim about real people.',
 '''Arriving at Misselthwaite|Chapters I–VI|How does the narrator encourage and complicate our first judgment of Mary?|Write a first-impression note, marking where the narrator supplies judgment rather than action.
Finding an entrance|Chapters VII–XII|How do the robin, key, and hidden door change Mary’s attention to her surroundings?|Create a discovery map linking each object to a change in Mary’s behavior.
Meeting Colin|Chapters XIII–XVIII|How do Mary and Colin use anger, secrecy, and conversation differently?|Write two versions of the same encounter, noting what each child understands.
Working together|Chapters XIX–XXIII|What kinds of work and companionship contribute to change in the garden?|Make an evidence chart separating physical work, friendship, and the characters’ explanations.
The return|Chapters XXIV–XXVII|What does Mr. Craven’s return resolve, and what assumptions remain open to criticism?|Write an afterword that honors growth while questioning one limitation in the ending.''')
unit('women','Ambition and obligation','Whole book',[5,10,17,24,31,34,36],
 'Write an unsent note from Jo about submitting her stories. Preserve both her wish to try and her fear of disappointing others.',
 'Is Jo protecting herself, her family, or both? Compare the possibilities using the reasons she gives.',
 'Curate an exhibition of the four sisters’ ambitions. Pair each early hope with a later choice and explain the gains and costs.',
 'Revise one exhibit that calls a choice simply a success or failure. Include a competing value the sister must consider.',
 '''Naming hopes|Chapters I–IX|How do the sisters define wealth, work, and generosity differently?|Design four calling cards that reveal ambitions through a chosen object.
Trying public lives|Chapters X–XVII|How do performance, publishing, and friendship test private hopes?|Write an editor’s note on Jo’s first submission without assuming publication settles her identity.
Illness and change|Chapters XVIII–XXIII|How do fear and care change the sisters’ everyday disagreements?|Trace a repeated household action that acquires a different meaning.
Adult expectations|Chapters XXIV–XXXV|How do marriage, art, and paid work redistribute independence?|Write a debate between two sisters about a particular adult choice.
Revisiting childhood hopes|Chapters XXXVI–XLVII|How does the ending fulfill and revise the sisters’ early ambitions?|Create paired labels for an early dream and its later form.''')
unit('frankenstein','Who owes care?','Whole book',[3,8,13,18,23,26,28],
 'Write a reply from Walton’s sister that asks two questions his confident letter does not settle.',
 'Does Walton’s reassurance reveal confidence or a need to persuade himself? Examine his language before deciding.',
 'Build a dossier of Walton’s, Victor’s, and the creature’s competing accounts of responsibility. Include a reason to question each narrator.',
 'Revise the dossier’s conclusion so it distinguishes explaining an action from excusing its harm.',
 '''Walton and Victor|Letters I–IV; Chapters I–V|How do Walton and Victor each describe ambition before its costs become clear?|Create paired application letters for their enterprises, annotating omissions.
Consequences and testimony|Chapters VI–X|What does Victor know that others do not, and what responsibilities follow?|Write an evidence timeline with a second column for facts Victor withholds.
The creature’s education|Chapters XI–XVI|How do observation, language, and rejection shape the creature’s account of himself?|Make a learning notebook separating what the creature observes from what he concludes.
Promises and retaliation|Chapters XVII–XXI|How do the two speakers frame their obligations during the demand for a companion?|Write a mediated exchange that identifies incompatible claims without endorsing violence.
The frame returns|Chapters XXII–XXIV and Walton’s concluding letters|How does the return to Walton change the way we judge Victor’s story?|Write a decision memo for Walton using both the crew’s needs and Victor’s example.''')
unit('aesop','Who writes the moral?','Three selected fables',[0,2,4,6,7],
 'Draw the pitcher before and after the pebbles. Write a moral that follows from what the crow actually does.',
 'A moral about patience differs from one about ingenuity. What evidence supports each, and which is more precise here?',
 'Write a new fable about solving a small problem. Add a note comparing its cause and effect with the crow, tortoise, or mouse.',
 'Revise a moral that could fit any story. Make it depend on your characters’ particular choices.',
 '''A practical idea|The Crow and the Pitcher|What makes the crow’s solution a change of method rather than simply more effort?|Make a sequence diagram and explain why each step changes the water level.
An uneven contest|The Hare and the Tortoise|Does the outcome depend more on the tortoise’s persistence or the hare’s choice?|Stage a post-race interview that gives each animal a defensible account.
Unexpected help|The Lion and the Mouse|How does the story change the meaning of strength?|Draw a two-panel reversal, with captions grounded in the animals’ actions.''')
unit('verses','A child’s changing view','Three selected poems',[0,2,4,6,7],
 'Write a short poem about another repeated movement. Use a change of viewpoint as the swing poem does.',
 'Does repetition make the swing feel predictable or exhilarating? Read the repeated phrases aloud to test both effects.',
 'Make a three-poem illustrated booklet about movement and scale, explaining one technique borrowed from each selected poem.',
 'Revise a line whose rhythm does not serve its movement. Read the original and revision aloud and explain the difference.',
 '''Above and below|The Swing|How do upward and downward views organize the poem?|Draw two views from the swing and attach words that justify each.
A moving window|From a Railway Carriage|How does the poem make scenery pass quickly?|Make a sequence of glimpses, then explain why their order matters.
A small explorer|My Shadow|How does the child try to explain the shadow’s changing behavior?|Write a conversation between a curious child and a shadow, marking your inventions.''')
unit('velveteen','Becoming real','Whole story',[0,2,4,6,7],
 'Write the Rabbit’s revised explanation of Real after hearing the Skin Horse. Use his own uncertainty rather than an adult definition.',
 'The Rabbit begins with mechanical features; the Skin Horse describes a relationship. What does each definition help its speaker understand?',
 'Create three versions of the word real as the Rabbit understands it at different points. Ground each in a scene.',
 'Revise your final definition to acknowledge both affection and loss; avoid treating suffering as something a person must accept to deserve love.',
 '''A question in the nursery|Opening through the Skin Horse’s explanation of Real|What kinds of value do the toys assign to one another?|Write two museum labels for the same Rabbit: one about manufacture, one about relationship.
Living with the Boy|The Rabbit becomes the Boy’s companion through the illness|How do wear and familiarity acquire meaning for the Rabbit?|Draw a worn object and annotate which marks tell a story of use.
Loss and transformation|From the order to burn the toys through the ending|Does the final transformation replace or preserve the Rabbit’s earlier reality?|Write an ending note that supports two possible readings.''')
unit('oz','What the companions already have','Whole book',[3,6,10,14,17,19],
 'Write a dialogue in which Dorothy and the Scarecrow define a good home without dismissing one another.',
 'Dorothy values attachment; the Scarecrow emphasizes pleasant surroundings. What experiences make each view understandable?',
 'Create a companion guide contrasting each traveler’s stated lack with actions that challenge it. End with Dorothy’s changing route home.',
 'Revise an entry that treats a label or gift as proof of an ability. Add behavioral evidence and consider an alternative reading.',
 '''Setting out|Chapters I–VI|How do the travelers describe what they lack, and what do their actions suggest?|Make paired columns headed claimed lack and observed action.
Helping on the road|Chapters VII–XII|Which obstacles are solved through cooperation rather than one hero’s strength?|Storyboard a rescue and explain each companion’s contribution.
Meeting the Wizard|Chapters XIII–XVIII|What changes when the Wizard’s authority is exposed?|Write two accounts of the same audience: a visitor’s impression and a backstage account.
Finding a way home|Chapters XIX–XXIV|How does Dorothy’s final discovery change the meaning of the whole journey?|Map a practical route and an emotional route, explaining where they differ.''')
unit('happy-prince','Beauty and public judgment','Three selected tales',[2,4,6,8,10],
 'Write a replacement comment for the Councillor that reveals a different motive. Explain which part is invention.',
 'Is the Councillor evaluating the statue or managing his reputation? Consider how the narrator lets us judge him.',
 'Create a small exhibition comparing public praise with actual care in the Prince, the Nightingale, and the Giant stories.',
 'Revise an exhibit that reduces a tale to one moral. Include a cost, contradiction, or uneasy ending.',
 '''A statue sees suffering|The Happy Prince|How do material beauty and ethical value come apart?|Write two valuations of the statue, one official and one attentive to its actions.
An unnoticed sacrifice|The Nightingale and the Rose|What do the Student and the Nightingale each believe love requires?|Create a dialogue between their accounts, with references to the ending.
A changing boundary|The Selfish Giant|How does the garden wall change the relationships around it?|Draw the garden at two moments and discuss the Christian symbolism as a literary choice.''')
unit('wonder-book','Wishes and consequences','Three selected myths',[2,5,8,10,12],
 'Write a gift proposal for Midas’s daughter that exposes a difference between what Midas values and what she might need.',
 'Midas claims to seek wealth for his daughter. How does the narrator complicate that explanation?',
 'Create a cabinet of consequential objects: gold, Pandora’s box, and the pitcher. Explain how a different choice changes each object’s role.',
 'Revise your cabinet notes to distinguish Hawthorne’s retellings from universal lessons or a single authoritative version of Greek myth.',
 '''A wish made literal|The Golden Touch, including its frame|How does Midas’s wish reveal a contradiction in what he loves?|Annotate three objects whose value changes after the wish.
Curiosity and a prohibition|The Paradise of Children, including its frame|How does the narrator distribute responsibility for opening the box?|Stage a discussion that gives more than one character a question to answer.
Hospitality and plenty|The Miraculous Pitcher, including its frame|What makes hospitality valuable when material resources are scarce?|Design a table setting whose labels explain the hosts’ choices.''')
unit('black-beauty','A life told by a horse','Whole book',[4,9,14,19,22,24],
 'Draw the meadow from the horse’s perspective. Add two annotations about needs a human visitor might miss.',
 'Does the opening emphasize freedom, protection, or both? Test your claim against the boundaries and the mother’s presence.',
 'Create a care handbook narrated by Black Beauty, using four episodes to distinguish convenience for humans from welfare for horses.',
 'Revise a recommendation that treats the horse as a human in costume. Connect it to a concrete need and acknowledge anthropomorphism.',
 '''Learning what care means|Chapters 1–12|How do Beauty’s mother and his early handlers shape his expectations?|Write a glossary of care from Beauty’s point of view.
Good intentions and harmful customs|Chapters 13–25|When do fashion, pride, or haste override the horse’s needs?|Prepare an annotated comparison of two handling practices.
Work and ownership|Chapters 26–40|How does a change of owner alter Beauty’s control over his daily life?|Make a workday schedule with notes about who makes each decision.
Wear, loss, and refuge|Chapters 41–49|What does the ending resolve, and what suffering does it ask us to remember?|Write an afterword that connects the final home with the opening meadow.''')
unit('anne','Imagination in company','Whole book',[4,8,12,17,22,25,27],
 'Design Anne’s and Marilla’s versions of a bedroom. Explain two choices using the conversation rather than stereotypes.',
 'Is a bedroom only practical, or can dreaming be a practical need? Explain the two characters’ positions without making one foolish.',
 'Create an atlas of Anne’s renamed places, friendships, and ambitions. Show where imagination helps and where it needs correction.',
 'Revise a label that confuses imagination with inaccuracy. Include a scene in which Anne learns from another person.',
 '''Arriving and being judged|Chapters I–VIII|How do Anne and Marilla interpret the same arrival differently?|Write two arrival records using details each would notice.
Belonging and mistakes|Chapters IX–XVI|How does Anne’s wish to belong influence both friendships and mishaps?|Create a cause-and-consequence map for one misunderstanding.
Making room for others|Chapters XVII–XXIV|When does Anne’s imagination support practical care for someone else?|Write a scene note contrasting dramatic language with useful action.
Ambition and rivalry|Chapters XXV–XXXII|How does rivalry with Gilbert shape Anne’s choices?|Write a debate between the benefits and costs of competition.
A changed future|Chapters XXXIII–XXXVIII|What makes Anne’s final decision a revision of ambition rather than its simple disappearance?|Compare an early imagined future with her chosen next step.''')
unit('treasure','Trust on a changing map','Whole book',[3,7,11,15,19,22,24],
 'Write a description of the captain from a second observer’s viewpoint, separating visible details from guesses.',
 'Do the scars establish danger, experience, or both? Explain what an appearance cannot prove about a person.',
 'Make a trust map of Jim, Silver, and the expedition. Attach evidence at three points when your judgment changes.',
 'Revise an early judgment using later evidence without pretending Jim already knew the ending.',
 '''The map and the expedition|Chapters I–VI|How does the map turn private danger into a shared enterprise?|Create a chain showing who learns what about the treasure.
Listening aboard ship|Chapters VII–XII|How does overheard speech change Jim’s understanding of Silver?|Write two versions of Silver’s reputation, before and after the apple-barrel scene.
Changing sides|Chapters XIII–XXI|How do the island’s geography and competing loyalties shape decisions?|Annotate a map with a decision whose risk depends on its location.
Jim acts alone|Chapters XXII–XXVII|What does Jim gain and risk by acting without the group?|Write a decision memo that includes a plausible alternative.
Treasure and return|Chapters XXVIII–XXXIV|How does the ending complicate a simple victory story?|Write a return inventory including an emotional cost that cannot be counted in coins.''')
unit('dickinson','Small poems, large claims','Three selected poems',[1,3,5,7,9],
 'Create a visual reading of food and wings in A Book. Explain how each metaphor describes a different kind of change.',
 'Does the book remove poverty, or change the reader’s experience of it? Examine the distinction in the poem’s claims.',
 'Curate a three-poem sequence on value: reading, success, and joy in nature. Explain how changing the order changes the conversation.',
 'Revise one interpretation to distinguish the speaker’s metaphor from a literal claim. Note this edition’s editorial punctuation.',
 '''Reading as nourishment|A Book, beginning He ate and drank the precious words|How do the poem’s metaphors connect reading with bodily and imaginative freedom?|Design two facing pages that separate and then connect the food and flight images.
Knowing through lack|Success is counted sweetest|How does the final battlefield image complicate the opening generalization?|Write a response that tests the claim against the cost of its example.
Intoxication without liquor|I taste a liquor never brewed|How does the extended drinking metaphor transform a scene in nature?|Annotate the metaphor’s shifting roles and explain one surprising choice.''')
unit('holmes','Observation and its limits','Three selected stories',[3,6,9,12,14],
 'Invent a fair observation test and explain what it measures better than Holmes’s staircase question, and what it still misses.',
 'Does counting steps prove superior observation in every situation? Explain what Holmes’s example can and cannot establish.',
 'Prepare three case files distinguishing a clue, an inference, and an assumption in each mystery. Include one revision to Holmes’s judgment.',
 'Revise a file that gives the detective knowledge before he acquires it. Identify a limit imposed by Watson’s narration.',
 '''Reading an opponent|A Scandal in Bohemia|How do Holmes’s expectations about Irene Adler affect his investigation?|Write an evidence log with a separate column for assumptions about gender or status.
An improbable offer|The Red-Headed League|How does an apparently irrelevant detail acquire meaning later?|Make a clue trail that distinguishes what Watson notices from what Holmes infers.
A promise of employment|The Copper Beeches|How do Violet Hunter’s observations influence the case?|Write a recommendation based on her evidence before the mystery is resolved.''')
unit('time-machine','Progress under examination','Whole book',[3,6,9,12,15,17],
 'Write a skeptical listener’s reply to the Time Traveller. Ask about a gap in persuasion without treating the fiction as a physics textbook.',
 'The young man says the explanation is clear while struggling with his cigar. Could the response be sincere, distracted, or ironic?',
 'Create an exhibit of the Time Traveller’s changing hypotheses about the future. Show the evidence that forces each revision.',
 'Revise an exhibit that treats a first hypothesis as established fact. End by distinguishing the frame narrator’s evidence from the traveler’s claims.',
 '''An argument and a demonstration|Chapters I–IV|How does the social setting shape the reception of the machine?|Stage a short exchange between a confident inventor and a careful listener.
An attractive first explanation|Chapters V–VII|What does the traveler initially infer about the Eloi, and what unsettles that inference?|Create a field notebook with separate observations and hypotheses.
A second society|Chapters VIII–XI|How do the Morlocks change the traveler’s account of progress and class?|Draw two connected social diagrams and explain a relationship between them.
Further time and the frame|Chapters XII–XVI and Epilogue|What kinds of certainty remain when the traveler’s account ends?|Write a museum label for the flowers that acknowledges both evidence and uncertainty.''')
unit('midsummer','Imagination on stage','Whole play',[2,5,8,11,14,16],
 'Stage Theseus’s six lines twice, once admiringly and once skeptically. Explain which words and performance choices support each.',
 'Does giving airy nothing a name diminish art or describe its power? Compare both readings in the context of Theseus’s speech.',
 'Create a director’s notebook connecting the lovers’ transformations, the players’ performance, and the court’s judgments of imagination.',
 'Revise a scene plan that makes enchantment harmless by default. Consider consent, power, and a character who cannot control the situation.',
 '''Rules in Athens|Act I|How do the lovers and the mechanicals negotiate different kinds of authority?|Write parallel rehearsal rules for a family dispute and an amateur play.
Interventions in the wood|Act II|How do Oberon and Puck frame actions that others have not chosen?|Annotate a plan showing who knows about the enchantment.
Misreading one another|Act III|How does dramatic irony change our response to the lovers’ confusion?|Stage one misunderstanding with notes separating audience knowledge from character knowledge.
Waking and performing|Acts IV–V|How does the final play-within-a-play invite us to judge both performers and spectators?|Write a review of the court as an audience, citing its interruptions.''')
unit('pride','Reading people twice','Whole book',[5,11,17,23,29,32,34],
 'Rewrite the opening as a family’s private wish, then explain what is lost when the narrator’s irony disappears.',
 'The opening claims universality but the second paragraph centers families’ wishes. Whose belief is being reported, and whose is being questioned?',
 'Build an annotated sequence of Elizabeth’s judgments of Darcy and Wickham. Mark the evidence available at each stage and a later correction.',
 'Revise an explanation that calls Elizabeth simply wrong or Darcy simply right. Distinguish an accurate observation from an unjustified inference.',
 '''First impressions|Chapters 1–12|How do conversation and social position shape judgments before characters know one another well?|Create a first-impressions ledger with evidence and unanswered questions.
Offers and expectations|Chapters 13–24|How do Collins’s proposal and Charlotte’s decision expose different ideas about security?|Write a dialogue in which Charlotte explains a value Elizabeth initially overlooks.
A proposal and a letter|Chapters 25–36|What changes when Elizabeth must reread her own earlier judgments?|Annotate three claims in Darcy’s letter with reasons to examine rather than instantly accept them.
New settings, new evidence|Chapters 37–48|How does Pemberley alter Elizabeth’s information without proving every claim about Darcy?|Design a guidebook page separating objects, testimony, and inference.
Consequences and reconsideration|Chapters 49–61|What kinds of change make the final relationships possible?|Write an afterword that identifies both learning and remaining social constraints.''')
unit('earnest','The performance of sincerity','Whole play',[2,5,8,10,12],
 'Write a short exchange in which a character uses a truthful sentence to avoid being candid. Explain its connection to Jack and Algernon.',
 'Jack describes a sustained deception as pure and simple truth. Does Algernon expose the contradiction or turn it into an excuse of his own?',
 'Create a performance notebook tracing the names, diaries, and invented people that characters use to manage reputation.',
 'Revise a comic scene so the audience can identify the gap between literal wording and social motive without an explanatory speech.',
 '''An invented brother|First Act|How do Jack and Algernon use invented identities to negotiate obligation?|Make an identity chart that distinguishes a claim, a motive, and its audience.
Competing stories|Second Act|How do diaries and names give invented events an appearance of authority?|Stage a meeting with two conflicting records visible to the audience.
A convenient resolution|Third Act|Does the ending reward honesty, coincidence, social position, or a mixture?|Write a review arguing for one reading while addressing a rival explanation.''')
unit('douglass','Literacy, power, and testimony','Whole narrative',[3,7,11,15,19,22,24],
 'Create a map of Douglass’s learning network, explaining how time, books, relationships, and restricted movement interact.',
 'The boys help, but Douglass organizes opportunities to learn. How does the sentence structure preserve his agency?',
 'Write an evidence-based essay on literacy as both opportunity and burden in the narrative. Include Douglass’s choices about what to reveal and withhold.',
 'Revise any sentence that credits an institution or helper while erasing Douglass’s own deliberate action. Preserve the historical reality of coercion.',
 '''Authority and violence|Preface, letter, and Chapters I–III|How do the prefatory endorsements and Douglass’s opening establish different kinds of authority?|Annotate a page distinguishing the author’s testimony from an endorser’s claims.
Movement and household power|Chapters IV–VI|How does moving between places expose different forms of the same institution?|Map changes in power without treating one comparatively less violent setting as freedom.
Learning and its costs|Chapters VII–VIII|Why can increased understanding intensify suffering as well as possibility?|Trace a passage in which literacy changes Douglass’s interpretation of his condition.
Resistance and collective learning|Chapters IX–X|How does Douglass connect individual resistance with relationships and teaching?|Write a commentary on agency that includes both action and constraint.
Freedom and disclosure|Chapter XI and Appendix|Why does Douglass withhold some details and distinguish religious belief from slaveholding religion?|Write an editorial note explaining how ethical limits on disclosure can strengthen testimony.''')
unit('heidi','Two places called home','Whole book',[3,7,11,15,18,20],
 'Make a map of the opening climb with notes explaining how the setting changes as Heidi approaches the mountain.',
 'Does the steep path feel threatening, inviting, or both? Connect your judgment to the narrator’s descriptions.',
 'Create a double-sided guide to Heidi’s mountain and Frankfurt lives, comparing freedom, relationships, learning, and exclusion.',
 'Revise a comparison that treats one place or disability as a simple problem to be cured. Separate the novel’s beliefs from claims about real bodies.',
 '''An unfamiliar home|Chapters I–V|How do Heidi and the adults revise their expectations of one another?|Make an arrival map with two changing judgments.
Life in Frankfurt|Chapters VI–XII|How do rules and kindness affect Heidi differently in the city?|Write a letter that explains a need which a comfortable room does not meet.
Returning with new understanding|Chapters XIII–XIX|What does Heidi bring back besides a wish to return?|Draw a network of help showing that Heidi both gives and receives care.
Visitors and change|Chapters XX–XXIII|How do jealousy and hospitality influence the ending?|Write a response that questions one easy explanation of the changes in Clara’s life.''')
unit('railway','Reading signals and people','Whole book',[3,6,9,12,15,17],
 'Describe the opening house from a child’s viewpoint after leaving it. Explain which comfort would suddenly seem important.',
 'The ordinary house may signal security or a way of life the story will disrupt. What work does the opening contrast do?',
 'Create a railway casebook of three misunderstandings or rescues, distinguishing visible signs, inference, and action.',
 'Revise a case in which you inferred a person’s motives too quickly. Include the evidence that changes the children’s judgment.',
 '''A changed household|Chapters I–III|What do the children understand about the move, and what remains outside their knowledge?|Write a two-column diary of observations and unanswered questions.
Help and judgment|Chapters IV–VII|How do the children decide when to act on behalf of another person?|Create a signal diagram showing how information reaches those who need it.
Pride and secrecy|Chapters VIII–X|Why can an offer of help feel unwelcome to Perks, and how does this complicate kindness?|Write two accounts of the birthday gifts, preserving different perspectives.
Connecting stories|Chapters XI–XIV|How do earlier relationships make the reunion possible?|Map a chain of assistance with a note about each person’s agency.''')
unit('jungle','Membership and the law','Four selected stories',[3,6,9,12,15,17],
 'Draw the cave as a family home and a predator’s home. Explain two details that sustain both descriptions.',
 'Human-like family routines can invite identification without making wolves human. How does the opening manage that balance?',
 'Write a charter for a fictional animal community, then annotate how Mowgli’s experiences and Rikki’s story shaped its disputed rules.',
 'Revise a rule that simply rewards the strongest member. Explain how your charter addresses belonging and unequal power.',
 '''Entering the pack|Mowgli’s Brothers|Who speaks for Mowgli, and what makes membership negotiable?|Create a council record separating each speaker’s claim and interest.
Another society|Kaa’s Hunting|How does the Bandar-log episode complicate freedom without responsibility?|Write a guide that compares the groups without treating the narrator’s hierarchies as neutral fact.
Between communities|Tiger! Tiger!|Why does belonging among humans become difficult for Mowgli?|Make a boundary map of acceptance and rejection, supported by incidents.
A household defender|Rikki-Tikki-Tavi|How does the household viewpoint shape which animals appear threatening?|Retell a brief encounter from another animal’s position and explain the ethical change.''')
unit('blue-fairy','Promises in fairy tales','Three selected tales',[2,5,8,11,13],
 'Make an inventory of the merchant family’s wants. Add a question about a need that wealth may not meet.',
 'Does the opening celebrate abundance or prepare us to question it? Attend to what the children expect.',
 'Create a book of three difficult bargains, comparing what Cinderella, Beauty, and the miller’s daughter can choose.',
 'Revise a retelling that removes a character’s difficult choice without explaining the consequence. Name the edition you are responding to.',
 '''Help and recognition|Cinderella; or, The Little Glass Slipper|What does Cinderella do herself, and what depends on others recognizing her?|Annotate a transformation scene to distinguish agency from magical assistance.
A dangerous bargain|Rumpelstiltzkin|How do boasting and unequal power create a promise that is hard to escape?|Write a record of who commits whom to each obligation.
Appearance and obligation|Beauty and the Beast|How does Beauty’s understanding change, and what pressures limit her freedom?|Design two portraits whose captions explain a changed judgment.''')
unit('five-children','The cost of a wish','Whole book',[3,6,9,12,15,17],
 'Write a description of arriving at the house that makes impatience visible through repeated observations.',
 'Do the children’s questions make the journey exciting or tedious? Consider the narrator’s stance toward their expectations.',
 'Create a wish-design notebook showing an intended result, an overlooked consequence, and a revised wish for three episodes.',
 'Revise one wish to acknowledge another person affected by it. Critique the racist assumptions in the later adventure explicitly.',
 '''An unexpected bargain|Chapters 1–3|What do the first wishes reveal about the gap between a wish and a usable outcome?|Write a wish contract that names a missing condition.
Powers with limits|Chapters 4–7|How do the children respond when power does not provide food, shelter, or foresight?|Make a practical needs checklist for a fantastical situation.
Changing age and status|Chapters 8–9|How do wishes about being older confuse size or authority with judgment?|Write a conversation between the wished-for self and the original child.
The final wish|Chapters 10–11|How does the ending change the children’s attitude toward wishes? Examine the racial stereotypes in Chapter 10 critically.|Rewrite a short framing note to challenge a harmful assumption without pretending it was absent.''')
unit('princess-goblin','Following a thread','Whole book',[3,7,11,15,18,20],
 'Draw Irene’s two mountain homes and explain how their positions suggest both protection and separation.',
 'A grand palace need not provide the same kind of security as a trusted relationship. What does the opening let us infer, and what must we wait to learn?',
 'Make a paired clue book tracing Irene’s thread and Curdie’s investigation. Explain where trust and observation cooperate or conflict.',
 'Revise a claim that equates not seeing with proof of absence. Also identify a moment when a character needs reasons to trust.',
 '''Meeting hidden worlds|Chapters 1–8|How do Irene and Curdie acquire knowledge that other people doubt?|Create two witness statements with the limits of each witness’s knowledge.
Plans above and below|Chapters 9–16|How do the goblins’ plans and the grandmother’s thread create different kinds of anticipation?|Draw parallel paths, labeling what the reader knows before each child.
Trust under strain|Chapters 17–24|Why can rescue fail to produce shared understanding?|Stage a disagreement in which both children refer to their own experience.
Converging paths|Chapters 25–32|How do separate forms of knowledge contribute to the outcome?|Write a conclusion that preserves a remaining uncertainty about the grandmother.''')
unit('peter-pan','Remembering and growing up','Whole book',[3,7,11,15,18,20],
 'Write a response to the opening exception: what might be gained and lost by never growing up?',
 'Wendy and her mother may desire different kinds of permanence. How does the narrator complicate a simple celebration of childhood?',
 'Create a Neverland memory book in which each page contrasts an adventure with something Peter, Wendy, or the Lost Boys forget.',
 'Revise a page that treats forgetting as purely delightful. Address the racial and gender stereotypes shaping the imagined island.',
 '''Leaving the nursery|Chapters I–IV|How does the desire for adventure depend on the existence of a home to leave?|Write an invitation to Neverland with an honest account of what it omits.
An imagined household|Chapters V–IX|What roles do the children reproduce even in a world without ordinary adults?|Create a cast list that questions the assignment of domestic and heroic roles.
Stories and danger|Chapters X–XIII|How does Wendy’s story challenge Peter’s account of family and return?|Write a listening diary distinguishing each character’s response.
Returning and forgetting|Chapters XIV–XVII|What does the ending suggest about memory, loss, and generations?|Design two final pages, one from Wendy’s perspective and one from Peter’s.''')
unit('looking-glass','Who owns a meaning?','Whole book',[3,6,9,12,15,17],
 'Write a playful defense of the black kitten that distinguishes evidence from the narrator’s confident blame.',
 'Does a confident voice make the argument about the white kitten convincing? Identify what the narrator actually establishes.',
 'Create an illustrated dictionary of five Looking-Glass expressions, with competing definitions and notes about who claims authority.',
 'Revise an entry that assumes a speaker can settle meaning by command. Include another character’s response.',
 '''A world with a game plan|Chapters I–III|How do the mirror and chessboard make familiar rules strange?|Draw a route with notes about rules Alice discovers rather than chooses.
Names and stories|Chapters IV–VI|How do Tweedledum, Tweedledee, and Humpty Dumpty challenge Alice’s control over meaning?|Write a disputed dictionary entry with two speakers’ explanations.
Performance and invention|Chapters VII–IX|How do songs, inventions, and ceremonies complicate Alice’s apparent progress?|Design an invention and explain its debt to the White Knight’s way of reasoning.
Whose dream?|Chapters X–XII and closing poem|How does the ending unsettle the ownership of Alice’s experience?|Write two short endings that make different dreamers central, then justify each.''')
unit('pinocchio','Promises and growing up','Whole book',[4,9,14,19,22,24],
 'Begin a story with an ordinary object instead of an expected hero. Explain how your opening answers Collodi’s interruption.',
 'The narrator both addresses and corrects imagined children. How does that establish a relationship with the audience?',
 'Create a promise ledger tracing Pinocchio’s commitments, temptations, harms, and acts of care across the story.',
 'Revise a ledger entry that calls punishment the same thing as learning. Identify the action that demonstrates a change of understanding.',
 '''A puppet enters the world|Chapters 1–9|How do hunger, curiosity, and impulsiveness shape Pinocchio’s earliest decisions?|Make a cause-and-effect chain that includes needs as well as mistakes.
Offers that mislead|Chapters 10–18|Why do the Fox and Cat’s offers appeal to Pinocchio, and what clues does he miss?|Create an annotated advertisement exposing the promise and its hidden cost.
Promises tested|Chapters 19–29|How does the story distinguish spoken intention from sustained action?|Write two diary entries showing a promise before and after a difficult choice.
Transformation and care|Chapters 30–36|What makes the final transformation more than a change of appearance?|Write an account of growing up that foregrounds care for Geppetto.''')
unit('pollyanna','Gladness and its limits','Whole book',[3,7,11,15,18,20],
 'Write Nancy’s observation note about the hurried entrance. Separate what she sees from what she guesses.',
 'Repeated insistence that Miss Polly never hurries makes this exception meaningful. What does habit help Nancy notice?',
 'Create a collection of conversations showing when the glad game connects people and when someone needs a different response.',
 'Revise a conversation that pressures a hurt person to be cheerful. Explain how your version acknowledges sadness while allowing hope.',
 '''Arriving under rules|Chapters I–VIII|How do Pollyanna and her aunt interpret the same obligations differently?|Design a household rule sheet with a margin for Pollyanna’s responses.
A game in the community|Chapters IX–XVI|How does the glad game work differently with different neighbors?|Write a comparative interview with two recipients of Pollyanna’s attention.
Understanding other people|Chapters XVII–XXIV|What does Pollyanna misunderstand even when her intentions are generous?|Make a kindness map that includes an unintended effect.
When gladness is difficult|Chapters XXV–XXXII|How does the injury test the game and the community’s responsibility to Pollyanna?|Write an ending note that avoids treating optimism as a medical cure.''')
unit('rebecca','Voice and expectation','Whole book',[4,9,14,19,22,24],
 'Write a travel sketch that lets a driver’s competing duties emerge through actions rather than a character label.',
 'Does the driver’s relaxed posture mean carelessness, comfort, or experience? Weigh it against his attention to the mail and horses.',
 'Create a portfolio of Rebecca’s developing voice, pairing a creative ambition with a social expectation at three points.',
 'Revise an entry that describes fitting in as simply becoming quiet. Show how Rebecca negotiates a particular responsibility.',
 '''The unexpected niece|Chapters I–VIII|How do the aunts’ expectations influence their response to Rebecca?|Write two introductions to the same child, showing the observer’s values.
Making a place|Chapters IX–XVI|How do imagination and practical resourcefulness help Rebecca form relationships?|Create a scene study of a problem she handles through language.
Learning and public voice|Chapters XVII–XXIV|How does education change the audience for Rebecca’s talents?|Write an editor’s letter discussing a strength and a risk in her expression.
A future reconsidered|Chapters XXV–XXXI|How do family obligations affect Rebecca’s possibilities at the end?|Make a future plan that acknowledges both opportunity and constraint.''')
unit('daddy-long-legs','Letters and unequal knowledge','Selected letters and the ending',[2,5,8,11,14,16],
 'Write a description of the institution’s visiting day from the viewpoint of one child, preserving the contrast between appearance and experience.',
 'The repeated count can suggest efficiency or depersonalization. How does the children’s behavior affect your interpretation?',
 'Create an annotated correspondence showing how Judy gains a voice while writing to someone whose identity she does not know.',
 'Revise a claim that generosity removes a power imbalance. Explain how secrecy changes what Judy can freely understand or choose.',
 '''An institutional record|Blue Wednesday, the opening narrative|How does Jerusha’s account challenge the institution’s public image?|Rewrite a visitor’s report using a detail it might overlook.
A new audience|First college letters, September through December of the first year|How does Judy experiment with tone when she imagines her reader?|Annotate a letter’s change from obligation to conversation.
Making independent choices|Letters dated 10th June (including Four days later), 19th August, and 6th September before senior year|Where do Judy’s wishes conflict with the benefactor’s instructions?|Write a reply asking for information needed for an independent decision.
The hidden recipient|Final three letters, beginning 3rd October at Lock Willow and ending Thursday Morning|How does the ending change the meaning of earlier correspondence?|Create two readings of the revelation, including the unequal knowledge that made it possible.''')
unit('little-princess','Dignity and an audience','Whole book',[3,7,11,15,18,20],
 'Write a scene description of the cab ride that uses light and fog to suggest a child’s uncertainty.',
 'Does the opening make Sara seem vulnerable, observant, or both? Support the distinction between setting and character inference.',
 'Create a gallery of Sara’s imagined and actual roles, explaining how storytelling sustains dignity and where material help is still necessary.',
 'Revise a gallery label that presents poverty as a useful adventure. Acknowledge coercion and the unequal freedom of the children.',
 '''Being treated as exceptional|Chapters 1–6|How does wealth influence what others think Sara’s character is?|Write paired descriptions of Sara that reveal the observer’s motive.
A changed position|Chapters 7–11|Which expectations change when Sara loses status, and which of her choices remain continuous?|Make a before-and-after ledger of treatment rather than possessions alone.
Imagination and material need|Chapters 12–15|What can a story change, and what requires food, warmth, or practical assistance?|Create two connected illustrations labeled imagined comfort and actual help.
Recognition and responsibility|Chapters 16–19|Does restored wealth settle the book’s questions about dignity?|Write an afterword centered on someone whose position remains unequal.''')
unit('tom-sawyer','Performance and conscience','Whole book',[4,9,14,19,24,27,29],
 'Rewrite the fence scene from a neighbor’s viewpoint, then explain how Tom’s exaggeration makes labor feel different.',
 'Is the fence enormous in itself or in Tom’s experience? Examine how the narration moves between measurement and mood.',
 'Create a scrapbook of Tom’s performances, distinguishing play, manipulation, and morally consequential testimony.',
 'Revise a judgment that treats every performance as harmless fun. Use one episode in which another person bears a cost.',
 '''Making an impression|Chapters I–VIII|How does Tom turn work, school, and affection into performances?|Write a guide to the fence trick that exposes its assumptions about desire.
A dangerous secret|Chapters IX–XV|How does witnessed violence change the meaning of Tom’s earlier games?|Make a knowledge map showing what each person can safely disclose.
Returning to an audience|Chapters XVI–XXIII|When does Tom seek attention, and when does he accept a cost to speak?|Write two reviews of the same public act from different affected viewpoints.
Pursuit and uncertainty|Chapters XXIV–XXX|How do stories of treasure shape decisions under incomplete knowledge?|Create an evidence trail that labels guesses as guesses.
Escape and return|Chapters XXXI–XXXV and Conclusion|How does the ending handle the tension between adventure and social respectability?|Write a closing note that questions a racial stereotype rather than reproducing it.''')
unit('huck-finn','Conscience against convention','Whole book',[5,11,17,23,29,35,38,40],
 'Write a reader’s reply to Huck about what it means for a narrator to tell the truth mainly. Use the distinction between invention and trust.',
 'An informal voice may feel candid without being fully reliable. What does Huck’s opening ask us to accept?',
 'Write an essay tracing a conflict between socially taught conscience and recognition of Jim’s humanity. Include a critique of the ending’s treatment of Jim.',
 'Revise a passage that centers Huck’s growth while reducing Jim to its instrument. Use Jim’s choices, relationships, and words as evidence.',
 '''Institutions and escape|Chapters I–VII|How do Huck’s accounts of home, schooling, and his father expose conflicting authorities?|Map the rules Huck is taught alongside the harm those rules overlook.
A shared journey|Chapters VIII–XVI|How does cooperation coexist with unequal power between Huck and Jim?|Annotate one exchange that changes Huck’s understanding without calling the relationship equal.
Feuds and performances|Chapters XVII–XXIII|How do public manners and theatrical claims conceal violence or exploitation?|Create paired scene labels: respectable appearance and observable consequence.
Fraud and recognition|Chapters XXIV–XXXI|What makes Huck’s decision concerning Jim a conflict with his learned moral vocabulary?|Write a close reading that distinguishes the character’s judgment from the reader’s judgment.
The rescue as performance|Chapters XXXII–XLII|How does Tom’s scheme distribute freedom, risk, and control unequally?|Rewrite a planning discussion to make Jim’s agency visible, then explain the change.
The unresolved ending|Chapter the Last; revisit Chapters XV and XXXI|What does the ending resolve for Huck, and what does it fail to resolve for Jim?|Write a critical afterword addressing both the novel’s challenge to racism and its limitations.''')
unit('prince-pauper','Clothes, status, and justice','Whole book',[4,9,14,19,22,24],
 'Write two birth announcements that reveal the unequal assumptions in the opening. Explain how your wording exposes those assumptions.',
 'Both births occur on the same day, but the reactions differ sharply. How does the parallel structure make inequality visible?',
 'Create a reform proposal from Edward’s experiences outside the court, pairing each proposed change with an episode and a possible limitation.',
 'Revise a proposal that depends only on a kind ruler. Consider how an institution could make the change reliable.',
 '''Exchanging appearances|Chapters I–VIII|How quickly do clothes replace personal testimony as evidence of identity?|Write an identity hearing in which two kinds of evidence conflict.
Learning the roles|Chapters IX–XVI|How do Tom and Edward adapt differently to unfamiliar expectations?|Create parallel instruction manuals exposing what each role takes for granted.
Experiencing the law|Chapters XVII–XXVI|What does Edward learn about punishment that court life had concealed?|Write a case brief distinguishing an accusation from a just response.
Recognition and rule|Chapters XXVII–XXXIII and Conclusion|What does recognition change, and how durable are Edward’s lessons?|Write a royal decision with an annotation tracing its source in lived experience.''')
unit('around-world','A journey measured twice','Whole book',[4,8,13,18,23,26,28],
 'Write a profile of Fogg that explicitly separates public reputation from verified knowledge.',
 'The description both displays and conceals Fogg. Which detail seems precise, and which rests on speculation?',
 'Make a dual itinerary measuring the journey by time and by obligations to other people. Explain where the two measures conflict.',
 'Revise a travel description that treats a country as a backdrop or stereotype. Identify the limits of the novel’s viewpoint.',
 '''The wager|Chapters I–VII|How does Fogg’s routine make the wager appear both possible and surprising?|Create a timetable with a margin for assumptions it cannot guarantee.
A detour with consequences|Chapters VIII–XV|How does rescuing Aouda challenge the priority of the wager?|Write a decision note comparing time, money, and responsibility.
Separated routes|Chapters XVI–XXIII|How do incomplete information and Fix’s suspicions change the journey?|Map what each traveler believes about the others.
Pressure on the route|Chapters XXIV–XXXI|When does Fogg risk the schedule for another person?|Create a ledger that cannot reduce every gain and loss to minutes.
Counting again|Chapters XXXII–XXXVII|How does the final correction change the meaning of winning?|Write two conclusions, one about the wager and one about the relationship it makes possible.''')
unit('journey-earth','Evidence beneath the surface','Whole book',[4,9,14,19,24,27,29],
 'Write a character introduction that reveals impatience through another person’s reaction, as Axel’s account does.',
 'Axel’s familiar judgment of his uncle may be insightful and partial. What evidence would a reader need before accepting it?',
 'Create an expedition notebook separating observation, hypothesis, revision, and speculation. Include Hans’s practical expertise alongside the professor’s claims.',
 'Revise a scientific-sounding entry to distinguish the novel’s historical speculation from established modern geology.',
 '''A text becomes a route|Chapters I–VII|How does interpretation of the coded message turn into confidence about action?|Annotate the steps between finding marks and deciding to travel.
Entering the landscape|Chapters VIII–XVII|How do local knowledge, preparation, and the professor’s certainty interact?|Write a division-of-labor plan that recognizes Hans’s expertise.
Uncertainty underground|Chapters XVIII–XXVIII|How do thirst and separation test the reliability of the expedition’s methods?|Create a field report with a hypothesis that must be revised.
An unexpected sea|Chapters XXIX–XXXVII|How do surprising observations invite both careful inference and imaginative speculation?|Design a museum label that marks the boundary between observation and conjecture.
Finding an exit|Chapters XXXVIII–XLV|How does the return differ from the original plan, and how is success narrated afterward?|Write competing reports by Axel and his uncle, explaining their different emphases.''')
unit('war-worlds','Reversing the viewpoint','Whole book',[4,8,12,16,19,21],
 'Write a description of human activity from a distant observer’s viewpoint, then explain a limit of the microscope comparison.',
 'The opening describes both superior intelligence and shared mortality. How does holding those ideas together shape the threat?',
 'Create a sequence of reports showing how confidence, rumor, and direct observation change under invasion. Include the novel’s reversal of imperial power.',
 'Revise a report that confuses a narrator’s limited view with a complete history. Identify who is missing from the account.',
 '''Confidence disrupted|Book One, Chapters I–VIII|How do ordinary routines delay recognition of the danger?|Build a timeline of warning signs and the explanations given for them.
A wider disaster|Book One, Chapters IX–XVII|How does the shift to the brother’s experience change the scale of the story?|Write two reports of one stage of the invasion, showing different limits of knowledge.
Survival and competing explanations|Book Two, Chapters I–VII|How do the curate and artilleryman respond differently to powerlessness?|Write a dialogue that tests each response against observable action.
An unexpected ending|Book Two, Chapters VIII–X|How does the Martians’ defeat challenge the expectation of a human military victory?|Create a revised opening that reflects what the narrator now knows, with an explanatory note.''')
unit('lost-world','Who counts as a witness?','Whole book',[3,7,11,15,18,20],
 'Rewrite Malone’s portrait of Hungerton as a neutral observation record. Explain what his comic voice adds and distorts.',
 'Malone’s romantic hopes affect his judgment of another person. How does that interest shape the account we receive?',
 'Create an exhibition about disputed evidence from the expedition, including a critique of its racial and colonial classifications.',
 'Revise a label that equates the explorers’ judgment with objective truth. Identify whose testimony is omitted or devalued.',
 '''An ambition and a claim|Chapters I–IV|How do Malone’s desire for adventure and Challenger’s reputation shape the investigation?|Write a proposal separating a personal motive from an evidentiary question.
Reaching the plateau|Chapters V–VIII|What makes the expedition’s evidence hard to share or reproduce?|Create a witness protocol for a discovery that others may doubt.
Power on the plateau|Chapters IX–XII|How do the explorers’ classifications of living beings justify their actions?|Annotate a scene to challenge dehumanizing language and assumptions.
Returning to an audience|Chapters XIII–XVI|How does the public demonstration differ from the expedition’s private experience?|Write a review that distinguishes spectacle from a complete account.''')
unit('jekyll','A story assembled from accounts','Whole book',[2,5,8,11,14,16],
 'Write a character sketch that uses a genuine contradiction, then explain how Utterson’s introduction avoids a single label.',
 'Can restraint and warmth coexist in Utterson? Separate an observer’s impression from the acts that support it.',
 'Build a case file arranging the narrative’s documents twice: once in reading order and once in event order. Explain what each arrangement conceals.',
 'Revise your account of Jekyll’s responsibility so it does not treat his explanation as automatic exoneration or as a diagnosis of a real condition.',
 '''Reputation and suspicion|Story of the Door; Search for Mr. Hyde; Dr. Jekyll Was Quite at Ease|How do reputation and incomplete testimony shape Utterson’s investigation?|Create a suspect profile with explicit gaps and unverified claims.
Documents and appearances|The Carew Murder Case; Incident of the Letter; Remarkable Incident of Dr. Lanyon|When does a document clarify the mystery, and when does it produce another uncertainty?|Annotate a chain of custody for the evidence the reader receives.
An apparent ending|Incident at the Window; The Last Night|How do restricted viewpoints create suspense before the explanations arrive?|Storyboard one scene using only what its observer can know.
Two final accounts|Dr. Lanyon’s Narrative; Henry Jekyll’s Full Statement of the Case|How do the final narrators differ in motive, authority, and self-presentation?|Write an editorial note identifying a claim that still requires judgment.''')
unit('christmas-carol','What makes change credible?','Whole book',[2,4,6,8,10,12,14],
 'Write an opening for an impossible event that first establishes an ordinary certainty. Explain the link to Marley’s death.',
 'The narrator insists on a fact while joking about its expression. How does this combination affect trust and tone?',
 'Create a sequence of five objects that track Scrooge’s changing relationship to other people, with an explanation of each object’s role.',
 'Revise your final object label to show an action that makes change credible, while asking what one person’s charity cannot solve.',
 '''Establishing the problem|Stave One|How do Scrooge’s routines turn other people’s needs into inconveniences?|Write an account-book page that exposes something its arithmetic cannot value.
Remembering differently|Stave Two|How do the memories challenge Scrooge’s present self-description?|Pair a remembered scene with a claim it unsettles.
Seeing other households|Stave Three|How does the ghost change the scale of Scrooge’s attention?|Create a guided tour that compares circumstances without romanticizing poverty.
A possible consequence|Stave Four|How does silence make Scrooge participate in interpreting the future?|Storyboard a sequence in which recognition arrives through details.
Acting in the present|Stave Five|Which actions make the ending’s transformation convincing, and which questions remain?|Write a critical afterword that includes one unresolved social problem.''')
unit('great-expectations','Revising the story of a life','Whole book',[5,11,17,23,29,35,38,40],
 'Write a short account of a childhood name from an older narrator’s perspective. Explain how affection or embarrassment affects the telling.',
 'The adult Pip preserves a child’s reasoning about his name. What distance remains between the experiencing child and the telling adult?',
 'Create a revised autobiography in six annotated moments, tracing how Pip changes his understanding of gentility, loyalty, and obligation.',
 'Revise a retrospective judgment that treats the younger Pip as knowing what the older narrator knows. Preserve the discovery process.',
 '''Fear and first impressions|Chapters 1–10|How do the marshes and Satis House shape different kinds of shame or fear?|Create paired setting studies with notes about Pip’s inferences.
Learning to desire status|Chapters 11–19|How does Pip learn to judge himself through Estella’s and others’ eyes?|Write a letter that exposes a borrowed standard of value.
An expected future|Chapters 20–29|What does Pip assume about the source and purpose of his expectations?|Build an evidence table distinguishing facts from a satisfying story.
The story breaks open|Chapters 30–39|How does the benefactor’s arrival change the meaning of earlier events?|Rewrite an earlier autobiographical paragraph with an annotation rather than erasing the old belief.
Responsibilities reconsidered|Chapters 40–49|How do Pip’s obligations change when he sees people outside his imagined plot?|Write a decision note that weighs loyalty against social embarrassment.
An ending with limits|Chapters 50–59|How does the closing perspective revise the opening ideas of success?|Write an afterword that allows growth without claiming every loss is repaired.''')
unit('jane-eyre','A voice claims its terms','Whole book',[5,11,17,23,29,35,38,40],
 'Write a scene in which a boundary is felt through weather and interior space, then explain its relation to Jane’s opening perspective.',
 'Jane’s account selects details that make exclusion palpable. How does the first-person voice direct our sympathy?',
 'Create a portfolio of Jane’s negotiations over belonging, work, love, and independence. Include a critical response to the treatment of Bertha.',
 'Revise a claim about freedom that ignores economic resources or the voices the novel excludes. Name both the achievement and its limits.',
 '''Exclusion and resistance|Chapters I–VI|How does Jane distinguish punishment from justice?|Write a defense that uses her experience without accepting every adult’s label.
Education and a new position|Chapters VII–XII|What changes when Jane becomes a worker rather than a dependent child?|Make a map of permissions and restrictions across her settings.
Reading Thornfield|Chapters XIII–XX|How do incomplete information and unequal power affect Jane’s interpretation of Rochester?|Create a knowledge chart separating reader, narrator, and character knowledge.
A boundary asserted|Chapters XXI–XXVIII|What does Jane refuse to exchange for belonging?|Write a decision memo that takes material vulnerability seriously.
Another proposed role|Chapters XXIX–XXXV|How does St. John’s proposed future challenge a different part of Jane’s independence?|Stage a debate between duty as service and duty as self-erasure.
Return and narrative control|Chapters XXXVI–XXXVIII|How does Jane’s position as narrator shape the final claim of equality?|Write an afterword that includes the novel’s colonial and disability assumptions.''')
unit('sense','Feeling, judgment, and resources','Whole book',[5,11,17,23,29,32,34],
 'Write a family introduction beginning with an inherited object or property. Explain how that choice foregrounds power.',
 'The opening makes continuity look secure while introducing a death that unsettles it. What does this structure ask us to notice about inheritance?',
 'Create paired studies of Elinor and Marianne that resist reducing them to reason and emotion. Track how money and social position shape their choices.',
 'Revise a contrast that makes one sister simply correct. Include a cost of restraint and a risk of unexamined expression.',
 '''An inheritance redistributed|Chapters 1–10|How do legal ownership and family obligation diverge?|Create an inheritance map with a second layer for promises and needs.
Interpreting attention|Chapters 11–22|How do the sisters read the meaning of courtship differently?|Write two readings of an encounter, distinguishing evidence from expectation.
Public and private knowledge|Chapters 23–32|How does secrecy create different burdens for Elinor and Marianne?|Map who can speak openly and who cannot.
Illness and reconsideration|Chapters 33–42|What new information changes judgments about earlier behavior?|Write a revised character assessment retaining the evidence for your earlier view.
Possible futures|Chapters 43–50|How do the endings negotiate affection, security, and social constraint?|Write an afterword that questions a simple victory of sense over sensibility.''')
unit('emma','The confidence of a reader','Whole book',[5,11,17,23,29,32,34],
 'Write a narrator’s introduction in which one qualifying word unsettles an otherwise glowing description.',
 'How much doubt can “seemed” introduce into the description of Emma’s blessings? Test it against the rest of the opening.',
 'Create Emma’s interpretation notebook, showing a confident reading, contrary evidence, and a revised understanding for three relationships.',
 'Revise an entry that treats good intentions as proof of good judgment. Include the social power that lets Emma act on her guesses.',
 '''An interpreter at work|Volume I, Chapters I–IX|How does Emma’s confidence affect Harriet’s choices?|Annotate an advice exchange with the power each speaker holds.
The first correction|Volume I, Chapters X–XVIII|What does Mr. Elton’s proposal reveal about Emma’s reading practices?|Write a correction to one earlier notebook entry.
An enticing story|Volume II, Chapters I–IX|How do Frank Churchill and Jane Fairfax become material for Emma’s imagined plot?|Make an evidence board that keeps rumor visibly separate from observation.
Social consequences|Volume II, Chapters X–XVIII; Volume III, Chapters I–VII|How does wit become a form of harm at Box Hill?|Create two performance notes for the same joke, centered on different listeners.
Rereading the community|Volume III, Chapters VIII–XIX|What changes when Emma revises both her interpretation and her conduct?|Write a conclusion that acknowledges the social hierarchy the ending retains.''')
unit('persuasion','Listening across time','Whole book',[4,8,12,16,19,21],
 'Create a fictional reading shelf that reveals its owner’s vanity. Explain how Sir Walter’s favorite book supplies your model.',
 'Is Sir Walter reading to discover something or to confirm himself? Examine how the narrator describes his repeated returns to the book.',
 'Write an essay or dramatic sequence comparing two moments when Anne must decide whether to trust another person’s advice.',
 'Revise a conclusion that equates independence with never listening. Explain what makes advice responsible in a particular situation.',
 '''A family’s measures of value|Chapters 1–6|How do rank, money, and usefulness produce different estimates of Anne?|Create three descriptions of Anne from observers with different standards.
Meeting again|Chapters 7–12|How do old decisions influence the interpretation of present behavior?|Write a scene study that distinguishes memory from current evidence.
Bath and competing accounts|Chapters 13–18|Whose information becomes newly important, and why had it been overlooked?|Map the movement of a consequential piece of testimony.
Listening and responding|Chapters 19–24|How do the conversation about constancy and Wentworth’s letter redistribute voice?|Stage the letter’s reception with notes about what Anne can now choose.''')
unit('dorian','Influence and responsibility','Whole book',[4,8,12,16,19,21],
 'Write a studio description that makes beauty slightly unsettling, explaining your use of one sensory technique from the passage.',
 'Can a richly attractive setting also suggest enclosure or excess? Test both readings using the passage’s accumulation of sensations.',
 'Create a critical exhibition of the portrait’s changing roles: artwork, wish, evidence, and attempted concealment.',
 'Revise a label that shifts all responsibility to influence. Distinguish persuasion, choice, and the consequences borne by others.',
 '''Art and an audience|Preface; Chapters I–IV|How do Basil, Henry, and Dorian disagree about the relationship between art and life?|Write three labels for the same portrait, revealing different interests.
Judging a performance|Chapters V–VIII|How does Dorian’s response to Sibyl expose the cost of treating a person as an artwork?|Write a scene commentary that preserves Sibyl’s humanity beyond Dorian’s disappointment.
A private record|Chapters IX–XIII|How do secrecy and aesthetic language support self-justification?|Create a double ledger of public appearance and private evidence.
Consequences and denial|Chapters XIV–XX|Does Dorian’s final attempt to change amount to responsibility or another performance?|Write an afterword that tests his self-description against his actions.''')
unit('moby-dick','Many ways to read a whale','Whole book',[7,14,21,28,35,42,49,53,56],
 'Write a short passage turning an inward mood into weather. Explain how the metaphor both reveals and obscures Ishmael’s state.',
 'Ishmael offers sailing as a response to distress. How do humor, direct address, and dark imagery complicate the invitation to follow him?',
 'Create an annotated atlas of the book’s different ways of knowing: testimony, anatomy, economics, prophecy, friendship, and obsession.',
 'Revise an entry that turns Ahab’s interpretation into the book’s final meaning. Include a competing voice or a limitation of knowledge.',
 '''Finding a companion|Chapters 1–23|How does Ishmael revise judgments about Queequeg and unfamiliar practices?|Write a correction to an early impression without erasing its prejudice.
Joining a project|Chapters 24–48|How does Ahab recruit others into a private purpose?|Create a crew meeting record distinguishing consent, pressure, and economic dependence.
Classifying the whale|Chapters 49–72|How do digressions about whales complicate the expectation of a single adventure plot?|Design a museum case with labels using two incompatible methods of classification.
Bodies and labor|Chapters 73–96|How do technical descriptions make the whale both a creature and a commodity?|Write a workplace report that includes what its accounting leaves out.
Signs and instruments|Chapters 97–114|How do characters assign meaning to objects, measurements, and omens?|Create an object study with competing interpretations.
Warnings and alternatives|Chapters 115–132|What possible departures from Ahab’s purpose does the narrative make visible?|Write a decision tree including a rejected alternative.
The chase and the survivor|Chapters 133–135 and Epilogue|How does survival shape the authority and limits of Ishmael’s account?|Compose an ending note that relates the final frame to the opening invitation.''')
unit('hamlet','Evidence, performance, and action','Whole play',[3,6,9,12,15,18,20],
 'Perform Hamlet’s reply about seeming in two ways. Explain how gesture can support or undermine his claim about inward grief.',
 'If outward signs can be performed, how can an audience judge Hamlet’s sincerity? Identify what the speech makes uncertain rather than solving it.',
 'Create a director’s casebook tracing what Hamlet, Claudius, Ophelia, and the audience know at each major turning point.',
 'Revise a staging that treats Ophelia only as evidence about Hamlet. Explain her position under competing pressures.',
 '''A claim from the dead|Act I|What would count as sufficient evidence for the ghost’s accusation?|Write an evidence protocol that acknowledges emotional pressure.
Observing performances|Act II|How does spying affect what characters believe they are observing?|Stage one encounter with notes about its hidden audience.
Testing and acting|Act III|How does the play-within-a-play change evidence without removing uncertainty?|Create a performance record distinguishing a reaction from proof of every inference.
Consequences beyond Hamlet|Act IV|How do Ophelia and Laertes expose costs that Hamlet’s perspective can obscure?|Write a scene commentary centered on a character’s constrained choices.
An ending and a witness|Act V|What responsibilities does Horatio inherit as a survivor and teller?|Write an account for a new audience that marks what Horatio could not have witnessed.''')
unit('macbeth','Interpreting a promise','Whole play',[2,5,8,11,14,17,19],
 'Write a response to a prediction that distinguishes curiosity, fear, and a decision to act. Compare it with Banquo’s stance.',
 'Seeds imply possible growth, but not certainty about every outcome. How does Banquo’s metaphor frame knowledge of the future?',
 'Create an annotated sequence of the prophecies, showing their wording, Macbeth’s interpretation, his choices, and their consequences.',
 'Revise an entry that blames a prediction for an action without examining Macbeth’s decision. Include the harm hidden by his self-justification.',
 '''A possibility becomes a plan|Act I|Where does Macbeth move from receiving a prediction to choosing a course of action?|Draw a decision path that includes an alternative he recognizes.
After the act|Act II|How do sound, blood, and interrupted sleep give consequences a stage presence?|Create a sound cue sheet with textual reasons for each choice.
Trying to secure power|Act III|How does fear of losing power produce further insecurity?|Write a political briefing that exposes the contradiction in Macbeth’s strategy.
Promises reread|Act IV|How does equivocal wording encourage an overconfident interpretation?|Annotate each assurance with an assumption Macbeth adds.
The limits of certainty|Act V|How does the ending change the meaning of earlier promises and images?|Write a final commentary connecting one recurring image to the collapse of certainty.''')
unit('tempest','Who controls the story?','Whole play',[2,5,8,11,14,17,19],
 'Stage the Boatswain’s command to passengers. Explain how danger gives practical knowledge authority over rank.',
 'Does the Boatswain reject authority altogether or demand authority appropriate to the emergency? Use the exact question about kings.',
 'Create a performance notebook contrasting Prospero’s account of the island with Ariel’s and Caliban’s accounts of service and control.',
 'Revise a scene that gives only the controller’s explanation. Identify where coercion, colonial assumptions, or a silenced voice affects the action.',
 '''A storm and an explanation|Act I|How does Prospero’s account to Miranda shape our first understanding of the island?|Write a second account that identifies what his explanation leaves contested.
Plots and imagined governments|Act II|How do the new arrivals imagine authority when separated from familiar institutions?|Draw competing maps of rule with notes about who is excluded.
Labor and spectacle|Act III|How do work, enchantment, and display regulate what characters can choose?|Create a stage plan that makes an invisible constraint visible.
A controlled entertainment|Act IV|What does the masque reveal about Prospero’s ability to arrange experience?|Write a program note that asks what the spectacle cannot control.
Release and its limits|Act V and Epilogue|Who receives freedom or forgiveness, and on whose terms?|Write an afterword that distinguishes reconciliation from an equal settlement.''')
unit('odyssey','Hospitality and the returning stranger','Whole epic',[5,11,17,23,29,35,38,40],
 'Write an opening account of a failed return that distinguishes a leader’s effort from others’ choices, then explain what your narrator knows.',
 'The invocation announces both ingenuity and failure to save the crew. How does that combination complicate a triumphant hero’s story?',
 'Create an atlas of hospitality and recognition, pairing Ulysses’s accounts of his travels with the tests he faces on Ithaca.',
 'Revise a judgment that automatically accepts the hero’s account of a host or opponent. Include power, enslavement, or the limits of his perspective.',
 '''An absent father|Books I–IV|How do Telemachus’s journey and the suitors’ behavior establish the problem of a household without its returning owner?|Draw a household map labeling contested obligations.
A stranger arrives|Books V–VIII|How does the treatment of an unknown guest affect what can be revealed?|Create a hospitality code tested against two encounters.
The traveler tells his story|Books IX–XII|How does Ulysses’s storytelling distribute blame for danger and loss?|Write a commentary distinguishing an event from the speaker’s explanation of it.
A disguised return|Books XIII–XVI|What does disguise allow Ulysses to learn, and what does it prevent others from choosing knowingly?|Create a knowledge map for the reunion with Telemachus.
Testing recognition|Books XVII–XX|How do small signs and memories compete with outward appearance?|Annotate a recognition scene with what each participant can infer.
Reclaiming the household|Books XXI–XXIV|How do revenge and recognition complicate the idea of a restored home?|Write an ending note that includes the people harmed or excluded by the restoration.''')
unit('iliad','Anger and obligations','Whole epic',[5,11,17,23,29,35,38,40],
 'Rewrite the opening as a neutral report, then explain what Pope’s verse emphasis on wrath and suffering contributes.',
 'The invocation foregrounds Achilles but immediately counts other people’s losses. What does this arrangement suggest about heroic importance?',
 'Write a sequence of commentaries comparing Achilles, Hector, Patroclus, and Priam at moments when honor conflicts with care.',
 'Revise an account that turns warfare into a simple test of courage. Include grief, coercion, and the costs borne by people outside the contest.',
 '''A quarrel within the army|Books I–IV|How do authority and honor turn an internal dispute into wider suffering?|Map obligations that the quarrel interrupts.
The city and its defenders|Books V–VIII|How do scenes involving Hector and his household complicate battlefield values?|Write a paired account of one warrior’s public and private obligations.
A rejected appeal|Books IX–XII|Why does the embassy fail to settle Achilles’ grievance?|Stage an exchange that identifies what each speaker counts as compensation.
A friend enters the struggle|Books XIII–XVI|How do borrowing armor and acting in another’s place change responsibility?|Create an object study of the armor as both protection and a claim about identity.
Return to violence|Books XVII–XXII|How does grief transform Achilles’ relation to his own choices?|Write a commentary that explains without excusing the ensuing violence.
Ritual and recognition|Books XXIII–XXIV|What does Priam’s encounter with Achilles make possible without ending the war?|Write a closing note about the limits and significance of shared mourning.''')
unit('andersen','Who dares to say what they see?','Three selected tales',[2,4,6,9,11],
 'Design a wardrobe label that reveals the Emperor’s priorities rather than merely describing a beautiful garment.',
 'Does the narrator need to call the Emperor foolish, or do selected habits make the judgment? Explain how the details work.',
 'Create an anthology introduction comparing social approval in the Emperor’s story, desire in The Fir Tree, and status in The Real Princess.',
 'Revise a moral that applies equally to every tale. Show a tension or ambiguity distinctive to each ending.',
 '''A shared pretense|The Emperor’s New Clothes|Why does private doubt fail to become public speech?|Create a chain showing how a claim acquires authority as people repeat it.
Wanting the next stage|The Fir Tree|How does looking ahead change the tree’s ability to value the present?|Make a timeline of hopes beside the experiences they overlook.
A test of identity|The Real Princess|What kind of evidence does the tale accept, and how might a reader question the test?|Invent a different test and explain what it would and would not establish.''')
unit('nonsense','A verse that breaks expectations','Three selected limericks',[0,2,4,6,7],
 'Draw the rider’s predicament and write a caption explaining whether the advice is helpful, absurd, or unkind.',
 'Rhyme can make an unreasonable response sound settled. How does that happen in the horseback limerick?',
 'Write three original limericks in which an ordinary object behaves unexpectedly. Avoid mocking a person’s body or nationality.',
 'Read a limerick aloud and revise its rhythm. Explain how a changed final line alters the humor rather than only completing a rhyme.',
 '''Advice to a rider|The Old Man with a beard who sat on a Horse|How does the response fail to solve the rider’s problem?|Write a second ending that changes the speakers’ attitude while preserving the rhyme pattern.
A disputed voyage|The Old Man in a boat, beginning I’m afloat|Why does the disagreement about floating make the man anxious? What evidence does the poem give the reader?|Draw two versions of the scene, showing what would make each speaker’s claim plausible.
A disputed description|The Old Man with a nose, who said If you choose to suppose|How does the speaker’s invitation shape the reader’s response?|Create a new nonsense claim about an object, then explain its pattern.''')
unit('songs-innocence','Contrasting voices of childhood','Four selected poems',[2,4,6,8,11,13],
 'Write a short soundscape of a shared outdoor space. Explain how your sounds relate people to place.',
 'The opening links natural sounds with human play. Does this feel like observed reality, an ideal, or both?',
 'Create facing-page readings of innocence and experience, showing how a repeated setting or occupation changes under a different speaker.',
 'Revise a reading that treats innocence and experience as a simple good-versus-bad pair. Explain what one voice reveals that another cannot.',
 '''A communal green|The Echoing Green, complete poem|How does the poem’s movement from morning to evening connect play with age and memory?|Draw three panels whose captions explain the changing refrain.
Watching children play|Nurse’s Song in Songs of Innocence|How does the nurse negotiate authority and the children’s wishes?|Write a performance note for the exchange between the voices.
Another nurse|Nurse’s Song in Songs of Experience|How does a similar scene become a different interpretation of childhood?|Place two lines or images side by side and explain the altered perspective.
Labor and an account of comfort|The Chimney-Sweeper in both collections|How do the poems expose different relationships between consolation and exploitation?|Write a comparison that does not confuse a speaker’s hope with an endorsement of child labor.''')
unit('north-boston','A conversation beneath the task','Three selected poems',[2,5,8,11,13],
 'Draw the opening gaps in the wall. Explain what can be observed and what the speaker imagines about their cause.',
 'The speaker names a resistance to walls before identifying an agent. How does that framing invite a question rather than prove a conclusion?',
 'Create a staged reading of three conversations, annotating pauses, interruptions, and things a speaker cannot make another understand.',
 'Revise a performance that turns one speaker into the poet’s unquestioned spokesperson. Give a competing voice its textual evidence.',
 '''Repairing a boundary|Mending Wall|How do the shared labor and the neighbors’ different explanations complicate a simple anti-wall reading?|Create two program notes, each taking a different neighbor seriously.
Returning for shelter|The Death of the Hired Man|How do Warren and Mary define home and obligation differently?|Stage the conversation with a note about the absent person at its center.
A difficult way of grieving|Home Burial|How do spatial position and interrupted speech shape a failure to communicate?|Make a stage plan that explains distance without diagnosing the characters.''')
unit('benjamin','Confidence and caution','Whole story',[0,2,4,6,7],
 'Draw what Benjamin sees from the bank. Add one sentence about what he knows and another about what he assumes.',
 'Seeing the McGregors leave is evidence; knowing how long they will be gone is an inference. How could that distinction matter?',
 'Make a two-voice account of the garden visit, pairing Benjamin’s confidence with Peter’s caution.',
 'Revise a scene that makes either rabbit simply foolish. Explain a reason for each response and question the adult’s punishment.',
 '''Reading the opportunity|Opening through recovering Peter’s clothes|What does Benjamin infer from the McGregors’ departure, and what uncertainty remains?|Make an evidence card showing an observation and a prediction.
A delay in the garden|From gathering onions through waiting under the basket|How do extra plans change the risk of the visit?|Draw a sequence showing a decision that makes leaving harder.
Rescue and aftermath|Old Mr. Bunny’s arrival through the ending|How do different adults interpret the rabbits’ return?|Write a conversation proposing a response to the mistake without corporal punishment.''')
unit('nutkin','Riddles and a shared bargain','Whole story',[0,2,4,6,7],
 'Write two original sentences using words that sound alike but mean different things, then explain their link to tale and tail.',
 'Does the opening announce a playful story, an injury, or both? Explain what the wordplay lets the narrator delay.',
 'Create an annotated sequence of Nutkin’s riddles and Old Brown’s responses. Explain how repetition changes the tension.',
 'Revise an ending note that equates a severe punishment with a fair lesson. Distinguish explaining a conflict from endorsing the outcome.',
 '''Approaching the island|Opening and the first visit to Old Brown|How does the squirrels’ offering establish expectations?|Draw the shared arrangement and explain Nutkin’s departure from it.
Repeating the challenge|The next visits and riddles before the final confrontation|How does a repeated pattern become less reassuring?|Write a new riddle with a note about its place in the developing conflict.
The changed tail|Final confrontation and closing description|How does the ending return to the opening wordplay?|Write two interpretations of the consequence, including a question about fairness.''')
unit('tom-kitten','Clothes and expectations','Whole story',[0,2,4,5],
 'Draw the kittens before dressing and write two sentences about what their play reveals about them.',
 'The kittens already have fur coats, yet their mother dresses them. What different purposes might those two kinds of covering serve?',
 'Make a three-panel comic tracing who wears the clothes and what each wearer wants to do.',
 'Revise a caption that simply blames the kittens. Include the mismatch between the clothing and the activities expected of them.',
 '''Preparing for visitors|Opening through the kittens going into the garden|How do their mother’s expectations differ from the kittens’ ordinary activities?|Design two outfits and explain what each makes easy or difficult.
Clothes travel|The garden, ducks, and tea-party ending|How does the transfer of clothes expose the adults’ concern with appearances?|Write a truthful invitation explaining the household’s actual situation.''')
unit('jemima','Reading an offer of help','Whole story',[0,2,4,6,7],
 'Write two short statements showing what Jemima wants and what Rebeccah believes. Keep disagreement distinct from evidence.',
 'Jemima’s determination and Rebeccah’s doubt can both be described without deciding that deception is Jemima’s fault. What does each actually know?',
 'Create an illustrated evidence trail contrasting what Jemima notices with what a reader can infer about the fox’s offer.',
 'Revise a sentence that blames the person being deceived. Make the fox’s deliberate manipulation and the mixed outcome of the rescue clear.',
 '''A wish for a nest|Opening through Jemima’s arrival in the wood|How does the conflict at the farm make the offer of a private nest appealing?|Draw a needs map that distinguishes independence, safety, and reassurance.
A courteous offer|Meeting the gentleman through the requested dinner ingredients|Which details create a gap between Jemima’s interpretation and the reader’s?|Write two annotations for one detail, from Jemima’s and a reader’s perspective.
Intervention and loss|Kep’s questions through the ending|Why is the ending more complicated than a simple rescue?|Write an afterword acknowledging both protection from the fox and the lost eggs.''')
import runpy
runpy.run_path(str(root/'scripts/learning-book-units.py'))['extend'](unit)
runpy.run_path(str(root/'scripts/ideas-book-units.py'))['extend'](unit)
(root/'src/book-studies.json').write_text(json.dumps(units,ensure_ascii=False,indent=2)+'\n')
(root/'research/curriculum/book-plan-register.json').write_text(json.dumps(units,ensure_ascii=False,indent=2)+'\n')
print('Curated plans:',len(units),'Reading milestones:',sum(len(u['stages']) for u in units.values()))
