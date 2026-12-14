from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
stages=[]
def stage(id,track,title,goal,sources,books,teach,model,practice,checkpoint,transfer,criteria,support,stretch,readingBook=None,secondBook=None,intro=False):
 prev=next((s['id'] for s in reversed(stages) if s['track']==track),None)
 d=dict(id=id,track=track,title=title,goal=goal,sources=sources,books=books,teach=teach,model=dict(zip(['task','response','notice'],model)),practice=practice,checkpoint=checkpoint,transfer=transfer,criteria=[dict(id=f'c{i}',label=c[0],help=c[1]) for i,c in enumerate(criteria)],support=support,stretch=stretch)
 if prev:d['prerequisite']=prev
 if readingBook:d['readingBook']=readingBook
 if secondBook:d['secondBook']=secondBook
 if intro:d['introductoryUnit']=True
 stages.append(d)
stage('primer-foundations','Primer','Sounds into sentences','Blend familiar sounds, spell a word, and make a sentence of your own.',['foundations','elementary'],['peter','tiggy'],[
 'Work with a reading partner if the directions are new to you. Say the sounds of m, a, s, t, n, p, c, and r. Here a has the sound in apple and c has the sound at the beginning of cat. Say consonant sounds without adding “uh.”',
 'Point to m, a, t. Say each sound and join them: mat. Change m to s and read again. When spelling, say a word, separate its sounds, and choose letters to represent them.',
 'A sentence gives a whole idea. Say who or what it is about and what happens. Write it with a capital letter and an ending mark. The introductory six-session unit provides guided practice before this checkpoint.'
],['Build a sentence with familiar words.','A cat sat. I chose cat to name the animal and sat to tell what it did.','The sentence is an example, not a line to copy. You can make a different idea with the sounds and words you know.'],
 'Use the introductory unit below to practice sounds, blending, spelling, and sentences. Record one word you built and explain one sound you changed.',
 'Read mat, map, and tap aloud. Explain one sound change. Then write a different sentence with familiar words and read it back. Record your reading and sentence here, or ask a partner to transcribe what you actually read and wrote.',
 'Ask a partner to choose two other words using these letters, without showing their spelling. Write them on paper, then check the sounds. Record the words, your first spelling, and any correction. If no partner is available, leave this for later rather than treating copying as spelling.',
 [('I matched sounds and letters.','I can explain the sounds in the words I read.'),('I attempted spelling without copying.','My record shows my first attempt as well as any correction.'),('I made a complete sentence.','My sentence communicates my own idea and has a beginning and ending.')],
 'Return to Meet the sounds or Make a word in the introductory unit. Work on just two or three sounds before joining them. Adult help with directions is welcome; record help with the answer as supported work.',
 'Make two connected sentences with a change between the beginning and end.',intro=True)
stage('primer-vowels','Primer','Short vowels and word building','Distinguish short vowel sounds while keeping track of every sound in a word.',['foundations'],['moppet','jeremy'],[
 'Review the first-stage letters. Add b as in bat, d as in dog, f as in fan, g as in gap, h as in hat, l as in lap, and w as in wet. Practice a few at a time with a partner; do not rush through unfamiliar sounds.',
 'Listen to the middle sounds in map, hen, sit, hot, and sun. These are examples of the five short vowels. Mouth shapes and accents vary; listen to a familiar spoken word with your partner.',
 'Build a word from beginning to end. Read it, change one letter, and read again. Do not guess from the first letter or a picture. Reread a short sentence after working out its words.'
],['Change one sound in a word.','I changed the i in pin to e and read pen. The beginning /p/ and ending /n/ stayed the same.','Notice the middle sound, then check the entire word.'],
 'Build and read hat, hot, and hut. Describe what your mouth and voice do differently. Try: A hen sat. A dog ran.',
 'Read and compare pan, pen, and pin. Explain which letters stay the same and which sound changes. Write a sentence using one word from the group.',
 'Choose a short vowel different from the one in your sentence. Ask a partner to say two familiar three-sound words using the letters taught so far. Write them without looking at a model, read them back, and record the attempts.',
 [('I heard the vowel difference.','I compared the middle sounds rather than guessing from the first letter.'),('I checked every sound.','My spelling and reading account for the beginning, middle, and ending.'),('I used a word meaningfully.','My sentence makes sense and I can explain the chosen word.')],
 'Use one contrast at a time, such as pin and pen. A partner can model each spoken word before you try another pair.',
 'Make a word chain with three changes. Explain what changed at each step.')
stage('primer-blends','Primer','Blends and letter teams','Keep the sounds in a blend and recognize a consonant team.',['foundations'],['tailor','timmy'],[
 'Review short vowels. Add j as in jam, k as in kit, v as in van, and z as in zip as needed. Practice new sounds separately before using them in words.',
 'In stop, s and t each keep a sound. Say the sounds in order and join them. In ship, s and h work together for one sound. Compare shop and stop to hear the difference.',
 'Practice sh as in ship, ch as in chin, and th as in thin. The th in this has a different, voiced sound: feel the vibration at your throat. These spellings need repeated practice in words and sentences.'
],['Explain the beginning of a word.','In shop, sh works together. In stop, I hear /s/ followed by /t/. Both words end with the sounds represented by o and p.','Two letters do not always mean two separate sounds.'],
 'Read ship, chin, thin, stop, and hand with a partner. Mark the letter team or blend. Read: A fish swam. Preteach w and the spoken word swam if needed.',
 'Compare shop and stop, then chin and chip. Explain a letter team and a separate sound. Write and read a new sentence using one of these words.',
 'Ask a partner for a new short word with sh or ch, then a word with an initial or final blend. Write each on paper without a spelling model. Mark the sounds and record what needed correction.',
 [('I distinguished a team from a blend.','I explained when letters work together and when both sounds remain.'),('I kept the ending sounds.','I read and spelled the whole word, including its end.'),('I used a new word in a sentence.','I can read back and explain my sentence.')],
 'Move counters for sounds before matching letters. For ship, move three counters, with sh over the first counter. Then compare a four-sound word such as stop.',
 'Find a consonant team in a supported story. A partner can help with other untaught spellings.')
stage('primer-long-vowels','Primer','Vowel patterns','Compare familiar short vowels with a few long-vowel spellings.',['foundations'],['tiggy','peter'],[
 'Read cap and cape with a partner. In this pair the final e changes the vowel sound. Compare kit and kite, then hop and hope. This is a useful pattern, not a rule that explains every English word.',
 'Learn ee in seed, ai in rain, and oa in boat one pattern at a time. Say a word, find the vowel spelling, and blend the whole word. Review earlier short-vowel words between new examples.',
 'Use meaning to check a word after decoding it, not to replace reading its letters. When a word does not fit a familiar pattern, ask for its pronunciation and compare the surprising part.'
],['Explain why two written words sound different.','Cap has a short a. In cape, a and the final e form the long-a pattern. I still read c at the start and p at the end.','Check both the vowel pattern and the remaining consonants.'],
 'Read kit/kite and hop/hope. Build seed, rain, and boat. Read: A seed fell in wet sand. Review fell with a partner before reading.',
 'Choose one short-vowel/final-e pair and one vowel-team word. Read them, explain the spelling patterns, and compose a sentence with one of the words.',
 'With a partner, try a new word that follows one of these patterns. Record the word, how you decoded it, and a meaningful sentence. Then revisit a short-vowel word so the new pattern does not replace the old one.',
 [('I noticed the spelling pattern.','I pointed to the letters representing the vowel sound.'),('I checked the whole word.','I kept the consonant sounds when applying a vowel pattern.'),('I applied the pattern beyond the model.','I explained a new example and checked that its meaning made sense.')],
 'Practice one pair first. If cape is unfamiliar as a spoken word, discuss its meaning before comparing it with cap. Do not introduce all three vowel teams in one sitting unless they are already familiar.',
 'Collect a word that does not behave as expected. Explain what needs to be learned about that particular word.')
stage('primer-word-parts','Primer','Small parts, larger words','Use a familiar base and a meaningful ending or beginning.',['foundations','retrieval'],['burgess-birds','burgess-animals'],[
 'A word can contain a base plus a meaningful part. In cats, cat names the animal and s tells us there is more than one. Listen: the ending can sound different in cats and dogs.',
 'Compare help, helping, and helpful. The base help connects the meanings. Read each whole word aloud after noticing its parts. Some words change spelling when an ending is added; do not assume that every ending can simply be attached.',
 'The beginning re- can mean again, as in reread. Un- can mean not, as in unkind, or reverse an action, as in untie. Discuss the spoken meaning before treating parts as clues.'
],['Work out a longer familiar word.','In helping I recognize help. The ending ing connects it to an action that is happening. I read helping as a whole word and try it in a sentence.','Word parts help with reading and meaning together; they are clues to confirm.'],
 'Compare cat/cats, help/helping, and read/reread with a partner. Explain a change in meaning for each pair.',
 'Explain the base and added part in helpful and reread. Use each in a sentence that shows its meaning.',
 'Find a new word with a familiar base or meaningful part in your reading. Ask a partner or use a dictionary to check the whole meaning. Record your first idea and what you confirmed or changed.',
 [('I identified a real meaningful part.','My division connects to the word’s meaning, not just a matching string of letters.'),('I checked the whole meaning.','I used the context or a reliable explanation to confirm my idea.'),('I used the word accurately.','My sentence demonstrates the meaning I describe.')],
 'Begin with plural s on familiar nouns. If the base is unfamiliar, teach its spoken meaning before asking the learner to interpret an ending.',
 'Compare two meanings of un- in examples you can explain. Ask for help with untaught vowel patterns.')
stage('primer-connected','Primer','Read, explain, and compose','Read a short connected text, explain evidence, and create linked sentences.',['foundations','comprehension','elementary'],['peter','moppet','tiggy'],[
 'Read a short passage after practicing any unfamiliar spellings. Reread for phrasing and meaning; speed is not the goal. A partner can model a sentence and listen as you try it again.',
 'Separate what the words say from what you imagine. Point to the words behind your answer. If you lose the meaning, stop, reread, and ask about an unfamiliar word.',
 'Original practice text: “Sam has a boat. Rain fell on the boat. Sam ran to a shed.” Preteach has (s sounds /z/) and to, whose vowel is often reduced in speech. The other patterns have appeared in this pathway.'
],['Explain an idea using the practice text.','The boat got rain on it because the second sentence says rain fell on the boat. I do not know whether Sam likes the rain.','One statement comes from the text. The other acknowledges something the text does not tell us.'],
 'Read the practice text aloud with support as needed. Tell the events in order. Then reread with attention to the sentence endings.',
 'Reread independently when ready. Where did Sam go? Use the words to explain your answer. Add one new sentence that could follow, and label it as your own invention.',
 'Write two connected sentences about a different character and a change of weather. Read them back, check their order, and explain one spelling or punctuation decision.',
 [('I read the words rather than guessing.','Record any word-reading help; listening comprehension alone does not establish independent reading.'),('I connected an answer to the text.','I distinguished stated information from my invented continuation.'),('I composed and reread connected sentences.','My ideas follow an understandable order and I checked their spelling and endings.')],
 'Return to the particular sound or spelling that interrupted reading. Keep rich read-aloud stories alongside this controlled practice. Completing this starter pathway does not establish that every phonics pattern is secure.',
 'Try a short literary passage with a partner. Explain which words you read yourself and which were supplied.')
stage('reader-retell','Reader','Events, causes, and gist','Retell a short text while preserving its important causes.',['comprehension','elementary'],['aesop','jeremy','moppet'],[
 'After a short section, say who is involved, what changes, and why. A retelling keeps the important events; a gist statement compresses the central situation.',
 'Connect cause and effect carefully. “Then” tells order; “because” claims a reason. Check that the text supports a reason before including it.',
 'Read the selected fable below. When an unfamiliar word blocks meaning, ask about it, then reread the sentence. A fable’s printed moral is one interpretation to examine rather than an answer to copy.'
],['Explain a cause in an original practice situation: “The gate was locked. Inez returned for the key.”','Inez returned because she needed a key to get through the locked gate. The second action responds to the obstacle in the first sentence.','The explanation connects events. It does not invent who locked the gate.'],
 'Retell The Crow and the Pitcher in three steps. Mark the problem, an attempted solution, and a change.',
 'Write a short retelling and a one-sentence gist of the fable. Explain one detail you kept and one you left out.',
 'Choose a different short story or fable from your library. Name it, retell its main events, and explain a cause using a precise detail. You can use your own sentences even when a partner types them.',
 [('I preserved the important events.','My retelling makes the problem and change understandable.'),('I supported a cause.','I distinguished an explanation supported by the text from a guess.'),('I condensed without distorting.','My gist and omissions preserve the central situation.')],
 'Make an oral three-step retelling first. Point to each event in the text before connecting them in writing.',
 'Offer a second possible gist and explain how its emphasis differs.',readingBook='aesop')
stage('reader-inference','Reader','Details and inferences','Make an interpretation and explain what the passage leaves uncertain.',['comprehension','adolescent'],['peter','jeremy','tiggy','timmy'],[
 'An observation identifies something in the words. An inference connects that detail with an idea the words do not state directly.',
 'Useful interpretations explain their evidence. More than one interpretation may fit, but each needs support. If a detail could mean something else, say so.',
 'Read the Peter Rabbit passage below. Imagine the home, then return to its actual description before deciding what it suggests.'
],['Interpret this original sentence: “Lena folded the note twice before handing it over.”','Folding the note might suggest care or hesitation. The action is visible, but the sentence does not tell us Lena’s feeling. I would need the surrounding scene to choose between those ideas.','An inference is offered with a limit; a feeling is not presented as a stated fact.'],
 'List two details in the rabbit home description. For each, write what it makes you imagine and whether that idea is directly stated.',
 'Does the rabbits’ home seem protected, hidden, or something else? Develop an interpretation with two details. Describe another reading that could fit.',
 'Choose a different descriptive paragraph from a library book. Name the passage, distinguish a stated detail from an inference, and explain what further evidence would help you.',
 [('I separated detail and inference.','My response identifies what the text says and what I add.'),('I explained evidence.','I showed how particular words support the interpretation.'),('I allowed a plausible alternative.','The alternative fits the passage, and I identified a real uncertainty.')],
 'Use two columns headed “The words say” and “I think.” Talk through one detail before composing the response.',
 'Find a later passage that strengthens or changes your first interpretation.',readingBook='peter')
stage('reader-paragraph','Reader','Build and revise a paragraph','Develop one idea with connected sentences and useful evidence.',['elementary','comprehension'],['willows','betsy','little-men','railway'],[
 'Choose one idea worth explaining. Introduce it, add relevant details, and explain why they matter. There is no required sentence count or formula.',
 'Connect sentences so a reader can follow your thinking. Pronouns need clear referents. Words such as but, because, and although describe different relationships.',
 'Revise meaning before polishing punctuation. Read the paragraph aloud. Ask where a reader needs more explanation or where an unrelated sentence interrupts the idea.'
],['Revise an original explanation: “Mira waited. The bus was late. Mira checked the timetable.”','Although the bus was late, Mira checked the timetable before leaving. This version makes the decision clearer, but it adds that Mira might leave; I should use it only if the surrounding text supports that idea.','Combining sentences changes meaning. A smoother sentence still needs to be faithful to the evidence.'],
 'Read the invitation between Rat and Mole below. Write three notes about how the speakers respond to each other. Group notes that support the same idea.',
 'Develop a paragraph about the invitation: what makes it welcoming, hesitant, or both? Use exact details and explain the relationship between at least two sentences in your paragraph.',
 'Write a new paragraph about a different conversation or invitation in a book. Name the passage. Revise one sentence for clarity and show the before and after versions with a reason.',
 [('My paragraph develops a clear idea.','The sentences belong together rather than collecting unrelated observations.'),('My evidence is explained.','I connected details to the idea in my own words.'),('My revision improves meaning.','I can explain the effect of the change and check that it preserves the source.')],
 'Say the central idea aloud, then choose two details that help explain it. Draft before worrying about every punctuation mark.',
 'Experiment with two different sentence openings and explain their effects on emphasis.',readingBook='willows')
stage('reader-creation','Reader','Create with a purpose','Plan, compose, and revise a short piece shaped by a reading.',['elementary','secondary'],['oz','alice','enchanted-castle','treasure-seekers'],[
 'Choose what you want a reader to understand or feel. A scene, letter, explanation, or illustrated sequence can serve different purposes.',
 'Use the source carefully. When changing a viewpoint or inventing a continuation, identify which details come from the text and which are yours.',
 'Plan briefly, draft, reread, and revise. Revising can mean changing the order, adding a missing reason, or cutting a distracting detail—not only correcting spelling.'
],['Plan an original scene about a misunderstanding.','Purpose: show how a character changes a first judgment. Plan: a missed greeting, a mistaken conclusion, then a discovery that the other person was carrying something fragile.','The plan prepares a change. It leaves room to decide the sentences while drafting.'],
 'Read the Wizard of Oz selection below. Choose one contrast between what a character says and what the character does. Plan a response that makes that contrast visible.',
 'Create a short scene, letter, or illustrated sequence responding to that contrast. Add an explanation distinguishing source details from invention and describing the effect you intended.',
 'Ask someone what your piece makes them understand, or reread it after a break. Revise a meaningful part and explain why it better serves your purpose. Save the original and revised section.',
 [('I made purposeful choices.','The form and details serve a stated effect or audience.'),('I respected the source.','My explanation distinguishes evidence from invention.'),('I revised something consequential.','The revision improves meaning, organization, or effect, not only surface correctness.')],
 'Choose a three-moment illustrated sequence and explain each panel orally before writing. A partner may transcribe your own explanation.',
 'Create a second version for a different audience and explain what you changed.',readingBook='oz')
stage('cultivator-close','Cultivator','Language and competing readings','Trace how particular language supports and limits an interpretation.',['secondary','adolescent'],['alice','looking-glass','sonnets','hamlet'],[
 'Begin with a small textual pattern: repetition, an unexpected comparison, sentence order, or a shift in voice. Describe it before assigning an effect.',
 'Explain the connection between language and interpretation. A label such as imagery is a starting point; the analysis lies in explaining what the particular wording does here.',
 'Test your claim against a detail that resists it. Literary interpretation can remain provisional without becoming unsupported opinion.'
],['Analyze the original sentence “At last the room was quiet; at last she could hear the clock.”','Repeating “at last” suggests relief, yet the newly audible clock could make the quiet unsettling. The second clause complicates the first impression instead of fixing one emotion.','The analysis follows wording and syntax, then keeps a competing effect in view.'],
 'Read Alice’s cats/bats passage below. Track the repeated words and the changes in their order. Explain what changes logically and what remains playful.',
 'Develop a close reading of the passage’s language and order. Support a claim with at least two precise details, then examine a plausible competing interpretation.',
 'Apply the same approach to a different passage or poem. Identify its author and location, quote briefly or describe exact wording, and explain why one feature has a different effect in the new context.',
 [('I analyzed particular language.','My explanation moves beyond naming a device.'),('I developed a defensible claim.','I connected details to a coherent interpretation without treating it as the only possible one.'),('I tested and transferred the reading.','I considered resistance in the text and adapted the method to a different passage.')],
 'Annotate only one sentence or short stanza first. Ask what changes if one word or sentence order is altered, then return to the original.',
 'Trace the pattern across a longer chapter and revise your initial claim.',readingBook='alice')
stage('cultivator-argument','Cultivator','An argument with evidence','Build a literary argument that explains its evidence and addresses a serious alternative.',['secondary','adolescent'],['aesop','holmes','julius','civil-disobedience'],[
 'A literary argument makes a contestable claim about how a text works or what it suggests. It is more focused than a topic and more debatable than a plot fact.',
 'Select evidence for the work it does in your reasoning. Explain how it supports the claim; a quotation does not interpret itself. Keep the claim within what the evidence can establish.',
 'Address the strongest plausible alternative, not an easily dismissed position. You may qualify your claim rather than insisting that every detail confirms it.'
],['Refine a claim about an original story in which a locked gate is eventually opened.','A broad claim is “The story is about freedom.” A more testable one is “The changing description of the gate shifts freedom from an imagined escape to a shared responsibility.” That claim would need evidence from both descriptions.','The refined claim specifies a textual change and the evidence needed; it does not invent that evidence.'],
 'Revisit the Crow and the Pitcher. Generate two claims: one emphasizing persistence, another emphasizing a changed method. Find the details each would need.',
 'Argue which quality best explains the crow’s success, allowing a combination if the evidence warrants it. Develop connected reasoning, cite the relevant actions, and address another explanation.',
 'Choose a more demanding library passage or chapter. Write a focused claim, an evidence-based paragraph, and a response to a strong alternative. State one limit of your argument.',
 [('My claim is focused and contestable.','A reader could reasonably disagree and examine the text with me.'),('My reasoning connects evidence and claim.','I explain relevant details and avoid claiming more than they show.'),('I engage a serious alternative.','I represent it fairly and explain how it changes or limits my claim.')],
 'Make a claim/evidence/reasoning plan before drafting. If the claim could fit any book unchanged, make it more specific.',
 'Expand to a multi-paragraph essay with an intentional sequence of reasons.',readingBook='aesop')
stage('cultivator-synthesis','Cultivator','Connect texts without flattening them','Develop an insight from two texts while preserving a meaningful difference.',['secondary','adolescent'],['verses','alice','dickinson','shropshire'],[
 'Comparison begins with a shared question, not a list of similarities. Ask what both texts help you investigate.',
 'Synthesis explains an insight that emerges from bringing texts together. It may show a tension or limit rather than a single agreement.',
 'Keep authors, speakers, situations, and genres distinct. A child’s voice in a poem and a narrator’s account of a fictional child do different work.'
],['Connect two original observations: “The map shows the quickest route” and “The traveler stops to watch the birds.”','Together they suggest a tension between efficient travel and attentive experience. The map itself does not reject observation; the contrast comes from the traveler’s use of time.','The connection produces an idea while avoiding a false claim that the sources explicitly disagree.'],
 'Read The Swing and Alice’s cats/bats passage below. Make a two-column note about movement, perspective, and imaginative play. Keep quotations and your interpretations separate.',
 'Use both texts to answer: how can movement change an imagined world? Develop a shared insight and a significant difference, explaining details from each text.',
 'Choose two different library texts connected by a question of your own. Name the passages, build a synthesis paragraph, and explain something your connection must not erase.',
 [('I used both texts substantively.','Each text contributes evidence and reasoning to the insight.'),('I developed a connection beyond a list.','The response explains what becomes visible when the texts are considered together.'),('I preserved differences and limits.','I kept voices and contexts distinct and avoided claiming agreement without evidence.')],
 'Begin with one detail from each text and a sentence explaining their relationship. Add a difference before expanding the argument.',
 'Bring in a third text that complicates the connection rather than merely confirming it.',readingBook='verses',secondBook='alice')
stage('cultivator-project','Cultivator','Plan, produce, and revise','Carry a sustained creative or critical project through a justified revision.',['secondary','elementary'],['garden','women','jane-eyre','moby-dick','two-cities'],[
 'Choose a question that a whole work can sustain. Identify two or more reading milestones where you expect your answer to develop or change.',
 'Match the form to your purpose: a literary essay, a sequence of scenes, an annotated visual work, or another explained form. The book’s curated project plan offers concrete options and editable dates.',
 'Use revision to reconsider meaning, evidence, structure, and audience. Preserve an earlier version so you can explain what the later version accomplishes.'
],['Plan an original project about how a place changes meaning.','Question: when does a shelter become a restriction? Evidence plan: examine its first description, a conflict involving it, and its final appearance. Product: three annotated scenes with a commentary. Revision test: can a reader distinguish the text’s details from my additions?','The plan names evidence locations, a form, and a way to evaluate the work. It does not predetermine the answer.'],
 'Open a curated plan for a book you want to read. Choose the scope and activities, set realistic dates, and record your guiding question here.',
 'Submit a substantial section of your project or describe a visual work with its analytical commentary. Identify the book and specific reading locations. Explain how the form and evidence address your question.',
 'After feedback or a break, revise a consequential section. Preserve the earlier and revised versions, explain your decision, and name a question the finished work leaves open.',
 [('My project has a sustained purpose.','Its form and sequence serve a question developed through reading.'),('I can account for my evidence and inventions.','I identify source locations and explain creative departures.'),('My revision demonstrates reflection.','I compare versions and justify a change in meaning, structure, or effect.')],
 'Use a passage project first if a whole-book project is too large. Break the work into one reading milestone and one piece of evidence at a time.',
 'Prepare the piece for an audience and write an afterword explaining your choices.')
stage('vocabulary-context','Vocabulary','Context, associations, and recall','Infer a meaning, check it, and retrieve it in a different setting.',['foundations','retrieval','adolescent'],['burgess-birds','willows','crusoe'],[
 'Read the whole sentence and its neighbors. State a tentative meaning and identify the clues; do not treat every nearby word as proof.',
 'Check the meaning in a reliable dictionary or with a knowledgeable adult. A synonym can help, but it may differ in tone, intensity, or use.',
 'Close the definition and explain the meaning from memory. Use the word in another situation, then return to it later. The vocabulary practice screen saves review dates.'
],['Infer shelter in an original sentence: “The hikers waited in the shelter while hail struck the roof.”','Shelter probably means a protected place here. The roof and hail support that idea. A dictionary can confirm the sense; I still need to check whether the word names a place or an action in another sentence.','The inference is tied to context and then verified; it is not a guess based only on sound.'],
 'Explore a word in Vocabulary practice. Save your first inference, associations, checked meaning, and an original sentence.',
 'Choose a word from your reading. Record its source sentence or location, your inference, the clues, and the checked meaning with the dictionary or adult source you used.',
 'Later, without opening the definition, explain the word and use it in a different situation. Then check your recall. Record what you remembered and any adjustment.',
 [('I explained a contextual inference.','I named actual clues and distinguished my guess from a checked meaning.'),('I checked and refined the meaning.','I recorded the reference used and a useful correction or confirmation.'),('I retrieved and transferred it.','I attempted recall before checking and used a new context appropriately.')],
 'Start with a familiar spoken word used in a new sentence. A partner can read the sentence and record your explanation.',
 'Compare two near-synonyms and explain a context in which they cannot be exchanged.')
stage('vocabulary-parts','Vocabulary','Word parts and precise use','Use meaningful parts as evidence, then check a word’s full meaning.',['foundations','adolescent','retrieval'],['journey-earth','war-worlds','walden'],[
 'Look for a familiar base, prefix, or suffix. A base can stand on its own, as help does in helpful. A historical root may not be an independent English word.',
 'Use word parts to propose a meaning, then check the context and dictionary. Similar spelling alone does not prove that words share a meaningful part.',
 'Compare related forms in sentences. Changing a suffix can change how the word functions: help, helpful, and helpfully do different jobs.'
],['Compare helpful and unhelpful.','Help is the base. The ending ful makes helpful describe something that gives help; un- makes unhelpful describe something that does not help in that situation. I check the whole word and use: “The vague directions were unhelpful.”','The sentence tests the meaning of the complete word. Parts are evidence, not a substitute for checking usage.'],
 'Use Vocabulary practice to examine a word family. Compare the meaning and sentence role of two forms.',
 'Choose a word with a meaningful part you can verify. Record the base or root, added parts, a tentative meaning, and the checked whole-word meaning. Identify your reference.',
 'Use two related forms in different sentences. Explain what changes in meaning or grammatical function. Later, retrieve one meaning without opening your notes and check it.',
 [('My word-part analysis is justified.','I distinguish a meaningful part from a coincidental spelling match.'),('I verified the whole meaning.','I checked context and a reliable reference, rather than assuming a literal breakdown is always sufficient.'),('My usage distinguishes related forms.','My sentences show how the forms differ in meaning or function.')],
 'Begin with a transparent family such as help/helpful/unhelpful. Do not begin with an unfamiliar classical root and an unfamiliar whole word at the same time.',
 'Find a word whose modern meaning cannot be predicted fully from its history, and explain the limitation.')
(root/'src/curriculum-stages.json').write_text(json.dumps(stages,ensure_ascii=False,indent=2)+'\n')
(root/'research/advancement/stage-register.json').write_text(json.dumps(stages,ensure_ascii=False,indent=2)+'\n')
print('Stages:',len(stages))
