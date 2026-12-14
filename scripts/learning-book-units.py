from pathlib import Path
import json

def extend(unit):
 books={b['id']:b for b in json.loads((Path(__file__).resolve().parents[1]/'src/learning-books.json').read_text())}
 def add(id,title,scope,days,create,revise,stages):
  b=books[id]
  unit(id,title,scope,days,
   f'Create an annotated response to the selected {b["title"]} passage. {b["question"]} Use two visible details to explain your choices.',
   f'{b["question"]} Compare your first interpretation with another reading of the same words; explain what each can and cannot establish.',create,revise,stages)
 add('tailor','Work that becomes shared','Whole story',[0,2,4,6,7],
 'Make a three-panel account of the coat, showing whose work is visible and whose help is initially hidden. Explain the change in the tailor’s situation.',
 'Revise a panel that gives all the credit to one character. Account for the tailor, the mice, and Simpkin without erasing their different choices.',
 '''The workshop|Opening through the tailor’s purchase of food and twist|How does the contrast between fine clothing and poverty shape our view of the tailor?|Create a shop-window label that tells the story the finished clothes conceal.
Hidden helpers|From the tailor’s return home through his illness|How do the mice’s situation and Simpkin’s actions complicate the tailor’s problem?|Draw an information map showing who knows about the twist.
A finished coat|Christmas Eve through the ending|How does the completed work change the meaning of the tailor’s labor?|Write a credit note explaining the help behind the coat.''')
 add('jeremy','The planned meal changes','Whole story',[0,1,3,5,6],
 'Create two menus: Jeremy’s expected dinner and the dinner the story finally permits. Annotate the events that account for the differences.',
 'Revise the explanation so the difference between Jeremy’s expectations and the reader’s knowledge is clear.',
 '''Planning a dinner|Opening through Jeremy’s invitation plans|What does Jeremy assume will happen when he goes fishing?|Write a plan in Jeremy’s voice, then mark one uncertainty.
A meal for someone else|The fishing expedition through the trout encounter|How does Jeremy’s role change during the expedition?|Draw a sequence showing when the would-be eater becomes potential food.
Returning home|The escape and final dinner|How does the ending keep something of the original plan while changing it?|Write a dinner invitation that acknowledges what happened.''')
 add('tiggy','An ordinary mystery','Whole story',[0,2,4,6,7],
 'Make an illustrated evidence notebook about Lucie’s visit. Separate things she experiences from clues a reader can interpret differently.',
 'Revise the ending note to keep the story’s ambiguity rather than forcing a single explanation of the visit.',
 '''Missing belongings|Opening through Lucie’s climb up the hill|How does the search turn an everyday problem into an adventure?|Draw Lucie’s route and label the clues that make her continue.
Inside the laundry|Entering Mrs. Tiggy-Winkle’s kitchen through preparing the deliveries|Which details make the washerwoman familiar and strange at the same time?|Design two descriptions of the same kitchen for different readers.
A changing explanation|The deliveries through the final narrator’s comment|What evidence supports and complicates a dream explanation?|Write two brief explanations and identify the limit of each.''')
 add('moppet','Confidence and reversal','Whole story',[0,1,3,4],
 'Retell the encounter in four panels, marking when each character thinks they have the advantage.',
 'Revise the panels so the mouse’s escape follows from a visible detail rather than appearing without explanation.',
 '''A failed chase|Opening through Miss Moppet tying the duster around her head|How do confidence and frustration shape the characters’ actions?|Write a thought bubble for each character, grounded in an action.
The trick changes hands|The mouse’s approach through the ending|How does a detail in the duster turn the trick against Miss Moppet?|Draw the important detail and explain its role in the reversal.''')
 add('timmy','When a rumor becomes a story','Whole story',[0,2,4,6,7],
 'Build an illustrated rumor trail, distinguishing what each animal observes, repeats, and assumes about Timmy.',
 'Revise a claim that treats repetition as proof. Explain the evidence the characters should have sought.',
 '''Preparing for winter|Opening through the squirrels gathering nuts|What do Timmy and Goody plan for, and what do they fail to anticipate?|Create a household plan with the known facts and uncertainties separated.
An accusation spreads|The birds’ song through Timmy being shut in the tree|How is a repeated sound turned into an accusation?|Write an investigator’s note separating hearing from inference.
Finding Timmy|Goody’s search through the ending|How do the two households respond to the misunderstanding and confinement?|Write a reunion scene commentary using two specific actions.''')
 add('betsy','Help that leaves room to act','Whole book',[3,6,9,12,15,17],
 'Create a portfolio of three moments when Betsy’s understanding of her capabilities changes. Compare the kinds of help surrounding her.',
 'Revise a claim that all help is harmful or all independence is easy. Distinguish support from assumptions about inability.',
 '''Two households|Chapters I–III|How do different expectations shape what Elizabeth Ann thinks she can do?|Write two accounts of a task from the adults’ different perspectives.
A place in school|Chapters IV–VI|How does the school challenge a fixed idea of what grade or ability means?|Design a learning record that keeps different strengths separate.
Taking responsibility|Chapters VII–IX|When does Betsy begin acting on her own judgment, and what supports it?|Annotate a decision with its risk, evidence, and outcome.
Understanding home|Chapters X–XI|How does the ending revise what it means for Betsy to be understood?|Write a letter explaining the change without caricaturing either household.''')
 add('little-men','A community that teaches','Whole book',[4,8,12,16,20,23,25],
 'Design an annotated prospectus for Plumfield, weighing its opportunities, contradictions, and assumptions with evidence from different pupils.',
 'Revise a statement that presents one educational approach as equally suitable for everyone. Identify who benefits, who struggles, and why.',
 '''Entering Plumfield|Chapters I–IV|How is welcome connected with expectations about conduct?|Write a newcomer’s guide with a distinction between rules and relationships.
Different pupils|Chapters V–VIII|How do the children’s needs and interests expose limits in a single model of a good pupil?|Create two learner portraits grounded in contrasting scenes.
Work and consequence|Chapters IX–XIII|How do practical activities turn into occasions for ethical judgment?|Annotate an activity with its intended and unintended lessons.
Making and learning|Chapters XIV–XVIII|What counts as worthwhile work or achievement at Plumfield?|Curate a small exhibition of pupil work with explanatory labels.
Loss and continuity|Chapters XIX–XXI|How do grief and celebration change the community’s sense of its purpose?|Write an afterword that acknowledges both care and the book’s historical limits.''')
 add('eight-cousins','Growing within expectations','Whole book',[4,8,12,16,20,23,25],
 'Create a casebook of advice Rose receives, comparing its assumptions with her experiences and responses.',
 'Revise an entry that treats a historical health or gender claim as established fact. Explain who makes the claim and how the narrative frames it.',
 '''Arriving among relatives|Chapters I–V|How do grief and competing family expectations shape Rose’s arrival?|Draw a map of the family’s different ideas about what Rose needs.
Lessons and experiments|Chapters VI–X|How does Rose test the advice she receives?|Write an experiment record that distinguishes the novel’s claims from evidence about real health.
Social expectations|Chapters XI–XV|How do encounters beyond the household complicate Rose’s education?|Annotate a scene for class or racial assumptions as well as its intended lesson.
Choosing conduct|Chapters XVI–XX|Where does Rose begin to exercise judgment rather than merely follow advice?|Create a decision commentary with a plausible alternative.
A year reconsidered|Chapters XXI–XXIV|How does the ending define growth and belonging?|Write a balanced report on what Rose has gained and what expectations remain.''')
 add('phoenix','Wishes and their consequences','Whole book',[3,6,9,12,15,17],
 'Create a travel log for the carpet that records a wish, its interpretation, and an unplanned consequence at each stop.',
 'Revise a log entry that treats magic as removing responsibility. Explain what the children still choose.',
 '''An egg and a carpet|Chapters 1–3|How do the children learn that magical help has its own conditions?|Write a first instruction sheet and mark where it is incomplete.
Travel and disagreement|Chapters 4–6|How do different desires complicate a shared magical resource?|Create a meeting record showing the competing wishes.
Hospitality and trouble|Chapters 7–9|How do ordinary social obligations become harder when magic intervenes?|Write a host’s account that includes an unintended consequence.
Wearing out and leaving|Chapters 10–12|How does the ending connect the carpet’s limits with the phoenix’s departure?|Create a farewell inventory of what was used, learned, and lost.''')
 add('amulet','The wish behind the journeys','Whole book',[3,6,9,12,16,19,21],
 'Make an annotated journey atlas that separates the children’s goals, the narrator’s historical inventions, and the assumptions each visit exposes.',
 'Revise a label that treats the fantasy’s account of another culture as reliable history. Keep the literary purpose and historical limitation distinct.',
 '''A broken object|Chapters I–III|How does an incomplete amulet turn a wish into a search?|Diagram what the children know about the object and what they infer.
Imagined ancient worlds|Chapters IV–VI|How do encounters change what the children think a successful journey requires?|Write a field note with the narrator’s assumptions explicitly marked.
Visitors and dislocation|Chapters VII–IX|What happens when a traveler interprets another society through familiar expectations?|Create two descriptions of one encounter from contrasting positions.
Power and possibility|Chapters X–XII|How do the journeys connect personal wishes with social arrangements?|Annotate a scene for both possibility and prejudice.
A completed desire|Chapters XIII–XIV|How does the ending revise the meaning of obtaining the missing half?|Write an afterword explaining whose desire is fulfilled and at what narrative cost.''')
 add('treasure-seekers','The narrator wants credit','Whole book',[4,8,12,16,19,21],
 'Edit a selection of Oswald’s accounts with marginal notes about what he claims, what he reveals, and what he leaves for readers to infer.',
 'Revise an annotation that mistakes the narrator’s confidence for the author’s endorsement, especially where stereotypes appear.',
 '''Plans and explanations|Chapters 1–4|How does the narrator ask readers to judge the children’s schemes?|Write a skeptical but fair introduction to the first plans.
Publishing and performance|Chapters 5–8|How do the children’s ideas about authorship and adventure meet real audiences?|Create an editor’s note explaining a gap between intention and reception.
Self-image under pressure|Chapters 9–12|Where does Oswald’s account expose more than he intends?|Rewrite a brief report from another observer, distinguishing invention.
Outcomes and limits|Chapters 13–16|How does the ending reward effort while exposing mistakes in judgment?|Make a balance sheet of consequences, including a critical note on Chapter 15’s stereotypes.''')
 add('enchanted-castle','When pretending acquires power','Whole book',[3,6,9,12,15,17],
 'Create a rulebook for the ring and its effects, showing how each discovery changes the children’s understanding of performance and reality.',
 'Revise a rule that seems certain too early. Explain the episode that confirms, complicates, or overturns it.',
 '''A staged enchantment|Chapters I–III|How does a pretend story become difficult to control?|Write two accounts of the awakening scene, separating knowledge from appearance.
Invisibility and responsibility|Chapters IV–VI|What does an unseen character gain and lose?|Annotate a scene for consequences that invisibility does not remove.
Made things come alive|Chapters VII–IX|How do theatrical inventions complicate the boundary between maker and creation?|Design an exhibition label for a creation, explaining its unsettling effect.
Understanding the ring|Chapters X–XII|How does the final resolution depend on reinterpreting earlier events?|Create a revised rulebook entry supported by the ending.''')
 add('light-princess','The meanings of gravity','Whole story',[2,5,8,11,13,15],
 'Create a visual and written study of lightness, water, and gravity, tracing how the physical vocabulary develops emotional meanings.',
 'Revise a claim that equates a bodily difference with a real person’s moral worth. Explain the tale’s metaphor as a literary construction.',
 '''A missing gravity|Sections 1–4|How does the curse change both physical life and relationships?|Draw a scene with separate annotations for physical and emotional effects.
Attempts to explain|Sections 5–8|How do the proposed solutions reveal the adults’ assumptions?|Write a comparison of two explanations and their limitations.
Water and danger|Sections 9–12|Why does the lake become more than a setting?|Create an annotated map of what the lake makes possible.
An altered relation|Sections 13–15|How does the ending connect care, loss, and a changed response?|Write two readings of the final transformation, keeping the metaphor’s limits in view.''')
 add('north-wind','Care within uncertainty','Whole book',[5,10,15,20,25,29,32],
 'Make a dialogue between two readings of North Wind: one emphasizing comfort and one emphasizing troubling uncertainty. Ground both in Diamond’s experiences.',
 'Revise any claim that erases suffering by treating the allegory as a simple explanation. Preserve the narrator’s uncertainties.',
 '''A visitor at the window|Chapters I–VII|How is North Wind introduced as both caring and frightening?|Create a portrait with paired details that resist a single description.
Journeys and work|Chapters VIII–XV|How do extraordinary journeys connect with Diamond’s ordinary responsibilities?|Write a double itinerary for imagined travel and daily work.
Stories within the story|Chapters XVI–XXIII|How do embedded stories change the way we interpret Diamond’s experience?|Annotate a story-within-the-story as a response to the surrounding chapters.
Care among people|Chapters XXIV–XXXI|What can human acts of care accomplish when explanations remain uncertain?|Create a casebook of practical help with its limits.
The narrator’s final account|Chapters XXXII–XXXVIII|How does the ending ask us to live with more than one kind of explanation?|Write an afterword distinguishing the narrative’s religious imagination from a factual explanation of death.''')
 add('burgess-birds','Watching and classifying birds','Selected Chapters I–III',[1,3,5,7,9],
 'Create a historical bird-observation notebook, separating narrated behavior, personification, and claims that need checking in a current field guide.',
 'Revise an entry that turns a bird into a human moral type. Distinguish observation from the narrator’s judgments.',
 '''An observer arrives|Chapter I, Jenny Wren Arrives|How does Peter’s curiosity organize the reader’s introduction to birds?|Write field notes that separate what Peter sees from what he assumes.
A judgment about a bird|Chapter II, The Old Orchard Bully|How do naming and dialogue influence judgments about the bird’s behavior?|Rewrite one observation in neutral natural-history language.
Differences within a group|Chapter III, Jenny Has a Good Word for Some Sparrows|How does comparison complicate a generalization about sparrows?|Create a comparison chart and mark facts for present-day verification.''')
 add('burgess-animals','Learning to make distinctions','Selected Chapters I–III',[1,3,5,7,9],
 'Make a comparison notebook for Peter and his relatives, distinguishing shared features, important differences, and the story’s personification.',
 'Revise a classification claim after checking it in a current wildlife reference; record what the historical story helps you notice and what it cannot establish.',
 '''A question grows from danger|Chapter I, Jenny Wren Gives Peter Rabbit an Idea|How does Peter’s escape become a reason to learn about other animals?|Create a question list grounded in his experience.
An informal school|Chapter II, Peter and Jumper go to School|How does the lesson use familiar experience to introduce unfamiliar information?|Annotate an explanation for what it assumes Peter already knows.
Relatives and differences|Chapter III, More of Peter’s Long-Legged Cousins|Why is resemblance not enough to describe all the relatives accurately?|Make a comparison with an explicit distinction between story dialogue and factual claims.''')
 add('crusoe','Survival and claims of possession','Whole book',[5,10,15,20,25,30,34,37],
 'Create an annotated island record that contrasts practical adaptations with Crusoe’s assumptions about ownership, labor, and other people.',
 'Revise a passage that treats Crusoe’s perspective as neutral. Make the relation between survival narrative and colonial power explicit.',
 '''Departure and commerce|Chapters I–IV|How does Crusoe explain choices that expose him and others to danger?|Create a retrospective decision record with his stated reasons and their limits.
An island made legible|Chapters V–VIII|How do records, routines, and possessions help Crusoe establish control?|Design an inventory with a commentary on what it leaves out.
Labor and interpretation|Chapters IX–XII|How do practical work and religious explanation interact in his account?|Write paired annotations for one problem and its interpretation.
Fear and other people|Chapters XIII–XV|How do encounters challenge the idea of an empty island available for possession?|Map claims of authority and whose voice is missing.
Allies and command|Chapters XVI–XVIII|How are help, obedience, and power represented in the recoveries of people and property?|Write a scene commentary that questions the narrator’s terms.
Returning and recounting|Chapters XIX–XX|How does the ending preserve or complicate the values developed on the island?|Write an afterword evaluating the narrative’s account of success.''')
 add('kidnapped','Loyalty across divisions','Whole book',[4,8,12,16,21,25,28],
 'Make a journey map showing how David’s loyalties and judgments change alongside the route.',
 'Revise a route label that reduces political or cultural difference to a simple good/bad division. Use a particular exchange as evidence.',
 '''The house of Shaws|Chapters I–VI|How does David learn to distrust appearances of family protection?|Create a dossier of warning signs, distinguishing hindsight from what he knows then.
Shipboard alliances|Chapters VII–XII|What makes an alliance possible between people with different commitments?|Write a comparison of David’s and Alan’s reasons for cooperating.
Landing in a conflict|Chapters XIII–XVIII|How does the landscape become entangled with political danger?|Annotate a route with information the traveler lacks.
A friendship under strain|Chapters XIX–XXIV|How do hunger, pride, and disagreement test loyalty?|Write a dialogue commentary that gives both positions a fair account.
An inheritance reconsidered|Chapters XXV–XXX|How does recovering an inheritance differ from recovering a sense of home?|Create a final travel entry comparing the beginning and ending.''')
 add('call-wild','Learning under force','Whole book',[3,6,9,12,15,18,20],
 'Trace Buck’s changing responses across three environments, distinguishing adaptation, attachment, coercion, and the narrator’s evolutionary framing.',
 'Revise a claim that treats violence as a simple lesson or the narrator’s theories as scientific fact. Attend to the novel’s racist representations.',
 '''A life disrupted|Chapter I|How does the narrator’s knowledge intensify the reader’s sense of Buck’s vulnerability?|Write a before-and-after portrait of what Buck can expect.
Rules imposed by violence|Chapters II–III|How does Buck learn the new environment’s demands?|Create an adaptation record that keeps coercion visible.
Work and exhaustion|Chapters IV–V|How do different human handlers shape the meaning of labor and survival?|Write a comparison of responsibility across two episodes.
Attachment|Chapter VI|How does the relationship with Thornton complicate the idea of a purely wild destiny?|Annotate an action for both dependence and agency.
The call and the ending|Chapter VII|How does the ending turn an individual story into a legend?|Write two readings of the ending, including its racialized framing.''')
 add('white-fang','Experience and the possibility of trust','Whole book',[4,8,12,16,20,24,27],
 'Build a sequence of learning histories for White Fang, showing how settings and treatment change what he expects from others.',
 'Revise an explanation that treats cruelty as inevitable or trust as instantaneous. Distinguish the narrator’s theories from particular experiences.',
 '''A hostile landscape|Part I|How does the opening place vulnerability within the environment?|Create a landscape commentary that separates observation and personification.
Early experience|Part II|How is the young animal’s world built through encounters rather than abstract knowledge?|Write a learning record from a specific encounter.
Human authority|Part III|How does the narration frame dependence on people?|Annotate a scene for both perceived power and actual control.
Cruelty and intervention|Part IV|How does the narrative show the effects of sustained mistreatment?|Create an account of change that avoids blaming the animal for imposed conditions.
Learning trust|Part V|What makes a different relationship possible, and what difficulties remain?|Write an ending commentary grounded in gradual changes.''')
 add('gulliver','The traveler becomes a subject','Whole book',[6,12,18,24,28,31],
 'Create a comparative travel journal that examines Gulliver’s standards of judgment as carefully as the societies he describes.',
 'Revise an entry that confuses the narrator’s judgment with the satire’s final position. Include a detail that destabilizes his authority.',
 '''Small people and large claims|Part I, A Voyage to Lilliput|How does altered scale expose familiar claims about power and importance?|Create an exhibit label for an ordinary practice made strange.
Becoming the small observer|Part II, A Voyage to Brobdingnag|How does the change in scale reverse who gets to judge whom?|Write paired judgments from traveler and host.
Knowledge and institutions|Part III, Laputa and the later islands|How does the satire test the usefulness and authority of specialized knowledge?|Design a critical report on one institution, grounded in its description.
A divided idea of humanity|Part IV, the Houyhnhnms|How does Gulliver’s admiration depend on dehumanizing distinctions?|Write a closing dialogue that challenges a key assumption in his account.''')
 add('scarlet','A symbol under public judgment','Whole novel, with optional Custom-House introduction',[4,8,12,16,20,23,26],
 'Create a history of the letter’s meanings across speakers and scenes, explaining who has power to define it and where definitions change.',
 'Revise a statement that treats the community’s judgment as the novel’s only judgment. Attend to changes in narration and perspective.',
 '''Public exposure|Chapters I–IV|How does the opening distribute knowledge between Hester, the crowd, and the reader?|Create an information map for the scaffold scene.
Life at the margins|Chapters V–VIII|How do work, parenthood, and exclusion complicate the imposed symbol?|Curate two scenes that resist a simple public label.
Concealed suffering|Chapters IX–XII|How does hidden knowledge shape the relationships around Dimmesdale?|Write a scene annotation about the gap between appearance and understanding.
Changing meanings|Chapters XIII–XVIII|How do Hester’s actions and conversations alter the letter’s meaning?|Create a sequence of competing definitions with evidence.
Revelation and memory|Chapters XIX–XXIV|How does the ending complicate the desire for a single final account?|Write an afterword that identifies what the narrator leaves uncertain.''')
 add('two-cities','Private lives and public violence','Whole book',[5,10,15,20,25,30,35,38],
 'Build a dual-city dossier connecting recurring images, personal loyalties, and competing accounts of justice.',
 'Revise a claim that treats a crowd or social class as one mind. Distinguish the novel’s narrative framing from complete historical explanation.',
 '''Recalled to life|Book I, Chapters I–VI|How do secrecy and recovery shape the first connections between characters?|Create a record of what each traveler knows and conceals.
A public accusation|Book II, Chapters I–VIII|How are private identities exposed to public judgment?|Write a comparison of two spectators’ possible readings of a scene.
Promises and pressures|Book II, Chapters IX–XVI|How do private commitments develop within unequal social conditions?|Map a promise alongside the pressures that might test it.
Revolution and return|Book II, Chapters XVII–XXIV|How does a journey acquire a different meaning after political change?|Write a travel warning grounded in the shifting context.
Trial and memory|Book III, Chapters I–VIII|How do remembered injuries influence the meaning of justice?|Create an evidence notebook that distinguishes testimony and inference.
Sacrifice and narration|Book III, Chapters IX–XV|How does the ending connect an individual act with a vision of the future?|Write two readings of the final vision, acknowledging its narrative construction.''')
 add('copperfield','Who becomes the hero of a life?','Whole book',[7,14,21,28,35,42,49,55,60],
 'Create a critical autobiography map that contrasts the child’s experience with the adult narrator’s choices about emphasis, blame, and significance.',
 'Revise a claim that assumes memory is transparent. Explain a specific effect of retrospective narration.',
 '''A narrated childhood|Chapters 1–9|How does adult narration shape our access to the child’s vulnerability?|Annotate a scene with two time perspectives.
Work and refuge|Chapters 10–18|How do labor and dependence change the possibilities David can imagine?|Create a map of help and constraint.
Entering adult society|Chapters 19–27|How does David’s admiration affect his judgments?|Write an account that distinguishes charm from evidence of character.
Ambition and attachment|Chapters 28–36|How do work and intimate expectations influence one another?|Create a double chronology of public goals and private assumptions.
Domestic ideals tested|Chapters 37–45|What does the narrative expose about its ideas of marriage and care?|Annotate an ideal against the experience that complicates it.
Disclosure and loss|Chapters 46–55|How do revelations force earlier scenes to be reread?|Write a revised interpretation of a previous judgment.
Making a life story|Chapters 56–64|How does the ending organize a complicated life into a meaningful account?|Design a final contents page with commentary on inclusion and omission.''')
 add('oliver','Institutions that call themselves caring','Whole book',[6,12,18,24,30,36,41,45],
 'Create a critical guide to the institutions and households Oliver encounters, comparing stated purposes with actual treatment.',
 'Revise an entry that reproduces the narrator’s antisemitic framing. Analyze the representation while keeping specific actions and systems in view.',
 '''An institution’s child|Chapters I–VIII|How does irony expose the distance between charitable language and treatment?|Annotate a rule or speech for what it conceals.
A new kind of household|Chapters IX–XVIII|How is apparent welcome entangled with exploitation?|Make an evidence map distinguishing Oliver’s knowledge from the reader’s.
Danger and aftermath|Chapters XIX–XXVIII|How does the narrative alternate suspense with vulnerability?|Create a sequence showing who controls the choices available to Oliver.
Protection and disclosure|Chapters XXIX–XXXVI|How do new relationships change what can be known about him?|Write a report from a careful observer, marking uncertainty.
Secrets in circulation|Chapters XXXVII–XLV|How does information create both danger and possibility?|Map the costs of sharing or concealing a piece of knowledge.
Resolution and its limits|Chapters XLVI–LIII|What does the personal resolution settle, and which social problems remain?|Write an afterword that distinguishes an individual rescue from institutional reform.''')
 add('wuthering','Stories within stories','Whole book',[5,10,15,20,25,30,34,37],
 'Construct a narrator’s casebook showing how Lockwood, Nelly, and embedded voices influence the account of attachment, property, and harm.',
 'Revise a claim that romanticizes coercion or treats a narrator’s report as direct access to every mind. Identify who knows what.',
 '''An outsider arrives|Chapters I–V|How does Lockwood’s first encounter reveal the limitations of his social reading?|Create an annotated first impression.
A childhood reconstructed|Chapters VI–X|How does Nelly organize the early relationships into a story of change?|Write a source note for an embedded account.
Possession and conflict|Chapters XI–XVI|How are care, control, and injury distinguished or confused?|Annotate a scene with attention to power and consequences.
The next generation|Chapters XVII–XXI|How do inherited circumstances shape new relationships?|Create a map of constraints without treating them as destiny.
Confinement and knowledge|Chapters XXII–XXVIII|How do limits on movement and information reinforce one another?|Write a dossier of what a character can and cannot choose.
An ending reported|Chapters XXIX–XXXIV|How does the narrative’s closing perspective change our sense of repetition and possibility?|Write two possible readings of the final scene, grounded in narration.''')
 add('northanger','Reading stories and reading people','Whole book',[4,8,12,16,20,23,26],
 'Create Catherine’s evolving reading notebook, comparing Gothic expectations, social assumptions, and evidence about real people.',
 'Revise an entry that implies imagination alone causes error. Explain how social manipulation and limited information also matter.',
 '''A heroine proposed|Chapters 1–6|How does the narrator invoke and revise expectations about a heroine?|Write an annotated character introduction.
Learning social scripts|Chapters 7–12|How do invitations and conversations create misleading appearances?|Create an evidence table for a social misunderstanding.
Expectations take shape|Chapters 13–18|How do books and personal desires influence Catherine’s interpretations?|Write an interpretation and a competing explanation of one encounter.
At the abbey|Chapters 19–25|How does the setting invite and then test Gothic expectations?|Design an annotated room plan separating observation and projection.
Judgment reconsidered|Chapters 26–31|What does Catherine learn about ordinary power that a Gothic fantasy did not explain?|Write a revised reading guide for both books and people.''')
 add('silas','What can replace lost trust?','Whole book',[4,8,12,16,19,22],
 'Create a history of what Silas values and relies on, connecting objects, relationships, and the community’s changing interpretations.',
 'Revise an explanation that makes caregiving a simple replacement for property. Account for agency, obligation, and continuing uncertainty.',
 '''Work and exclusion|Chapters I–V|How do suspicion and betrayal shape Silas’s withdrawal?|Write an account distinguishing community rumor from narrated experience.
A loss interpreted|Chapters VI–X|How does the village explain an event it does not fully understand?|Create a set of competing explanations and their evidence.
An unexpected relationship|Chapters XI–XV|How does caring change Silas’s relation to time and community?|Design an annotated comparison of two daily routines.
Claims and choices|Chapters XVI–XXI and Conclusion|How does the ending distinguish biological, economic, and lived claims of belonging?|Write a dialogue commentary that respects Eppie’s own choice.''')
 add('innocence','The rules beneath politeness','Whole book',[5,10,15,20,25,29,32],
 'Make a social rulebook with annotations showing who enforces each rule, who benefits, and how Archer’s viewpoint limits what we see.',
 'Revise a claim that treats social convention as equally binding on everyone. Explain a gender or class difference through a particular scene.',
 '''The public gaze|Book I, Chapters I–VII|How does public performance establish private expectations?|Annotate a social event as a map of attention.
An outsider’s position|Book I, Chapters VIII–XIII|How does the treatment of Ellen reveal the boundaries of belonging?|Write two accounts of the same decision from different social positions.
Commitment and appearance|Book I, Chapters XIV–XVIII|How do choices become difficult to separate from expectations?|Create a decision record that identifies the unspoken rules.
Life within the rules|Book II, Chapters XIX–XXVII|What can the reader infer that Archer does not fully recognize?|Write a scene commentary on limited perspective.
Distance and retrospect|Book II, Chapters XXVIII–XXXIV|How does the final distance change the meaning of a possible encounter?|Write competing readings of Archer’s final choice.''')
 add('much-ado','The evidence of overheard words','Whole play',[3,6,9,12,15,18,20],
 'Create a stage notebook for two overhearing scenes, contrasting playful persuasion with the destructive use of an accusation.',
 'Revise a production choice that makes public humiliation seem harmless. Explain the unequal consequences of the deceptions.',
 '''Wit and positioning|Act I|How do public exchanges establish what characters want others to believe about them?|Annotate an exchange for performance and vulnerability.
Persuading an audience|Act II|How does overhearing change the apparent credibility of a claim?|Stage a scene with notes about who can see and hear whom.
Deception takes form|Act III|How do similar mechanisms of persuasion serve different purposes?|Create a comparison of two planned deceptions.
An accusation in public|Act IV|How do reputation and gender determine whose account is believed?|Write a scene commentary attending to absent evidence.
Revelation and repair|Act V|What does the ending repair, and what does its comic form leave uneasy?|Write a director’s note that preserves the tension.''')
 add('twelfth','Desire and mistaken knowledge','Whole play',[3,6,9,12,15,18,20],
 'Design a performance notebook showing how costume, speech, and audience knowledge shape two scenes of mistaken identity.',
 'Revise a comic choice that erases the harm of the Malvolio plot. Explain how your staging holds humor and discomfort together.',
 '''Performing desire|Act I|How do characters describe love before they understand whom they are addressing?|Annotate the opening metaphor and a later encounter.
Letters and disguises|Act II|How does a character’s desire influence what they accept as evidence?|Stage a reading of the letter with notes about inference.
Knowledge divides|Act III|How does unequal knowledge drive the comedy and create risk?|Map what the audience and three characters know.
Mistreatment and recognition|Act IV|How does the play test the limits of its jokes?|Write a production note for a scene that should unsettle the audience.
A complicated resolution|Act V|How are identities resolved while some feelings remain unsettled?|Write an ending commentary that includes an unresolved voice.''')
 add('julius','Public reasons and private motives','Whole play',[3,6,9,12,15,18,20],
 'Prepare an annotated civic archive of speeches and decisions, tracing how competing descriptions of honor and freedom seek an audience.',
 'Revise a claim that takes a stated motive as complete evidence. Compare speech, action, and what a speaker can know.',
 '''A public celebration|Act I|How do different speakers frame the meaning of Caesar’s popularity?|Create paired annotations for a public event.
Reasons for a decision|Act II|How does Brutus reason from present evidence to a feared future?|Write an argument map marking assumptions and uncertainties.
Persuading the crowd|Act III|How do the funeral speeches organize emotion and evidence differently?|Prepare contrasting delivery notes with textual justification.
Alliance under strain|Act IV|How does private disagreement expose the costs of public ideals?|Annotate a quarrel for conflicting standards of honor.
Consequences and judgment|Act V|How does the ending complicate assigning victory, blame, and moral authority?|Write a final archive label acknowledging a strong competing judgment.''')
 add('sonnets','Time, comparison, and poetic claims','Sonnets XVIII, LXXIII, and CXXX',[1,3,5,7,9],
 'Create an annotated triptych comparing how the three sonnets use a turn in reasoning to revise a familiar statement about beauty or time.',
 'Revise an annotation that treats speaker and author as interchangeable or ignores the poem’s rhetorical situation.',
 '''A poem’s promise|Sonnet XVIII, Shall I compare thee|Where does comparison become a claim about poetry’s power?|Design a two-part reading that makes the turn audible.
Images of lateness|Sonnet LXXIII, That time of year|How do the successive images alter the relation between time and affection?|Create a sequence of images with an explanation of their differences.
Refusing a convention|Sonnet CXXX, My mistress’ eyes|How does rejecting idealized comparisons develop a different claim about love?|Write a commentary that explains the ending rather than treating the poem as simple insult.''')
 add('shropshire','Looking back at what passes','Poems II, XIII, and XL',[1,3,5,7,9],
 'Create a small annotated sequence about time and hindsight, preserving the distinct speaker and situation of each poem.',
 'Revise a connection that makes the three poems say the same thing. Explain a difference in what can be known or recovered.',
 '''Counting springtimes|Poem II, Loveliest of trees|How does the calculation of years change the act of looking?|Make an annotated seasonal image that explains the poem’s turn.
Advice and experience|Poem XIII, When I was one-and-twenty|How does the speaker’s changed age alter the remembered advice?|Write a dialogue between the earlier and later understanding.
A distant country|Poem XL, Into my heart an air that kills|How does the landscape make memory visible while keeping it unreachable?|Design a map with a commentary on why its roads cannot be retraced.''')
 add('walden','An experiment told as an argument','Selected chapters from Walden',[4,8,12,16,19,22],
 'Create an annotated account of deliberate living that weighs the narrator’s observations, claims, omissions, and intended audience.',
 'Revise an entry that turns an individual literary experiment into a universal prescription. Explain a limitation or excluded circumstance.',
 '''Accounting for a life|Economy|How does the language of costs and necessities become an argument about values?|Write a critical balance sheet with both stated and unstated costs.
Declaring a purpose|Where I Lived, and What I Lived For|How do repeated declarations and metaphors shape the idea of deliberate living?|Annotate a paragraph for its argument and rhetorical effect.
Being alone|Solitude|How does the chapter distinguish physical distance from a felt relation to others?|Create a paired reading of two descriptions of company.
Leaving the experiment|Conclusion|How does the ending invite readers to act without simply copying the author’s life?|Write a response that accepts one challenge while qualifying another.''')
 add('civil-disobedience','Conscience and the state','Three selected passages from the essay',[2,4,6,8,10],
 'Build an argument map of the essay’s claims about authority and conscience, with a carefully represented objection at each major step.',
 'Revise an objection that is too easy to dismiss. Distinguish analysis of the historical essay from advice about present-day legal action.',
 '''The opening claim|Opening five paragraphs, beginning I heartily accept the motto|How does the argument move from expediency to conscience as a standard?|Map premises, conclusions, and an assumption that needs defense.
The experience of imprisonment|The paragraph beginning I have paid no poll-tax for six years and the following four paragraphs|How does the prison narrative serve the argument about the state’s power?|Annotate the relationship between personal experience and general claim.
An imagined state|The essay’s final paragraph, beginning The authority of government|What conditions would make authority legitimate in the essay’s closing vision?|Write a fair objection and a possible reply grounded in the closing paragraph.''')
