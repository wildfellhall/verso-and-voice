"""Build reviewed selection records from inspected Gutenberg excerpts, not invented quotations."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
records={r['key']:r for r in json.loads((root/'research/gutenberg/ideas-source-inspection.json').read_text())}
books=[]
def book(key,title,author,year,grade,genre,start,end,location,description,note,question,topics):
 r=records[key]; corpus=r['selection']; a=corpus.index(start); b=corpus.index(end,a)+len(end); excerpt=corpus[a:b]
 assert r['metadata']['copyright'] is False and r['metadata']['languages']==['en']
 books.append(dict(id=key,title=title,author=author,year=year,minGrade=grade,course='Cultivator',genre=genre,color='sage' if len(books)%2 else 'lilac',motif='type',interests=['People & history'],topics=topics.split('|'),description=description,note=note,excerpt=excerpt,source=f"https://www.gutenberg.org/cache/epub/{r['id']}/pg{r['id']}-images.html",location=location,question=question))
book('udolpho','The Mysteries of Udolpho','Ann Radcliffe','1794',9,'Gothic fiction','On the pleasant banks','delighted to repose.',
 'Volume I, Chapter I; the opening landscape, first four sentences',
 'Emily St. Aubert must interpret threatening places, uncertain reports, and the power of her guardians.',
 'A long, four-volume Gothic novel with bereavement, confinement, coercive marriage, violence, and threats to women. Historical Catholic settings are treated as literary context. The unit spans the whole novel with a flexible extended schedule.',
 'How does the opening move between comfort and menace? Follow the shifts in the observer’s eye and explain how the landscape prepares a reader for uncertainty.',
 'Gothic & suspense|Knowledge & doubt|Power & authority|Secrets & identity|Art & drawing')
book('candide','Candide','Voltaire','1759 · English edition 1918',11,'Satire','Pangloss was professor','Baronesses.',
 'Chapter I; the description of Pangloss, after the editorial introduction',
 'A rapid succession of disasters tests Pangloss’s explanations and Candide’s trust in them.',
 'For older learners: war, sexual violence, enslavement, torture, and religious persecution. Distinguish the narrator’s irony from endorsement. This English edition includes a later introduction, which is not part of Voltaire’s story.',
 'What is the difference between proving that events have causes and proving that this castle is the best? Explain how the narration invites trust, doubt, or both.',
 'Satire & irony|Philosophy & ethics|Knowledge & doubt|Empire & colonialism|Utopias & imagined societies')
book('modest-proposal','A Modest Proposal','Jonathan Swift','1729',11,'Satire','It is a melancholy object','Barbadoes.',
 'Opening paragraph; original historical spelling retained',
 'A composed economic voice makes a grotesque proposal, forcing readers to question how people are valued.',
 'For older learners: an intentionally horrifying proposal involving the killing and eating of children, alongside poverty and colonial/religious prejudice. The speaker’s proposal is satirical, not an endorsed policy; examine the dehumanizing language critically.',
 'Who is allowed to speak in this opening, and who is only described? Explain how the narrator’s language frames poverty before the proposal is revealed.',
 'Satire & irony|Language & persuasion|Empire & colonialism|Social class|Justice & moral choices')
book('erewhon','Erewhon','Samuel Butler','1872 · revised text',10,'Satire','“There is no security”','forbid them further progress?',
 'Chapter XXIII, The Book of the Machines; a quoted argument within the narrator’s account',
 'An unfamiliar society reverses familiar judgments about illness, wrongdoing, education, and machinery.',
 'Includes ableism, eugenic ideas, colonial attitudes, religious satire, and coercive institutions. The machine argument is a fictional embedded text, not scientific evidence. The unit selects named chapters rather than covering the entire novel.',
 'What does the writer infer from the speed of mechanical change? Identify the missing steps between that observation and the proposal to stop progress.',
 'Satire & irony|Technology & humanity|Utopias & imagined societies|Tradition & change|Knowledge & doubt')
book('flatland','Flatland','Edwin A. Abbott','1884',8,'Satire','I call our world Flatland','higher views of things.',
 'Part I, Section 1, Of the Nature of Flatland; opening paragraph',
 'A Square describes a geometric world whose social rules and certainties become open to question.',
 'Includes explicit sexism, class hierarchy, disability prejudice, and state violence. Treat the narrator’s hierarchy as a subject of criticism; geometric categories do not justify human inequality.',
 'What does the narrator assume his readers can understand? Explain how “my country” becoming “my universe” changes the limits of his account.',
 'Satire & irony|Knowledge & doubt|Utopias & imagined societies|Social class|Scientific questions')
book('connecticut-yankee','A Connecticut Yankee in King Arthur’s Court','Mark Twain','1889',9,'Satire','I am an American.','rolling off a log.',
 'A Word of Explanation, The Stranger’s History; before Chapter I',
 'Hank Morgan’s confidence in technology and reform encounters a court that trades in inherited authority.',
 'Contains slavery, executions, mass violence, racial slurs, and religious satire. Hank’s account is not a neutral measure of progress. The final battle complicates the apparent comedy.',
 'How does Hank make practical skill sound like a right to lead? Separate the abilities he describes from the authority he assumes.',
 'Satire & irony|Technology & humanity|Power & authority|Revolution & reform|Unreliable narrators')
book('the-prince','The Prince','Niccolò Machiavelli','1532 · W. K. Marriott translation',10,'Political writing','It may be answered','must be dispensed with.',
 'Chapter XVII, on cruelty, clemency, love, and fear; sentence from the central comparison',
 'Advice about acquiring and maintaining power raises questions about political necessity and moral judgment.',
 'Discusses coercion, deception, conquest, and killing. Read the recommendations as historically situated arguments to examine, not instructions for treating people. The unit selects chapters and distinguishes explanation from endorsement.',
 'What assumptions make fear seem “safer” in this sentence? Explain whose safety is being considered, then identify a question the comparison leaves open.',
 'Power & authority|Philosophy & ethics|Justice & moral choices|Language & persuasion|Public opinion')
book('republic','The Republic','Plato','c. 375 BCE · Benjamin Jowett translation',11,'Philosophy','Listen, then, he said;','But of course you won’t.',
 'Book I; Thrasymachus answers Socrates, in Jowett’s translation',
 'Competing speakers test definitions of justice, education, knowledge, and the good city.',
 'The selected books discuss authoritarian rule, censorship, social hierarchy, and disturbing examples of desire and violence. Speakers’ claims are contested within the dialogue. The unit selects Books I, II, IV, VII, VIII, and IX; it is not a whole-book assignment.',
 'Is Thrasymachus defining justice, describing what rulers call just, or both? Explain what his demand for praise adds to the exchange.',
 'Philosophy & ethics|Justice & moral choices|Knowledge & doubt|Power & authority|Utopias & imagined societies')
book('on-liberty','On Liberty','John Stuart Mill','1859',10,'Philosophy','The subject of this Essay','over the individual.',
 'Chapter I, Introductory; opening sentence of Mill’s essay, after the later introduction',
 'An argument about the boundaries of social power tests the relation between individuality, discussion, and harm.',
 'The essay makes exclusionary claims about children and colonized peoples and uses dated language. Examine those limits alongside its stated principles. Distinguish Mill’s text from the later editorial introduction.',
 'Why does Mill set aside liberty of the will before defining his subject? Explain which kind of power the distinction brings into focus.',
 'Liberty & rights|Philosophy & ethics|Public opinion|Language & persuasion|Self & identity')
book('vindication','A Vindication of the Rights of Woman','Mary Wollstonecraft','1792',10,'Political writing','It is time to effect a revolution','from local manners.',
 'Chapter III; argument for reforming education and conduct',
 'Reason, education, and dependence become grounds for challenging the customs used to restrict women.',
 'Includes historical gender and class assumptions, sexual morality, and theological reasoning. Study religious claims as historical arguments. The unit selects the Introduction and Chapters I–IV, IX, and XII.',
 'What distinction does Wollstonecraft make between “unchangeable morals” and “local manners”? Explain how that distinction supports her proposed reform.',
 'Equality & education|Liberty & rights|Revolution & reform|Tradition & change|Justice & moral choices')
book('common-sense','Common Sense','Thomas Paine','1776',9,'Political writing','Some writers have so confounded','the last a punisher.',
 'Of the Origin and Design of Government in General; opening paragraph',
 'An independence pamphlet challenges inherited rule through contrasts, analogies, and direct appeals.',
 'A partisan historical argument, not neutral reporting. Includes biblical reasoning, anti-monarchical rhetoric, wartime claims, and historical prejudices. The unit distinguishes the main pamphlet from the appended materials.',
 'How does the contrast between society and government prepare Paine’s argument? Identify what his parallel sentences clarify and what they oversimplify.',
 'Revolution & reform|Law & citizenship|Language & persuasion|Liberty & rights|Power & authority')
book('social-contract','The Social Contract','Jean-Jacques Rousseau','1762 · G. D. H. Cole translation',11,'Political writing','Man is born free;','I think I can answer.',
 'The Social Contract, Book I, Chapter I; in The Social Contract & Discourses',
 'A search for legitimate political authority turns on consent, collective judgment, and competing meanings of freedom.',
 'The edition also contains discourses and Cole’s introduction. The unit selects passages from The Social Contract only. Discuss coercion, exclusion, slavery, and the distinction between the general will and any actual group’s wishes critically.',
 'How do Rousseau’s questions distinguish an explanation of domination from a justification of it? Examine the word “legitimate.”',
 'Law & citizenship|Power & authority|Liberty & rights|Philosophy & ethics|Public opinion')
book('leviathan','Leviathan','Thomas Hobbes','1651',11,'Political writing','Hereby it is manifest','All other time is PEACE.',
 'Part I, Chapter XIII; paragraph beginning “Hereby it is manifest”',
 'A theory of insecurity and agreement argues for a common power and raises questions about its limits.',
 'Historical spelling is retained. The text includes war, coercion, and extensive theology; this unit selects political arguments from Parts I and II. Hobbes’s account of human behavior is an argument, not an established universal fact.',
 'Why does Hobbes compare war with weather? Explain how the comparison expands his definition beyond actual fighting, and consider a limit to the analogy.',
 'Power & authority|Law & citizenship|Philosophy & ethics|Justice & moral choices|Liberty & rights')
book('souls-black-folk','The Souls of Black Folk','W. E. B. Du Bois','1903',10,'Essays','It is a peculiar sensation','being torn asunder.',
 'Chapter I, Of Our Spiritual Strivings; the double-consciousness passage',
 'Essays, history, music, and narrative examine Black American life, education, and the color line.',
 'Contains historical racial terminology, racist violence, disenfranchisement, and a child’s death. Contextualize quoted language. Do not ask students to disclose personal experiences of racism; textual analysis is sufficient. The unit selects named chapters.',
 'How do the images of eyes, a measuring tape, and “twoness” develop the idea of double-consciousness? Explain a tension that the passage preserves rather than resolves.',
 'Equality & education|Self & identity|Liberty & rights|History & society|Language & persuasion')
(root/'src/ideas-books.json').write_text(json.dumps(books,ensure_ascii=False,indent=2)+'\n')
# A previously prepared edition gains a satire-focused excerpt without changing its stable book ID.
raw=' '.join((root/'research/gutenberg/829.txt').read_text().split())
a=raw.index('This diversion is only practised');b=raw.index('succeeds in the office.',a)+len('succeeds in the office.')
overrides={'gulliver':dict(genre='Satire',excerpt=raw[a:b],location='Part I, Chapter III; candidates for office perform on a rope',question='What connection does the court make between a rope dance and governing? Explain how the gap between skill and responsibility creates satire.',description='A traveler’s changing scale exposes contests over power, knowledge, and the right to judge other societies.')}
(root/'src/ideas-book-overrides.json').write_text(json.dumps(overrides,ensure_ascii=False,indent=2)+'\n')
(root/'research/gutenberg/ideas-selection-register.json').write_text(json.dumps([dict(id=b['id'],edition=records[b['id']]['id'],source=b['source'],location=b['location'],excerpt=b['excerpt'],sha256=records[b['id']]['sha256'],status='Source passage inspected; original prompt and plan require educator review') for b in books]+[dict(id='gulliver',edition=829,source='https://www.gutenberg.org/ebooks/829',**overrides['gulliver'])],ensure_ascii=False,indent=2)+'\n')
print('Built',len(books),'new selections and a Gulliver revision; no full books copied.')
