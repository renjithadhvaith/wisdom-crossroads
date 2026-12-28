// Bridges of Thought: origins of the major religions, and common questions with references.
// Traditional dates are given as each tradition tells them; scholarly dates as most historians give them today.
// References are to published books, articles, inscriptions and manuscripts that readers can look up.

const ORIGINS = [
  { id: "hindu", name: "Hinduism", trad: "Eternal (sanatana), with no founder. Tradition counts time in vast cosmic cycles (yugas); the current age, the Kali Yuga, is said to have begun in 3102 BCE, a date calculated by the astronomer Aryabhata (499 CE). Some date the Mahabharata war to the same time.",
    sch: "No single starting point. The Indus civilisation flourished c. 2600–1900 BCE; the Rigveda was probably composed c. 1500–1200 BCE; the Upanishads c. 800–300 BCE; the epics and Puranas over the following thousand years. 'Hinduism' is a family of traditions that grew together over 3,500 years.",
    clash: "Tradition measures time in cosmic ages and trusts unbroken oral memory; historians date texts from changes in language, references to datable events and archaeology. Attempts to date the Vedas from astronomy (for example Bal Gangadhar Tilak's The Orion, 1893, which proposed c. 4500 BCE) are not accepted by most scholars because the descriptions can be read in several ways.",
    ev: "A treaty of the Mitanni kingdom in Syria (c. 1380 BCE) swears by Mitra, Varuna, Indra and the Nasatyas, the Vedic gods, the earliest dated evidence of Vedic religion. The Indus script is still undeciphered. Ancient DNA shows people with 'steppe' ancestry entered South Asia c. 2000–1500 BCE, and that a woman from the Indus city of Rakhigarhi had none.",
    unknown: "What the Indus people believed, and how much of later Hinduism (yoga, goddess worship, sacred trees and animals) goes back to them.",
    refs: ["Wendy Doniger, The Hindus: An Alternative History (2009)", "Vasant Shinde et al., 'An Ancient Harappan Genome Lacks Ancestry from Steppe Pastoralists or Iranian Farmers', Cell (2019)", "Vagheesh Narasimhan et al., 'The formation of human populations in South and Central Asia', Science (2019)", "Edwin Bryant, The Quest for the Origins of Vedic Culture (2001)"] },
  { id: "judaism", name: "Judaism", trad: "God's covenant with Abraham (often placed c. 1800 BCE) and the giving of the Torah to Moses at Sinai after the Exodus (1 Kings 6:1 implies c. 1446 BCE). The Hebrew calendar counts from creation, 3761 BCE.",
    sch: "Israel emerges in the hill country of Canaan c. 1200 BCE. Strict belief in one God takes its final shape c. 7th–6th centuries BCE, around King Josiah's reforms and the Babylonian exile, when much of the Hebrew Bible was edited.",
    clash: "Biblical dates come from adding up lifespans and reigns in the text; archaeology finds no trace of a mass Exodus from Egypt or a sudden conquest, and suggests Israel grew out of Canaanite society.",
    ev: "The Merneptah Stele (c. 1208 BCE), an Egyptian victory inscription, is the first mention of 'Israel'. The Tel Dan Stele (9th century BCE) mentions the 'House of David'. Two tiny silver scrolls from Ketef Hinnom in Jerusalem (c. 600 BCE) carry the priestly blessing of Numbers 6, the oldest known biblical text. The Dead Sea Scrolls (c. 250 BCE – 70 CE) are the oldest manuscripts of the Hebrew Bible.",
    unknown: "Whether Abraham and Moses were historical individuals, and exactly when the Torah was written down.",
    refs: ["Israel Finkelstein and Neil Asher Silberman, The Bible Unearthed (2001)", "William Dever, Who Were the Early Israelites and Where Did They Come From? (2003)", "Merneptah Stele, Egyptian Museum, Cairo"] },
  { id: "zoro", name: "Zoroastrianism", trad: "Zoroastrian tradition places Zarathustra '258 years before Alexander', around the 6th century BCE; some Greek writers placed him '6,000 years before Plato'.",
    sch: "Many scholars, following the language of his hymns (the Gathas), which is very close to the Rigveda, place him c. 1500–1000 BCE; others still argue for c. 600 BCE.",
    clash: "The 6th-century date may come from a later attempt to fit Zarathustra into a known chronology; the language points much earlier.",
    ev: "Darius the Great's Behistun inscription (c. 520 BCE) praises Ahuramazda. The Avesta was passed on orally for centuries; the oldest surviving manuscripts are from the 13th century CE.",
    unknown: "Where and exactly when Zarathustra lived.",
    refs: ["Mary Boyce, Zoroastrians: Their Religious Beliefs and Practices (1979)", "Behistun Inscription, Kermanshah, Iran (UNESCO World Heritage)"] },
  { id: "jain", name: "Jainism", trad: "Eternal, taught by 24 Tirthankaras in each cosmic cycle; the first, Rishabhanatha, lived countless ages ago. The 23rd, Parshvanatha, c. 877–777 BCE; the 24th, Mahavira, 599–527 BCE.",
    sch: "Parshva may well be historical (perhaps 8th–7th century BCE). Most historians place Mahavira in the 5th century BCE, as an elder contemporary of the Buddha.",
    clash: "Traditional dates were counted backwards from the start of later eras; historians date Mahavira by his links with the Buddha and the kings of Magadha.",
    ev: "Early Buddhist texts describe 'Nigantha Nataputta' (Mahavira) and his followers. King Kharavela's Hathigumpha inscription in Odisha (c. 1st century BCE) begins with a Jain salutation. Jain stupas and images at Mathura date from around the 1st century CE. The Shvetambara canon was written down at the Council of Valabhi (5th century CE).",
    unknown: "How far back the line of Tirthankaras before Parshva reflects real teachers.",
    refs: ["Paul Dundas, The Jains (2nd ed., 2002)", "Padmanabh Jaini, The Jaina Path of Purification (1979)"] },
  { id: "buddhism", name: "Buddhism", trad: "Theravada tradition dates the Buddha 624–544 BCE; the Buddhist Era used in Sri Lanka, Thailand and Myanmar counts from his death. Other Asian traditions gave earlier dates.",
    sch: "Most historians now favour c. 480–400 BCE (the 'short chronology'); an older view gave c. 563–483 BCE.",
    clash: "Different Buddhist chronicles count different numbers of years between the Buddha's death and Emperor Ashoka, whose dates are known from Greek kings named in his edicts.",
    ev: "Ashoka's edicts (c. 260 BCE) speak of the Buddha's teaching. His pillar at Lumbini (c. 249 BCE) states that 'here the Buddha was born'. Birch-bark scrolls from Gandhara (1st century BCE – 1st century CE) are the oldest Buddhist manuscripts, and among the oldest manuscripts from South Asia. Excavations at Lumbini found a shrine possibly as old as the 6th century BCE.",
    unknown: "His exact dates, and which teachings go back to him personally.",
    refs: ["Richard Gombrich, Theravada Buddhism (2006)", "Heinz Bechert (ed.), The Dating of the Historical Buddha (1991–97)", "Robin Coningham et al., 'The earliest Buddhist shrine', Antiquity (2013)"] },
  { id: "christianity", name: "Christianity", trad: "Jesus born in the year 1 CE (the AD system), crucified and risen in Jerusalem around 33 CE. Indian Christian tradition says the apostle Thomas arrived in Kerala in 52 CE.",
    sch: "Jesus was probably born c. 6–4 BCE and crucified c. 30–33 CE.",
    clash: "The AD count was worked out by the monk Dionysius Exiguus in 525 CE, who placed Jesus' birth a few years too late: the Gospels say he was born under King Herod, who died c. 4 BCE.",
    ev: "Paul's letters (c. 50–60 CE) are the earliest Christian writings. The Roman historian Tacitus (Annals 15.44, c. 116 CE) mentions Christ's execution under Pontius Pilate, and the Jewish historian Josephus mentions Jesus (Antiquities 18 and 20, c. 93 CE; one passage was later added to). A stone from Caesarea names Pilate. The papyrus fragment P52 of John's Gospel is among the oldest New Testament manuscripts (2nd century). Christians in India are recorded by the 6th-century traveller Cosmas Indicopleustes.",
    unknown: "The resurrection is a matter of faith, beyond what history can test. Whether Thomas himself reached India can't be proved or disproved.",
    refs: ["E. P. Sanders, The Historical Figure of Jesus (1993)", "Bart Ehrman, Did Jesus Exist? (2012)", "Tacitus, Annals 15.44", "Pilate Stone, Israel Museum, Jerusalem"] },
  { id: "islam", name: "Islam", trad: "The first revelation to Muhammad in 610 CE; the migration (Hijra) to Medina in 622 begins the Islamic calendar; Muhammad c. 570–632. Muslims believe Islam is the original faith of Adam and Abraham, restored.",
    sch: "Most historians accept these basic dates. A minority of 'revisionist' scholars in the 1970s questioned how much the later Muslim biographies can be trusted, but early manuscripts and inscriptions have strengthened the traditional outline.",
    clash: "The main biographies (Ibn Ishaq, d. 767) were written over a century later, which is why some scholars doubted the details.",
    ev: "Leaves of the Birmingham Qur'an manuscript were radiocarbon dated to 568–645 CE (2015). The Sana'a palimpsest preserves a very early Qur'an. A Greek Christian text, the Doctrina Jacobi (c. 634), mentions a prophet among the Arabs. Coins from the 680s and the Dome of the Rock inscriptions (691–92) name Muhammad.",
    unknown: "Details of Muhammad's early life and the precise process by which the Qur'an was collected.",
    refs: ["Fred Donner, Muhammad and the Believers (2010)", "University of Birmingham, Cadbury Research Library, Mingana 1572a (2015 radiocarbon dating)", "Behnam Sadeghi and Mohsen Goudarzi, 'Ṣan'ā' 1 and the Origins of the Qur'ān', Der Islam (2012)"] },
  { id: "sikhism", name: "Sikhism", trad: "Founded by Guru Nanak, born in 1469, whose birth is celebrated on the full moon of Kartik (October–November).",
    sch: "The same dates. The clash is small but interesting: the oldest life stories (the Puratan janamsakhi) give his birth in Vaisakh (April) 1469, and many historians accept April.",
    clash: "The autumn date became customary later; some Sikh organisations have debated moving the celebration.",
    ev: "The Goindval pothis (1570s), early manuscript collections of hymns, and the Kartarpur Bir (1604), the original Adi Granth, survive. Mughal records mention the Gurus.",
    unknown: "Many details of Guru Nanak's travels, known from janamsakhis written decades later.",
    refs: ["W. H. McLeod, Guru Nanak and the Sikh Religion (1968)", "Pashaura Singh and Louis Fenech (eds.), The Oxford Handbook of Sikh Studies (2014)"] },
  { id: "dao", name: "Daoism and Confucianism", trad: "Confucius 551–479 BCE; Laozi, author of the Daodejing, an older contemporary whom Confucius is said to have met.",
    sch: "Confucius is historical, though the Analects were compiled by his students over generations. Laozi may be legendary; the Daodejing was probably put together in the 4th–3rd centuries BCE.",
    clash: "The story of Laozi meeting Confucius comes from the historian Sima Qian (c. 100 BCE), writing centuries later and unsure himself.",
    ev: "Bamboo slips from a tomb at Guodian (c. 300 BCE) contain the earliest known Daodejing passages; silk manuscripts from Mawangdui (168 BCE) contain the whole text.",
    unknown: "Whether Laozi was one person.",
    refs: ["Burton Watson (tr.), Records of the Grand Historian (Sima Qian)", "Robert Henricks, Lao Tzu's Tao Te Ching: A Translation of the Startling New Documents Found at Guodian (2000)"] }
];

const FAQS = [
  { id: "shiva", q: "Was Shiva there from Vedic times?",
    a: "Partly. The Rigveda has Rudra, a fierce storm god and healer, with a few hymns of his own (for example 1.114, 2.33 and 7.46). There, 'shiva' is mainly an adjective meaning 'kind' or 'auspicious'. In the Yajurveda's hymn to Rudra (the Shatarudriya or Shri Rudram), Rudra is praised with the words 'namah shivaya', 'salutations to the auspicious one'. The Shvetashvatara Upanishad (perhaps 4th–2nd century BCE) is a key step: it calls Rudra-Shiva the one supreme God. The great Shiva of the epics and Puranas, with Parvati, Ganesha, the linga and Mount Kailash, takes full shape over the following centuries. The earliest surviving linga sculpture, at Gudimallam in Andhra Pradesh, is from about the 2nd–1st century BCE.",
    debate: "A seal from Mohenjo-daro showing a horned, seated figure among animals was called 'proto-Shiva' or Pashupati ('lord of animals') by the archaeologist John Marshall in 1931. Many scholars now doubt this: the figure may not be in a yoga posture, and the Indus script can't be read. It remains possible, not proven.",
    refs: ["Rigveda 1.114, 2.33, 7.46 (tr. Stephanie Jamison and Joel Brereton, 2014)", "Taittiriya Samhita 4.5 (Shatarudriya)", "Shvetashvatara Upanishad 3 (tr. Patrick Olivelle, 1996)", "Doris Meth Srinivasan, 'Unhinging Shiva from the Indus Civilization', Journal of the Royal Asiatic Society (1984)", "Gavin Flood, An Introduction to Hinduism (1996)"] },
  { id: "krishna", q: "Was Krishna a historical person?",
    a: "No one can say for sure. The Chandogya Upanishad (3.17.6) mentions a 'Krishna, son of Devaki' who learned from the sage Ghora Angirasa. The Greek ambassador Megasthenes (c. 300 BCE) wrote that people around Mathura worshipped a hero he called 'Herakles', often identified with Krishna. The Heliodorus pillar at Vidisha (c. 113 BCE), set up by a Greek ambassador who calls himself a devotee (bhagavata) of Vasudeva, is the earliest inscription to Krishna-Vasudeva.",
    debate: "Some believe a real Yadava chief lies behind the stories; others see Krishna as several figures, the hero, the cowherd god and the teacher of the Gita, merged over time. Claims of an exact birth date from astronomy are not accepted by historians.",
    refs: ["Chandogya Upanishad 3.17.6", "Heliodorus pillar inscription, Vidisha (Archaeological Survey of India)", "Edwin Bryant (ed.), Krishna: A Sourcebook (2007)"] },
  { id: "rama", q: "Was Rama historical? Is Ram Setu man-made?",
    a: "There is no inscription or archaeology from Rama's own time, and Valmiki's Ramayana was composed many centuries after the events it describes. For millions he is God, and that is a matter of faith rather than history. Ram Setu (Adam's Bridge), the chain of shoals between India and Sri Lanka, is considered by geologists to be a natural formation of sand and coral.",
    debate: "Excavations at Ayodhya found settlement going back at least to the first millennium BCE, but nothing that can identify Rama. India's Supreme Court decided the Ayodhya land case in 2019 on legal grounds, not as a ruling on history.",
    refs: ["Robert Goldman (tr.), The Valmiki Ramayana, introduction (Princeton, 1984–2017)", "Supreme Court of India, M. Siddiq v. Mahant Suresh Das (2019)"] },
  { id: "aryan", q: "Did the 'Aryans' invade India?",
    a: "The old theory of a violent 'Aryan invasion' that destroyed the Indus cities is no longer held: the cities declined from climate change and shifting rivers. But most linguists and geneticists support a gradual migration of Indo-European-speaking groups from Central Asia c. 2000–1500 BCE, who mixed with people already living in India. Their language became Vedic Sanskrit.",
    debate: "The 'Out of India' view argues Indo-European languages spread from India outward; it has a minority of supporters, mostly in India. The 2019 genetic studies found steppe ancestry arriving in that period, which supports migration, though genes do not tell us which language people spoke.",
    refs: ["Vagheesh Narasimhan et al., Science (2019)", "Vasant Shinde et al., Cell (2019)", "Tony Joseph, Early Indians (2018)", "Edwin Bryant and Laurie Patton (eds.), The Indo-Aryan Controversy (2005)"] },
  { id: "vedasage", q: "How old are the Vedas?",
    a: "Most scholars date the Rigveda's composition to c. 1500–1200 BCE and the other Vedas a little later, but they were passed on orally, word for word, for well over two thousand years before most surviving manuscripts were written. Thirty Rigveda manuscripts at the Bhandarkar Oriental Research Institute in Pune are on UNESCO's Memory of the World Register (2007).",
    debate: "Some Indian scholars argue for much earlier dates (5000 BCE or more) from astronomy or the Sarasvati river, which dried up around 1900 BCE. Most historians find the linguistic evidence, especially the Rigveda's closeness to the Avesta and to the Mitanni treaty of c. 1380 BCE, points to the later date.",
    refs: ["Michael Witzel, 'The Development of the Vedic Canon and its Schools' (1997)", "UNESCO Memory of the World: Rigveda manuscripts (2007)"] },
  { id: "caste", q: "Is the caste system in the Vedas?",
    a: "The four varnas appear in one late hymn of the Rigveda, the Purusha Sukta (10.90), where they come from the mouth, arms, thighs and feet of a cosmic being. The thousands of birth-based jatis, and untouchability, developed later and are laid down in law books such as the Manusmriti (c. 200 BCE–200 CE), not in the Vedic hymns.",
    debate: "Many scholars think the Purusha Sukta was added late to the Rigveda. Some argue varna was once flexible and based on character; the law books show it as hereditary.",
    refs: ["Rigveda 10.90", "Patrick Olivelle (tr.), Manu's Code of Law (2005)", "Susan Bayly, Caste, Society and Politics in India (1999)"] },
  { id: "ganesha", q: "Is Ganesha in the Vedas?",
    a: "Not as the elephant-headed god. A Rigveda hymn (2.23.1) addresses 'Ganapati', 'lord of the hosts', but it means the god Brihaspati; the verse is still chanted to Ganesha today. The elephant-headed Ganesha appears in art and texts around the 4th–5th centuries CE.",
    debate: "Some see earlier roots in folk spirits (vinayakas) who caused obstacles and had to be appeased.",
    refs: ["Rigveda 2.23.1", "Paul Courtright, Ganesa: Lord of Obstacles, Lord of Beginnings (1985)"] },
  { id: "hinduword", q: "Is 'Hindu' an ancient word?",
    a: "It comes from 'Sindhu', the Indus river, pronounced 'Hindu' in Old Persian. Darius the Great's inscriptions (c. 518 BCE) name the province of 'Hindush'. For centuries it meant the people of India; as the name of a religion it came into use in the medieval period, and the word 'Hinduism' became common in English in the early 19th century.",
    debate: "Many Hindus prefer 'Sanatana Dharma', the 'eternal way'.",
    refs: ["Darius I, Naqsh-e Rustam and Persepolis inscriptions", "Brian Pennington, Was Hinduism Invented? (2005)"] },
  { id: "puranas", q: "Are the Puranas history?",
    a: "They are a mix of myth, cosmology, devotion and genealogy, composed roughly 300–1500 CE. Some of their king lists, such as those of the Mauryas and Guptas, match history; the earlier lists can't be checked.",
    debate: "Traditionally they are 'itihasa-purana', ancient lore; historians read them as valuable sources for the time they were written.",
    refs: ["Ludo Rocher, The Puranas (1986)"] },
  { id: "buddhahindu", q: "Was the Buddha a Hindu? Is he an avatar of Vishnu?",
    a: "He grew up in a world of Vedic and shramana ideas but rejected the Vedas' authority, sacrifice and birth-based caste, so Buddhists see Buddhism as a separate path. Some Puranas (for example Bhagavata Purana 1.3.24) later counted the Buddha as an avatar of Vishnu.",
    debate: "Buddhists don't accept the avatar idea; some Hindus see it as a gesture of inclusion, others as absorbing a rival.",
    refs: ["Bhagavata Purana 1.3.24", "Richard Gombrich, What the Buddha Thought (2009)"] },
  { id: "yoga", q: "Is yoga Hindu?",
    a: "Yoga grew up in Indian traditions: Hindu (Patanjali, the Gita), Buddhist and Jain. Much of today's posture-based yoga was shaped in the 20th century, blending hatha yoga with gymnastics.",
    debate: "Some argue yoga is inseparable from Hindu spirituality; others see it as a shared Indian heritage that can be practised by anyone.",
    refs: ["Mark Singleton, Yoga Body: The Origins of Modern Posture Practice (2010)", "David Gordon White, The Yoga Sutra of Patanjali: A Biography (2014)"] },
  { id: "jesusreal", q: "Was Jesus a real person? Did he go to India?",
    a: "Almost all historians, religious or not, agree Jesus of Nazareth existed and was crucified under Pontius Pilate. The claim that he spent his 'lost years' in India or Tibet comes from Nicolas Notovitch's book The Unknown Life of Jesus Christ (1894). The monastery he named, Hemis in Ladakh, was visited in 1895 and its head lama denied the story; scholars regard it as a fabrication.",
    debate: "A few writers still argue for 'Christ myth' theories or for Jesus in India (for example the Roza Bal shrine in Srinagar); there's no reliable evidence for either.",
    refs: ["Bart Ehrman, Did Jesus Exist? (2012)", "J. Archibald Douglas, 'The Chief Lama of Himis on the Alleged Unknown Life of Christ', The Nineteenth Century (1896)"] },
  { id: "quran", q: "Has the Qur'an changed since Muhammad?",
    a: "Muslim tradition says the Qur'an was collected under Abu Bakr and standardised under the third caliph, Uthman (c. 650). Early manuscripts, such as the Birmingham leaves (carbon dated 568–645), match today's text closely.",
    debate: "The Sana'a palimpsest's erased lower text shows small differences in wording and order, which scholars see as evidence of variant readings before Uthman's standard copy.",
    refs: ["Sadeghi and Goudarzi, Der Islam (2012)", "François Déroche, Qur'ans of the Umayyads (2014)"] },
  { id: "samegod", q: "Do Jews, Christians and Muslims worship the same God?",
    a: "All three trace their faith to the God of Abraham. Arabic-speaking Jews and Christians also call God 'Allah', and the Qur'an (29:46) tells Muslims to say to Jews and Christians: 'our God and your God is one'.",
    debate: "Theologians disagree: Christians believe in the Trinity, which Jews and Muslims reject; some say this makes it a different understanding of the same God, others a different God.",
    refs: ["Qur'an 29:46", "Miroslav Volf, Allah: A Christian Response (2011)"] },
  { id: "abraham", q: "Why do three religions claim Abraham?",
    a: "Genesis presents Abraham as the first to follow the one God. Jews trace their descent through Isaac and Jacob; Christians see him as the father of all who have faith (Romans 4); Muslims through Ishmael, and see him as a hanif, a pure monotheist, who built the Kaaba with Ishmael (Qur'an 2:127).",
    debate: "Historians cannot confirm that Abraham lived; for believers he is the shared ancestor of faith.",
    refs: ["Genesis 12–25", "Romans 4", "Qur'an 2:124–135", "Bruce Feiler, Abraham (2002)"] }
];

EXTRA.origin = { prefix: "o-", label: "Origin of a religion", items: ORIGINS, title: x => "Origins of " + x.name };
EXTRA.faq = { prefix: "q-", label: "Common question", items: FAQS, title: x => x.q };
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const refs = r => `<details class="sec" open><summary>References</summary><ul class="refs">${r.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
  EXTRA.origin.render = x => `
    <div class="kind">Origins</div><h2 id="mTitle">${esc(x.name)}</h2>
    <div class="two"><div class="alike"><b>What the tradition says:</b> ${esc(x.trad)}</div><div class="differ"><b>What most historians say:</b> ${esc(x.sch)}</div></div>
    <h3>Why the dates clash</h3><p>${esc(x.clash)}</p>
    <h3>The physical evidence</h3><p>${esc(x.ev)}</p>
    <div class="analogy"><b>Still unknown:</b> ${esc(x.unknown)}</div>${refs(x.refs)}`;
  EXTRA.origin.plain = x => [x.name, "Tradition: " + x.trad, "Historians: " + x.sch, "Why the dates clash: " + x.clash, "Evidence: " + x.ev, "Still unknown: " + x.unknown, "References: " + x.refs.join("; "), ""].join("\n");
  EXTRA.faq.render = x => `
    <div class="kind">Common question</div><h2 id="mTitle">${esc(x.q)}</h2>
    <p class="big">${esc(x.a)}</p>
    <div class="differ"><b>Where people disagree:</b> ${esc(x.debate)}</div>${refs(x.refs)}`;
  EXTRA.faq.plain = x => [x.q, "", x.a, "", "Where people disagree: " + x.debate, "References: " + x.refs.join("; "), ""].join("\n");
  const prev = window.EXPLORE_INIT;
  window.EXPLORE_INIT = function (api) {
    if (prev) prev(api);
    const o = document.getElementById("originCards"), f = document.getElementById("faqList"); if (!o) return;
    o.innerHTML = ORIGINS.map(x => `<button class="card qcard" data-open="o-${x.id}"><b>${esc(x.name)}</b><small>${esc(x.sch.split(". ")[0])}.</small><span class="more">Tradition, evidence and why dates clash →</span></button>`).join("");
    f.innerHTML = FAQS.map(x => `<button class="faq" data-open="q-${x.id}">${esc(x.q)}<span>›</span></button>`).join("");
  };
})();
