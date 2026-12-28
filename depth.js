// Bridges of Thought: deeper layer for every tradition on the timeline.
// DEPTH[id].kinds: the main texts, branches or sub-schools, what each one is, and how they are alike and differ.
// DEPTH[id].world: echoes around the world, as [name, place and time, how they're alike, where they differ].
// Loaded after timeline.js, before app.js.

// ---- The Ramayana gets its own row on the timeline ----
TIMELINE.push({
  id: "ramayana", name: "Ramayana & its retellings", color: "#b0413e", from: -500, to: 2026, ongoing: true,
  simple: "The Ramayana tells of Prince Rama, who is sent into exile for 14 years on the very day he should be crowned, so that his father can keep a promise. His wife Sita and brother Lakshmana go with him. In the forest the demon king Ravana kidnaps Sita, and Rama, helped by the monkey hero Hanuman and an army of forest peoples, builds a bridge to Lanka, defeats Ravana and brings her home. It is less a philosophy book than a picture of dharma lived out: the ideal son, brother, friend, ruler and devotee, along with the painful questions those ideals raise.",
  rise: "The Mahabharata shows a world where everyone's dharma is tangled and even good people do wrong. The Ramayana offers the opposite: a clear model of how to live, centred on keeping your word. Over the centuries poets in almost every Indian language retold it in their own way, often adding devotion (bhakti) and philosophy, so it became one of the main ways ordinary people learned their values.",
  story: "Valmiki, the first poet, was walking by a river when he saw a hunter shoot one of a pair of mating krauncha birds. The other bird cried out over its dead mate. Valmiki's grief (shoka) came out of him as a curse on the hunter, and he realised it had come out as a perfect verse (shloka). Inspired, the creator Brahma asked him to use that new metre to tell the story of Rama. So, the tradition says, Indian poetry was born from compassion for a bird.",
  everyday: "Keep your word even when it costs you, stand by family and friends, and remember that a small helper (like the squirrel at the bridge) matters too. Equally, the story invites hard questions, such as how Sita was treated, which families still debate today.",
  today: "Recited, sung and acted across India and in Nepal, Sri Lanka, Thailand, Cambodia, Laos, Indonesia and Malaysia, and among the Indian diaspora in the Caribbean, Guyana, Suriname, Fiji and Mauritius. The Ramlila plays of North India are on UNESCO's list of humanity's living heritage, and Diwali celebrates Rama's return home.",
  people: [
    { n: "Valmiki's Ramayana", y: -300, t: "The first, Sanskrit telling: about 24,000 verses in seven books.", m: "Scholars date its core to around the 5th to 1st centuries BCE, with the first and last books added later. Valmiki is called the 'adi kavi', the first poet." },
    { n: "Jain Paumachariya", y: 300, t: "Vimalasuri's Jain retelling in Prakrit, where Rama is a non-violent Jain hero.", m: "In Jain versions Rama does not kill Ravana; Lakshmana does, and Rama ends as a liberated monk. It shows how one story served different philosophies." },
    { n: "Kakawin Ramayana (Java)", y: 870, t: "An Old Javanese poem; Rama's story carved on the temples of Prambanan.", m: "From Indonesia to Cambodia, the Ramayana became part of local culture, often in Buddhist or Muslim societies." },
    { n: "Kamban's Ramavataram", y: 1180, t: "The great Tamil Ramayana, rich in devotion and poetry.", m: "Kamban portrays Ravana with grandeur and tragedy, making him a hero undone by one desire." },
    { n: "Adhyatma Ramayana", y: 1450, t: "'The spiritual Ramayana': Rama as the one Self of Advaita, Sita as his power.", m: "It recasts the epic as Vedanta philosophy and strongly influenced later tellings." },
    { n: "Tulsidas's Ramcharitmanas", y: 1575, t: "The Awadhi 'Lake of Rama's deeds', the best-loved Ramayana of North India.", m: "Written in the people's language, not Sanskrit, it made Rama-bhakti part of daily life. Its verses are still recited in homes across India and in Guyana, Suriname and Trinidad." },
    { n: "Ramakien (Thailand)", y: 1797, t: "King Rama I's Thai version, painted on the walls of Bangkok's royal temple.", m: "Thai kings are still styled 'Rama', a sign of how deep the story runs." }
  ]
});

TALES.ramayana = [
  { h: "Born from a bird's cry", p: "Valmiki saw a hunter kill one of a pair of krauncha birds. Its mate's cry broke his heart, and his grief burst out of him as words in a new, perfect rhythm. The creator Brahma appeared and told him to use it to tell the story of Rama.", lesson: "Tradition says poetry itself began with compassion. Art that lasts often starts from feeling someone else's pain.", src: "Valmiki Ramayana, Bala Kanda 1–2" },
  { h: "The squirrel at the bridge", p: "As the monkey army hurled boulders into the sea to build a bridge to Lanka, a little squirrel rolled in the sand, ran to the bridge and shook the sand off between the stones, again and again. The monkeys laughed. Rama picked it up and stroked its back, and the three stripes of his fingers, the story says, are still on every Indian palm squirrel.", lesson: "No contribution is too small. A popular folk story, not in Valmiki's text, but loved all over India.", src: "Folk tradition (South Indian and other retellings)" },
  { h: "Shabari's berries", p: "Shabari, an old forest woman from a tribal community, waited her whole life for Rama to visit. When he came, she offered him wild berries she had gathered, and, in the popular telling, tasted each one first so he'd get only the sweet ones. Lakshmana was shocked. Rama ate them with joy.", lesson: "Love counts more than rules of purity or caste. Valmiki has Rama honour Shabari; the tasting detail comes from later devotional retellings.", src: "Valmiki Ramayana, Aranya Kanda 74; later bhakti tellings" },
  { h: "Many Ramayanas", p: "In some tellings Sita is Ravana's daughter; in the Jain version Lakshmana, not Rama, kills Ravana; in the Thai Ramakien, Hanuman has romances of his own; in some folk songs Sita tells the story herself. The scholar A. K. Ramanujan wrote a famous essay called 'Three Hundred Ramayanas'.", lesson: "A living story belongs to everyone who retells it, and each telling shows what that community values.", src: "A. K. Ramanujan, 'Three Hundred Ramayanas' (1987)" }
];

// ---- More of the Mahabharata's great teachings on the epic's own row ----
(function () {
  const g = TIMELINE.find(l => l.id === "gita");
  g.name = "Mahabharata & the Bhagavad Gita";
  g.people.splice(2, 0,
    { n: "Vidura Niti", y: -100, t: "The wise minister Vidura's night-long advice to a sleepless king.", m: "In the Udyoga Parva, the blind king Dhritarashtra can't sleep for worry about the coming war. His half-brother Vidura gives him plain, practical wisdom on good conduct, friendship, greed and leadership. It's still quoted in India like a book of proverbs." },
    { n: "Bhishma's teachings", y: 0, t: "Lying on a bed of arrows, the old warrior teaches on kingship, crisis and freedom.", m: "The Shanti and Anushasana Parvas, the epic's longest books, are Bhishma's dying lessons to Yudhishthira: how to rule (rajadharma), what to do when normal rules fail (apaddharma), and the path to liberation (mokshadharma). They include the Vishnu Sahasranama, the 'thousand names of Vishnu', still chanted daily by millions." }
  );
})();

const DEPTH = {
  vedic: {
    kinds: {
      title: "The four Vedas",
      intro: "Hindus count four Vedas. Each has four layers, added over centuries: Samhitas (the hymns or formulas), Brahmanas (explanations of the rituals), Aranyakas ('forest books' on the inner meaning) and Upanishads (philosophy).",
      items: [
        ["Rigveda", "The oldest: about 1,028 hymns in ten books, praising powers such as Agni (fire), Indra (storm), Ushas (dawn), Varuna and Soma. It holds the great question hymns too, such as the hymn of creation. Recited by the hotr priest."],
        ["Samaveda", "The Veda of song. Most of its roughly 1,875 verses are taken from the Rigveda, but set to melodies (samans) for the udgatr priest to chant. It's seen as the root of Indian classical music; in the Gita Krishna says, 'Among the Vedas, I am the Samaveda.'"],
        ["Yajurveda", "The Veda of ritual action: prose formulas (yajus) the adhvaryu priest speaks while actually performing the sacrifice. It has two branches, the 'Black' (Krishna) Yajurveda, which mixes formulas with explanation, and the 'White' (Shukla), which keeps them separate."],
        ["Atharvaveda", "The Veda of everyday life: about 730 hymns for healing, protection, long life, marriage, farming and kingship, plus charms. It also contains the beautiful Hymn to the Earth (12.1): 'Earth is my mother, I am her child.' It was accepted as the fourth Veda later than the other three."]
      ],
      alike: "All four are 'shruti' ('what was heard'): believed to be revealed to seers (rishis), not composed by any person. All are in Vedic Sanskrit, were memorised and passed on orally with astonishing accuracy, and served the fire ritual (yajna) and the cosmic order (rta).",
      differ: "They do different jobs. The Rigveda praises, the Samaveda sings, the Yajurveda performs and the Atharvaveda protects daily life. Each belonged to a different kind of priest, and the Atharvaveda is the most down-to-earth and was accepted last."
    },
    world: [
      ["The Avesta and Gathas", "Iran, c. 1500–1000 BCE", "A sister tradition: the Gathas of Zarathustra are in a language very close to Vedic Sanskrit, share gods like Mithra (Vedic Mitra) and put asha, 'truth-order', at the centre, much like rta.", "Zarathustra made it a struggle between good and evil, choosing one God of wisdom (Ahura Mazda); in India the 'devas' are gods, while in Iran 'daevas' became demons."],
      ["Ifa verses of the Yoruba", "West Africa (Nigeria, Benin), ancient to today", "A huge sacred body of verses (256 'odu') memorised word for word by trained priests (babalawos), like Vedic reciters. UNESCO lists both Ifa and Vedic chanting as living heritage.", "Ifa is used for divination and guidance for a person's life, while Vedic hymns mainly accompanied public rituals."],
      ["Ayni and offerings to Pachamama", "The Andes (Peru, Bolivia), ancient to today", "Andean peoples make 'despacho' offerings to Mother Earth and the mountains, and live by ayni, reciprocity: you give back to what feeds you. That's close to the Vedic idea that yajna keeps the cycle of nature and people turning.", "Andean offerings are made to the land and mountain spirits directly; Vedic offerings go into fire to gods of sky, storm and dawn."],
      ["Homeric Hymns and Hesiod", "Greece, c. 700 BCE", "Hymns to sky and nature gods, and a story of how the world came from Chaos, from the same Indo-European family as the Vedas (Greek Zeus is a cousin of Vedic Dyaus).", "Hesiod tells a confident story of the gods' origins; the Rigveda's creation hymn ends by admitting no one may know."],
      ["The Egyptian Pyramid Texts and Maat", "Egypt, c. 2400 BCE", "Spells and hymns for keeping cosmic order (Maat), which pharaohs upheld through offerings, as Vedic priests upheld rta.", "Written on tomb walls, mainly for the king's afterlife; the Vedas were spoken and memorised, mainly for life in this world."]
    ]
  },
  upanishad: {
    kinds: {
      title: "The main Upanishads",
      intro: "Tradition counts 108 Upanishads, but about a dozen 'principal' ones are the oldest and most important; Shankara wrote commentaries on most of them. Each belongs to one of the four Vedas.",
      items: [
        ["Brihadaranyaka", "The longest and among the oldest (White Yajurveda). Yajnavalkya debates at King Janaka's court, Gargi questions him, Maitreyi asks about immortality, and the Self is described as 'neti, neti': not this, not that."],
        ["Chandogya", "Samaveda. Uddalaka teaches his son with salt and seeds: 'You are That' (tat tvam asi). Also Satyakama's honesty and the story of Indra and Virochana."],
        ["Katha", "Black Yajurveda. The boy Nachiketa questions Death himself about what happens after we die. It gives the image of the self as a rider in a chariot: the body is the chariot, the intellect the driver, the mind the reins, the senses the horses."],
        ["Isha", "Only 18 verses, from the White Yajurveda: 'All this is pervaded by the Lord. Enjoy by letting go; do not covet anyone's wealth.' Gandhi said that if all scripture were lost but this verse, Hinduism would survive."],
        ["Mundaka", "Atharvaveda. Distinguishes 'lower' knowledge (all the sciences, even the Vedas) from 'higher' knowledge of the imperishable. India's national motto, 'Truth alone triumphs' (satyameva jayate), comes from it, as do the two birds."],
        ["Mandukya", "Atharvaveda. Just 12 verses on the syllable Om and four states of awareness: waking, dreaming, deep sleep and the fourth (turiya), pure awareness itself."],
        ["Taittiriya", "Black Yajurveda. The five 'sheaths' (koshas) of a person, from the food-body to bliss, and the famous advice to students: 'Treat your mother, father, teacher and guest as gods.'"],
        ["Kena, Prashna, Aitareya, Shvetashvatara", "Kena asks 'by whom' the mind thinks; Prashna has six students ask six questions; Aitareya says 'consciousness is Brahman'; Shvetashvatara speaks of a personal God, Rudra-Shiva, opening the way to devotion."]
      ],
      alike: "All ask the same big questions: what is the ultimate reality (Brahman), what is my true self (atman), and how are they related? All prize direct knowledge over ritual, and most teach through dialogues between a teacher and a seeker.",
      differ: "The oldest are long prose conversations (Brihadaranyaka, Chandogya); later ones are short poems (Isha, Katha). Most describe an impersonal Brahman, but the Shvetashvatara points to a personal God. Later schools read them differently: as oneness (Advaita), as God with the world as his body (Vishishtadvaita), or as God and souls forever distinct (Dvaita)."
    },
    world: [
      ["Plato and the Socratic dialogue", "Greece, c. 400 BCE", "A teacher questions a student until they see past appearances to an unchanging reality. Plato's cave is a cousin of Uddalaka's lessons.", "Plato's highest reality is the Form of the Good, known by reason; the Upanishads say the highest reality is your own awareness, found by turning inward."],
      ["Plotinus and 'the One'", "Born in Egypt, taught in Rome, 3rd century CE", "Everything flows from a single source, the One, and the soul can return to it by turning within: very close to Brahman and atman.", "For Plotinus the soul ascends towards the One; in Advaita's reading of the Upanishads, you discover you always were it."],
      ["Dara Shikoh and the 'Great Secret'", "Mughal India and Persia, 1657", "The Mughal prince translated 50 Upanishads into Persian as 'Sirr-i-Akbar', convinced they were the 'hidden book' the Qur'an mentions. A Latin translation of it reached Europe and moved Schopenhauer to call the Upanishads 'the consolation of my life'.", "Dara read them through Sufi eyes, as a meeting of 'two oceans'; most Hindu teachers read them on their own terms."],
      ["The Akan idea of okra", "Ghana, traditional", "The Akan people say every person carries an okra, a soul that is a spark of the supreme God, Onyame, which returns to God at death. Like atman, the deepest self is divine.", "The okra also carries a personal destiny given by God and sits alongside other parts of the person; atman in the Upanishads is beyond all destiny and individuality."],
      ["The Guarani 'word-soul'", "Paraguay and Brazil, traditional", "Guarani sacred songs say each person's soul is a 'word' (ñe'e) sent by the creator, and life is about letting that sacred word stand upright in you, much like discovering atman as your divine core.", "The Guarani path is lived through community song, dance and prayer; the Upanishads stress quiet inquiry and meditation."]
    ]
  },
  jain: {
    kinds: {
      title: "The two great Jain traditions and their branches",
      intro: "Jainism split into two main communities, probably around the 1st century CE, after a famine scattered the monks. Both keep the same core teaching.",
      items: [
        ["Digambara ('sky-clad')", "Monks own nothing, not even clothes, as the ultimate non-possession. They hold that the original scriptures were lost, and traditionally that a woman must be reborn as a man to reach liberation. Strong in Karnataka and Maharashtra; their great pilgrimage is to the giant Bahubali statue at Shravanabelagola."],
        ["Shvetambara ('white-clad')", "Monks and nuns wear white robes. They keep a canon of 45 or so Agama texts, and hold that women can reach liberation; they even say the 19th Tirthankara, Mallinatha, was a woman. Strong in Gujarat and Rajasthan."],
        ["Sthanakvasi and Terapanthi", "Reform branches of the Shvetambaras that reject temple images and worship, focusing on inner discipline. Monks often wear a mouth-cloth (muhpatti) to avoid harming tiny creatures in the air."],
        ["Shared text: the Tattvartha Sutra", "Umasvati's summary of Jain philosophy, around the 2nd to 5th century, accepted by both sides. Its line 'Souls render service to one another' (parasparopagraho jivanam) is the Jain emblem's motto."]
      ],
      alike: "All share the three jewels (right faith, right knowledge, right conduct), the five vows led by non-violence (ahimsa), the 24 Tirthankaras, many-sidedness (anekantavada) and the goal of freeing the soul from karma.",
      differ: "They differ on clothing for monks, whether women can be liberated in this life, which scriptures survive, and whether to worship images."
    },
    world: [
      ["Pythagoras", "Greece, c. 530 BCE", "He taught rebirth of the soul and is said to have refused meat because animals have souls like ours, very like Jain ethics.", "Pythagoras mixed this with mathematics and mystic numbers; Jains built a complete path of vows to end rebirth."],
      ["Peter Singer and animal ethics", "Australia and the USA, 1975 on", "'Animal Liberation' argues that suffering counts whoever feels it, so we must widen our circle of care: the modern case for Jain-style ahimsa.", "Singer reasons from pain and pleasure; Jains from the soul in every being and the karma that harm creates."],
      ["Shona totems (mutupo)", "Zimbabwe, traditional", "Each Shona clan has an animal totem it must never kill or eat, a way of living that protected many species, like a Jain vow made by a whole clan.", "The totem protects one species tied to your family's identity; Jain ahimsa extends to every living being, down to insects."],
      ["Rights of Nature (Buen Vivir)", "Ecuador 2008, Bolivia 2010", "Ecuador's constitution and Bolivia's Law of Mother Earth give nature itself legal rights, drawing on Andean ideas of 'living well' (sumak kawsay) in balance with all life.", "It's political and ecological, focused on ecosystems; Jainism is personal and spiritual, focused on each individual soul."],
      ["Perspectivism", "Nietzsche (Germany), 1880s; physics' observer effects", "Many-sidedness (anekantavada) and Nietzsche both say every view sees from somewhere, so no single statement captures the whole truth.", "Nietzsche doubted that any final truth exists; Jains believe a fully liberated soul does see the whole."]
    ]
  },
  buddhist: {
    kinds: {
      title: "The main paths and schools of Buddhism",
      intro: "Buddhism spread from India across Asia and took three great forms, along with several Indian philosophical schools and a modern Indian revival.",
      items: [
        ["Theravada ('teaching of the elders')", "Sri Lanka, Myanmar, Thailand, Cambodia and Laos. It keeps the Pali Canon and aims at becoming an arhat, one who has ended craving, through ethics, meditation and insight."],
        ["Mahayana ('great vehicle')", "China, Japan, Korea and Vietnam. The ideal is the bodhisattva, who seeks awakening to free all beings. It includes Zen (Chan), focused on meditation, and Pure Land, focused on faith in the Buddha Amitabha."],
        ["Vajrayana ('diamond vehicle')", "Tibet, Bhutan, Mongolia and the Himalayas. It adds tantric methods: mantras, visualisation and guidance by a teacher (lama). The Dalai Lama belongs to this tradition."],
        ["Indian philosophical schools", "Abhidharma (analysing experience into tiny events), Madhyamaka (Nagarjuna: everything is empty of independent existence), Yogachara (Asanga and Vasubandhu: the workings of mind) and the logicians Dignaga and Dharmakirti."],
        ["Navayana ('new vehicle')", "B. R. Ambedkar's Buddhism from 1956: a path of reason, equality and social liberation, followed by millions of Indians, mostly from Dalit communities."]
      ],
      alike: "All share the Four Noble Truths, the Eightfold Path, the three marks (impermanence, suffering and not-self), karma and rebirth, and the goal of nirvana.",
      differ: "They differ on the ideal (the arhat or the bodhisattva), the scriptures (Pali or Mahayana sutras), the methods (insight meditation, koans, chanting, tantra) and how they explain emptiness and mind. Navayana adds a strong social mission and sets aside some traditional beliefs."
    },
    world: [
      ["Ubuntu", "Southern Africa (Nguni, Sotho peoples)", "'A person is a person through other persons.' Like dependent origination, it says no one exists on their own; we are made by our relationships.", "Ubuntu celebrates the social self and community; Buddhism goes further, saying even the self that relates is empty of a fixed core."],
      ["David Hume and Derek Parfit", "Scotland 1739; Britain 1984", "Hume looked inside and found no self, only a 'bundle' of perceptions; Parfit argued personal identity matters less than we think. Both echo anatta, not-self.", "They reached this by philosophical argument; the Buddha taught it as a path to end suffering through meditation."],
      ["Jorge Luis Borges", "Argentina, 20th century", "The great Argentine writer was fascinated by Buddhism, gave lectures on it and co-wrote a book, 'What is Buddhism?' (1976). His stories about time, dreams and the unreal self are full of Buddhist ideas.", "For Borges these were literary and philosophical puzzles; for Buddhists they are practical keys to freedom."],
      ["Stoicism", "Greece and Rome, 300 BCE on", "Both say suffering comes from how we cling to things outside our control, and train the mind through daily practice.", "Stoics keep a strong rational self that governs the passions; Buddhism says the sense of a solid self is itself part of the problem."],
      ["Mindfulness in medicine", "USA, Jon Kabat-Zinn, 1979 on", "Mindfulness-based stress reduction takes Buddhist meditation into hospitals and schools worldwide.", "It's usually taught without karma, rebirth or nirvana, as a tool for health rather than a path to awakening."]
    ]
  },
  charvaka: {
    kinds: {
      title: "Kinds of Charvaka (Lokayata) thought",
      intro: "Almost all Charvaka books are lost, so we know its branches mainly from opponents' accounts.",
      items: [
        ["Early materialists", "Ajita Kesakambali ('of the hair blanket'), a contemporary of the Buddha, taught that a person is made of four elements that scatter at death, so there is no afterlife and no fruit of good or bad deeds."],
        ["The Brihaspati Sutra", "The lost founding text, credited to the sage Brihaspati, known only from quotations: perception is the only reliable source of knowledge; consciousness arises from matter as intoxicating power arises when ingredients ferment."],
        ["'Crude' and 'refined' Charvakas", "Later writers distinguish blunt materialists from 'well-educated' ones who accepted everyday inference (smoke means fire) and only rejected inferences about things no one could ever check, such as heaven or the soul."],
        ["Jayarashi's radical scepticism", "In the 8th century, Jayarashi Bhatta's 'Lion that Devours All Categories' (Tattvopaplavasimha) attacked every school's theory of knowledge, even questioning how certain perception is."]
      ],
      alike: "All reject the authority of the Vedas, life after death, karma as a cosmic law and priestly ritual, and they trust only what can be shown.",
      differ: "They differ on how far to doubt: some accept ordinary inference, some trust only perception, and Jayarashi doubted even that."
    },
    world: [
      ["The Song of the Harper", "Egypt, c. 2000 BCE", "An ancient Egyptian tomb song says no one has come back from death to tell us about it, so 'follow your heart', 'make holiday' and enjoy life now, strikingly close to the Charvaka verse 'while life is yours, live joyfully'.", "It sits inside a culture obsessed with the afterlife, as a moment of doubt; the Charvakas built a whole school on it."],
      ["Epicurus and Lucretius", "Greece and Rome, 300–50 BCE", "Everything is made of matter; death is simply the end, so 'death is nothing to us'; enjoy simple pleasures.", "Epicurus taught calm, modest pleasure and friendship; Charvaka opponents painted them as crude pleasure-seekers, though their real views were probably more balanced."],
      ["Modern scientific naturalism", "Worldwide, 19th century on", "Only what can be observed and tested counts as knowledge; mind arises from the brain.", "Modern science relies heavily on inference and theory (atoms, genes), which strict Charvakas would have distrusted."],
      ["Indian rationalists", "India, 20th century on", "Periyar, Bhagat Singh ('Why I am an Atheist', 1930) and today's rationalist societies carry on a Charvaka spirit of questioning authority.", "They fight caste and superstition with modern science and politics, not ancient debate."]
    ]
  },
  ajivika: {
    kinds: {
      title: "What we know of the Ajivikas",
      intro: "The Ajivikas were one of the largest shramana (wandering ascetic) groups in the Buddha's time, but their own texts are lost.",
      items: [
        ["Makkhali Gosala's fatalism (niyati)", "Everything is fixed by destiny; every being passes through a set number of lives (said to be 8,400,000 great ages) and then is freed, whatever it does."],
        ["Fellow teachers", "Buddhist texts place Purana Kassapa (deeds have no moral result) and Pakudha Kaccayana (seven eternal elements that nothing can harm) close to the Ajivikas."],
        ["Later Ajivikas", "Inscriptions show Ajivikas surviving in South India, especially Tamil Nadu, until around the 14th century, possibly with changed ideas."]
      ],
      alike: "All taught strict ascetic practice while denying that effort changes one's destiny.",
      differ: "They differed in how they explained the fixed world: Gosala through destiny, Pakudha through unchangeable elements."
    },
    world: [
      ["Ori in Yoruba thought", "West Africa, traditional", "Yoruba belief says each person chooses their ori, their personal destiny, in heaven before birth. Like niyati, your path is set in advance.", "For the Yoruba, a good character, sacrifice and help from the orishas can improve your destiny; Gosala said nothing can change it."],
      ["Stoic fate and Spinoza", "Greece and Rome; Netherlands 1677", "Everything happens by necessity, so the wise accept it.", "Stoics and Spinoza still say how we respond matters for our happiness; Gosala, as reported, denied even that."],
      ["Predestination", "John Calvin, Switzerland, 1536", "Whether a soul is saved is decided in advance by God.", "Calvin's destiny is a personal God's choice; Gosala's is an impersonal law with no God."],
      ["Modern free-will scepticism", "Neuroscience and philosophy today", "Some scientists argue our choices are caused by brain events before we're aware of them, so free will may be an illusion.", "They usually say we should still act responsibly; the Ajivikas drew a religious, ascetic conclusion."]
    ]
  },
  samkhya: {
    kinds: {
      title: "Stages and kinds of Samkhya",
      intro: "Samkhya ('counting' or 'discernment') is one of India's oldest systems, and its ideas run through yoga, Ayurveda and the epics.",
      items: [
        ["Early Samkhya", "Seeds in the Katha and Shvetashvatara Upanishads and long sections of the Mahabharata, often mixed with belief in God."],
        ["Classical Samkhya", "Ishvarakrishna's Samkhya Karika (around 350 CE), just 72 verses: two ultimate realities, awareness (purusha) and nature (prakriti), and 25 principles counted out from them. No creator God is needed."],
        ["The three gunas", "Nature is woven from three strands: sattva (clarity, balance), rajas (energy, passion) and tamas (heaviness, inertia). Their mix explains every personality, food and mood."],
        ["Samkhya with God", "Later Puranas and the Yoga school add a God (Ishvara) to the scheme; Vedanta borrows its list of principles."]
      ],
      alike: "All versions count the principles of reality and teach that freedom comes from telling pure awareness apart from the workings of nature.",
      differ: "They differ on whether there is a God and on how many independent souls exist."
    },
    world: [
      ["Descartes' dualism", "France, 1641", "Two kinds of reality: mind and matter.", "For Descartes thinking belongs to mind; in Samkhya thinking belongs to nature (prakriti), and pure awareness only witnesses it."],
      ["Yin and yang", "China, ancient", "Reality is made of interacting qualities, as the gunas mix in all things.", "Yin and yang are two forces always balancing; Samkhya has three gunas and a separate awareness beyond them."],
      ["The four humours", "Greece (Hippocrates, Galen) to medieval Europe and Islam", "Health and temperament come from a balance of basic substances, like the gunas and Ayurveda's doshas.", "The humours were abandoned by modern medicine; the gunas are still used as a psychological and spiritual map."],
      ["Dogon cosmology", "Mali, traditional", "The Dogon describe the world unfolding from a primal seed into paired, counted principles, a creation story told as a structured list, somewhat like Samkhya's unfolding of 25 principles.", "Dogon creation is driven by a creator god (Amma); classical Samkhya needs no creator."]
    ]
  },
  yoga: {
    kinds: {
      title: "The many kinds of yoga",
      intro: "Yoga means 'union' or 'yoking': disciplining yourself to reach freedom. Different kinds suit different people.",
      items: [
        ["Raja yoga (Patanjali)", "The Yoga Sutra's eight limbs: ethics (yama), self-discipline (niyama), posture, breath, withdrawing the senses, concentration, meditation and absorption (samadhi). The goal is stilling the mind."],
        ["Karma, jnana and bhakti yoga", "The Gita's three great paths: selfless action, knowledge of the self, and loving devotion. Most teachers say they work best together."],
        ["Hatha yoga", "From about the 11th century, texts like the Hatha Yoga Pradipika teach postures, breath control and inner energy to prepare body and mind for meditation."],
        ["Tantric and Kundalini yoga", "Awakening a sleeping energy at the base of the spine through breath, mantra and visualisation, so it rises through energy centres (chakras)."],
        ["Modern yoga", "From the 1920s, Krishnamacharya and his students (Iyengar, Pattabhi Jois, Desikachar) created the posture-based yoga practised worldwide. The UN made 21 June International Yoga Day in 2014."]
      ],
      alike: "All train attention and the body-mind to move from restlessness to calm, and from a small, anxious self to a wider freedom.",
      differ: "They differ in the tool (posture, breath, action, study or love) and in the goal: for Patanjali, separating awareness from nature; for Vedanta, union with Brahman; for many today, health and peace."
    },
    world: [
      ["The Jesus Prayer (hesychasm)", "Eastern Orthodox monks, from the 4th century", "Monks repeat a short prayer in time with the breath to reach inner stillness, very like mantra and breath practice.", "The aim is communion with a personal God through grace, not realising your own pure awareness."],
      ["Sufi dhikr", "Islamic world, from the 9th century", "Rhythmic repetition of God's names, with breath and sometimes movement (the 'whirling' dervishes), to dissolve the ego.", "It's devotion to one God within Islam; Patanjali's yoga needs no particular belief."],
      ["Qigong and tai chi", "China", "Slow movement, breath and attention to cultivate life energy (qi), close to hatha yoga and prana.", "Rooted in Daoist ideas of harmony with nature rather than liberation from rebirth."],
      ["Kemetic yoga", "A modern movement, USA and Africa, from the 1970s", "Postures modelled on figures in ancient Egyptian art, practised with meditation as an African path to health and spirit.", "It's a modern creation inspired by Egypt, not an ancient Egyptian system recorded in texts."],
      ["Stoic spiritual exercises", "Rome, Seneca and Marcus Aurelius", "Daily self-examination and attention to the present, as yoga's niyamas and meditation train the mind.", "Stoics use reasoning and writing; yoga uses the body and breath as well."]
    ]
  },
  nyaya: {
    kinds: {
      title: "Old and New Nyaya",
      intro: "Nyaya ('method' or 'rule') is India's school of logic and debate. It counts four valid ways of knowing (pramanas): perception, inference, comparison and reliable testimony.",
      items: [
        ["Old Nyaya", "Gautama's Nyaya Sutra (around the 2nd century CE) and commentators like Vatsyayana, Uddyotakara and Udayana, who built rules for good argument, lists of fallacies and proofs that God exists."],
        ["Navya-Nyaya ('New Logic')", "From Gangesha's 'Jewel of Thought on Reality' (Tattvachintamani, 14th century) in Mithila: a precise technical language for defining terms and relations, sometimes compared to modern symbolic logic. It flourished in Navadvipa (Bengal) with Raghunatha Shiromani."],
        ["Nyaya-Vaisheshika", "Over time Nyaya merged with Vaisheshika: Vaisheshika supplied the picture of what exists, Nyaya the methods for knowing it."]
      ],
      alike: "All trust reason and evidence, believe the world is real and knowable, and see clear thinking as part of the path to freedom.",
      differ: "Old Nyaya focuses on debate and liberation; New Nyaya became a highly technical science of language and logic used across all Indian scholarship."
    },
    world: [
      ["Aristotle's logic", "Greece, c. 350 BCE", "The syllogism ('all men are mortal; Socrates is a man...') is a cousin of Nyaya's five-step argument.", "Nyaya always includes a concrete example (as in a kitchen) and treats inference as a way of knowing the world, not just valid form."],
      ["Zera Yacob's 'Hatata'", "Ethiopia, 1667", "Hiding in a cave from persecution, the Ethiopian thinker used reason alone to test the claims of rival religions and concluded that only what reason and the creator's order support is true: an African philosopher of rational inquiry.", "Zera Yacob wrote to reject religious authority he found unreasonable; Nyaya accepted the Vedas as reliable testimony."],
      ["Sage philosophy", "Kenya, H. Odera Oruka, 1970s on", "Oruka recorded the reasoning of traditional sages who had never studied formally, showing critical argument is found in oral cultures too, much as Nyaya grew out of public debate.", "Sage philosophy is about individual wise people's views; Nyaya is a formal system with rules."],
      ["Mohist logic", "China, c. 400 BCE", "The Mohists developed rules for argument, analogies and definitions, like Nyaya.", "Their logic served an ethics of universal care and practical benefit, not liberation of the soul."]
    ]
  },
  vaisheshika: {
    kinds: {
      title: "The parts of Vaisheshika",
      intro: "Vaisheshika ('distinction') is India's natural philosophy: it lists everything that exists.",
      items: [
        ["Kanada's Vaisheshika Sutra", "The founding text (dates vary, perhaps 2nd century BCE): reality is made of indivisible atoms (paramanu) of earth, water, fire and air, plus space, time, direction, mind and souls."],
        ["Prashastapada", "His 6th-century 'Compendium' organised the school around six (later seven) categories: substance, quality, motion, universal, particularity, inherence and absence."],
        ["Merger with Nyaya", "From about the 10th century the two schools became one system, Nyaya-Vaisheshika, which added God as the one who arranges the atoms."]
      ],
      alike: "All Vaisheshika thinkers hold that the world is real, made of parts, and can be analysed by careful observation.",
      differ: "Early texts barely mention God; later ones make God the arranger of atoms."
    },
    world: [
      ["Democritus and Leucippus", "Greece, c. 400 BCE", "Everything is made of tiny, indivisible, eternal atoms.", "Greek atoms differ only in shape and size and move randomly; Kanada's atoms have qualities (smell, taste, colour, touch) and combine in pairs and triads under a moral order."],
      ["Aristotle's categories", "Greece, c. 350 BCE", "A list of the basic kinds of things that can be said to exist: substance, quality, quantity, relation and more.", "Vaisheshika includes 'absence' as a real category, which Aristotle didn't."],
      ["John Dalton", "England, 1808", "Modern atomic theory: elements are made of atoms that combine in fixed ratios.", "Dalton's atoms came from experiments and could later be split; Kanada's were reached by reasoning and called truly indivisible."]
    ]
  },
  mimamsa: {
    kinds: {
      title: "The Mimamsa schools",
      intro: "Mimamsa ('inquiry') is the science of interpreting the Vedas correctly. It set the rules for reading any text, from rituals to law.",
      items: [
        ["Jaimini's Mimamsa Sutra", "The founding text (around 2nd century BCE): dharma is what the Vedas command, and the Vedas are eternal, with no author, human or divine."],
        ["Bhatta school (Kumarila Bhatta)", "7th century: accepts six ways of knowing, defends the Vedas fiercely against Buddhists, and says knowledge is true by default unless shown false."],
        ["Prabhakara school", "Kumarila's pupil (or rival), Prabhakara, accepts five ways of knowing and stresses that a command is followed simply because it is duty, not for any reward."],
        ["Uttara Mimamsa (Vedanta)", "'Later inquiry': the same method applied to the Upanishads instead of the rituals, which became Vedanta. The old school is sometimes called Purva ('earlier') Mimamsa."]
      ],
      alike: "All defend the Vedas as self-valid, prize careful rules of interpretation and focus on duty (dharma).",
      differ: "The Bhatta and Prabhakara schools disagree on how many ways of knowing there are, how error happens and why we act on commands."
    },
    world: [
      ["Talmudic interpretation", "Judaism, Babylon and Palestine, 200–500 CE", "Generations of rabbis worked out precise rules to read sacred law and apply it to life, as Mimamsa did for the Vedas.", "The Talmud records debates as a living conversation with God's law; Mimamsa treats the Vedas as eternal and authorless."],
      ["Usul al-fiqh", "Islamic jurisprudence, from the 8th century", "Rules for deriving law from scripture: commands, prohibitions, general and specific statements, much like Mimamsa's principles.", "Islamic law traces authority to God and the Prophet; Mimamsa needs no God at all."],
      ["Legal interpretation today", "India and worldwide", "Indian judges have cited Mimamsa rules of interpretation in court, and its principles resemble modern rules for reading statutes.", "Courts interpret human-made law that can change; Mimamsa interpreted a text it held to be eternal."],
      ["Hermeneutics (Gadamer)", "Germany, 1960", "Understanding a text is a disciplined art, shaped by tradition.", "Gadamer says every reading is a fusion of the reader's and the text's horizons; Mimamsa sought the one correct meaning."]
    ]
  },
  gita: {
    kinds: {
      title: "The Mahabharata's great teachings, not just the Gita",
      intro: "The Mahabharata has 18 books (parvas) and about 100,000 verses. The Gita is its most famous teaching, but there are many others, often called 'gitas' or 'nitis'.",
      items: [
        ["Bhagavad Gita (Bhishma Parva)", "Krishna's 700-verse teaching to Arjuna on the battlefield: act without craving results, know the deathless self, and love God."],
        ["Vidura Niti (Udyoga Parva)", "The minister Vidura's practical wisdom to the worried king: on honesty, anger, greed, friendship and leadership. 'Six faults should be avoided by anyone seeking success: too much sleep, drowsiness, fear, anger, laziness and procrastination.'"],
        ["Sanatsujatiya (Udyoga Parva)", "The sage Sanatsujata teaches the king that the real death is forgetfulness of the self, and that knowledge brings immortality."],
        ["Yaksha Prashna (Vana Parva)", "Yudhishthira answers a spirit's riddles at a lake: 'What is faster than the wind? The mind.' 'What is the greatest wonder? That people see others die every day yet live as if they never will.'"],
        ["Vyadha Gita (Vana Parva)", "A proud Brahmin ascetic is sent to learn from a butcher, Dharmavyadha, who teaches that doing your own work honestly and caring for your parents is real spirituality."],
        ["Savitri and Satyavan; Nala and Damayanti (Vana Parva)", "Savitri follows Death himself and outwits him with wisdom to win back her husband's life; Nala loses everything at dice and is restored by Damayanti's faithfulness. Stories of courage, love and fortune."],
        ["Bhishma's teachings (Shanti and Anushasana Parvas)", "On a bed of arrows, Bhishma teaches statecraft (rajadharma), ethics in emergencies (apaddharma) and the way to liberation (mokshadharma), and gives the Vishnu Sahasranama."],
        ["Anu Gita (Ashvamedhika Parva)", "After the war, Arjuna admits he has forgotten the Gita and asks again. Krishna gives a second teaching, more about knowledge and the soul's journey."]
      ],
      alike: "All try to answer one question from different angles: what is dharma, the right way to live, when life is complicated, unfair and short?",
      differ: "The Gita is philosophical and devotional; Vidura Niti and Bhishma's lessons are practical, political ethics; the riddles and stories teach through drama. Beyond the epic, other famous 'gitas' include the Ashtavakra Gita (radical oneness) and the Uddhava Gita in the Bhagavata Purana."
    },
    world: [
      ["Homer's Iliad", "Greece, c. 750 BCE", "A war epic among relatives and allies, with gods taking part and heroes facing fate, grief and honour. Achilles' rage and Arjuna's despair both ask what fighting is for.", "The Iliad ends in shared mourning without a clear lesson; the Mahabharata pauses the battle to teach a whole philosophy of action."],
      ["The Epic of Sundiata", "Mali, West Africa, 13th century, sung by griots", "Kept alive by hereditary griot singers, it tells of Sundiata, a lame, exiled prince who founds the Mali Empire, mixing destiny, duty, family rivalry and the ethics of kingship, much like the Mahabharata's world.", "Sundiata is a story of a founding king's triumph; the Mahabharata's victory is hollow, and it questions whether war can ever be won."],
      ["Stoicism", "Greece and Rome", "Do your duty, accept what you can't control and keep your mind steady: very close to the Gita's 'you have a right to your action, not to its fruits'.", "The Stoics rely on reason within this one life; the Gita adds rebirth, an eternal self and devotion to a personal God."],
      ["Kant's ethics of duty", "Germany, 1785", "Do right because it is your duty, not for reward.", "Kant's duty comes from universal reason binding everyone equally; the Gita's svadharma is your own particular duty, which differs from person to person."],
      ["Thoreau, Emerson and Martin Luther King", "USA, 19th–20th centuries", "Emerson and Thoreau read the Gita closely; through Gandhi's reading of it, its ideal of selfless action shaped King's nonviolent movement.", "They took its ethics while largely leaving aside its Hindu theology and its setting in war."]
    ]
  },
  ramayana: {
    kinds: {
      title: "The seven books of Valmiki's Ramayana, and its many tellings",
      intro: "Valmiki's Ramayana has about 24,000 verses in seven books (kandas). Then hundreds of retellings followed across Asia.",
      items: [
        ["Bala Kanda (childhood)", "Rama's birth in Ayodhya, his training with the sage Vishvamitra, and winning Sita by bending Shiva's great bow."],
        ["Ayodhya Kanda", "On the eve of his coronation, Rama is exiled for 14 years because of a promise his father once made to Queen Kaikeyi. He goes without complaint; his brother Bharata refuses the throne and rules only as Rama's stand-in, placing Rama's sandals on it."],
        ["Aranya Kanda (forest)", "Life in the forest, meetings with sages and Shabari, and Ravana's kidnapping of Sita."],
        ["Kishkindha Kanda", "Rama allies with the monkey king Sugriva and meets Hanuman, model of devotion and strength."],
        ["Sundara Kanda ('the beautiful book')", "Hanuman leaps across the sea to Lanka, finds Sita and gives her Rama's ring. Many Hindus read this book on its own for courage and hope."],
        ["Yuddha Kanda (war)", "The bridge to Lanka, the war, Ravana's defeat, Sita's trial by fire and Rama's return to be crowned."],
        ["Uttara Kanda (later book)", "Rama sends the pregnant Sita into exile because of gossip among his people; she raises their twins in Valmiki's hermitage and finally returns to the Earth, her mother. Probably added later, and the most debated part."],
        ["Other tellings", "Kamban's Tamil Ramavataram, Tulsidas's Awadhi Ramcharitmanas, Krittivas's Bengali Ramayan, the spiritual Adhyatma Ramayana, the Jain Paumachariya, Thailand's Ramakien, Cambodia's Reamker and Indonesia's Kakawin Ramayana."]
      ],
      alike: "All tellings share the core: exile, the kidnapping, Hanuman's devotion, the war and the return. All present Rama as an ideal of dharma and keeping one's word.",
      differ: "Valmiki's Rama is a great human hero; Tulsidas's is God himself, to be loved; the Jain Rama never kills; Southeast Asian versions mix in local heroes and Buddhist values; some folk versions centre Sita's voice. The Uttara Kanda's treatment of Sita is accepted, reinterpreted or left out by different tellings."
    },
    world: [
      ["Homer's Odyssey", "Greece, c. 700 BCE", "A hero's long, perilous journey and a faithful wife waiting, with loyalty tested on both sides, much like Rama and Sita.", "Odysseus wins through cunning and returns as a man; Rama is a model of righteous conduct and is worshipped as God."],
      ["The Epic of Sundiata", "Mali, 13th century", "A rightful prince is driven into exile by a stepmother's scheming, gathers allies far away and returns to defeat a sorcerer-king: almost the shape of the Ramayana.", "Sundiata's story founds a real empire's history; the Ramayana became a guide to personal and family dharma."],
      ["Ramayana in Guyana, Suriname and Trinidad", "South America and the Caribbean, from the 1830s", "Indian indentured workers brought Tulsidas's Ramcharitmanas with them. Its recitation and Ramleela plays kept their culture alive, and it is still sung in Guyana and Suriname today.", "There it became a story of survival and identity far from India, read alongside Caribbean life."],
      ["Southeast Asian Ramayanas", "Thailand, Cambodia, Laos, Indonesia, Malaysia", "The same story danced, painted and carved at Angkor Wat, Prambanan and Bangkok's royal temple.", "Often told in Buddhist or Muslim societies, where Rama is a model king rather than an avatar of Vishnu."],
      ["Confucian ideals of the son and ruler", "China, c. 500 BCE", "Like Rama, the Confucian ideal person is a devoted son (filial piety) and a ruler who governs by moral example.", "Confucius taught through sayings about society; the Ramayana teaches through a story and adds divine devotion."]
    ]
  },
  advaita: {
    kinds: {
      title: "Strands of Advaita Vedanta",
      intro: "Advaita ('not-two') teaches that the true self (atman) and ultimate reality (Brahman) are one, and the world of separate things is like a dream or a rope seen as a snake.",
      items: [
        ["Gaudapada and Shankara", "Gaudapada's verses on the Mandukya Upanishad (around the 6th century) and Shankara's commentaries on the Upanishads, Gita and Brahma Sutras (8th century) set out the classical system."],
        ["The four monasteries", "Shankara is said to have founded four mathas at Sringeri (south), Dwarka (west), Puri (east) and Jyotirmath (north), and the Dashanami order of monks, still active today."],
        ["Bhamati and Vivarana", "Two later sub-schools disagree on where ignorance (avidya) lives: in each individual (Vachaspati Mishra's Bhamati) or in Brahman itself (Padmapada and Prakashatman's Vivarana)."],
        ["Drishti-srishti-vada", "A bold later view: the world exists only as it is perceived, like a dream that exists only while dreamt."],
        ["Modern Advaita", "Vivekananda's 'practical Vedanta' (serve others because they are God), Ramana Maharshi's 'Who am I?' and many teachers worldwide."]
      ],
      alike: "All hold that Brahman alone is ultimately real, the self is Brahman, and liberation comes through knowledge, not action alone.",
      differ: "They differ on how to explain ignorance and the world's appearance, and on whether service, devotion or pure self-inquiry is the best path."
    },
    world: [
      ["Parmenides", "Greece, c. 475 BCE", "Reality is one, unchanging and whole; change and multiplicity are illusions of the senses.", "Parmenides reached this by pure logic; Advaita says it's realised as your own self."],
      ["Plotinus", "Born in Egypt, 3rd century CE", "All things come from the One, and the soul can return to it.", "Plotinus' world really flows from the One in stages; for Advaita the world never truly comes into being."],
      ["Spinoza", "Netherlands, 1677", "There is only one substance, God or Nature, of which everything is a part.", "Spinoza's God is the real world itself; Advaita's Brahman is beyond the world, which is only appearance."],
      ["Erwin Schrödinger", "Austria, 20th century", "The quantum physicist wrote that consciousness is singular, 'the plurality is only apparent', openly crediting the Upanishads.", "He reasoned from physics and philosophy rather than practice and scripture."],
      ["Borges's 'nothingness of personality'", "Argentina, 1922", "In an early essay Borges argued there is no fixed 'I' behind our experiences, close to Advaita's view that the ego isn't the real self.", "Borges stopped at denying the ego; Advaita says behind it is the one infinite self."]
    ]
  },
  vishishta: {
    kinds: {
      title: "Vishishtadvaita and its branches",
      intro: "Vishishtadvaita ('oneness with distinctions') says reality is one, God, but souls and the world are real, like a body that belongs to a soul.",
      items: [
        ["Ramanuja", "His Sri Bhashya (11th–12th century) argued against Shankara: the world isn't an illusion, God (Vishnu-Narayana) is personal and full of good qualities, and liberation is eternal loving service, not dissolving."],
        ["The Alvars' hymns", "The 4,000 Tamil verses of the Alvar poet-saints (the Divya Prabandham) are treated as a 'Tamil Veda', alongside the Sanskrit."],
        ["Vadakalai ('northern') school", "Vedanta Desika (13th–14th century): the soul must make an effort to cling to God, like a baby monkey holding on to its mother. This is called the 'monkey' view."],
        ["Tenkalai ('southern') school", "Pillai Lokacharya and Manavala Mamuni: God carries the surrendered soul entirely by grace, like a mother cat carrying her kitten. This is the 'cat' view."]
      ],
      alike: "All hold that God is real, personal and loving; the world and souls are real and depend on God; and surrender (prapatti) is the key to freedom.",
      differ: "The two branches split on how much the soul must do: hold on (monkey) or simply let itself be carried (cat). They also differ on how much Tamil scripture and Sanskrit ritual matter."
    },
    world: [
      ["Panentheism and process theology", "Germany and the USA, 19th–20th centuries", "The world is in God, and God is more than the world, close to Ramanuja's 'world as God's body'.", "Process thinkers say God changes with the world; Ramanuja's God is perfect and unchanging."],
      ["Grace and effort in Christianity", "Augustine and Pelagius, 5th century; Calvinists and Arminians, 17th century", "The same question as the 'monkey' and 'cat' schools: are we saved by grace alone, or must we cooperate?", "Christian debates centre on sin and salvation through Christ; the Indian debate centres on surrender and freedom from rebirth."],
      ["Pachamama", "The Andes, traditional", "Andean peoples see the earth as a living sacred body to be loved and respected, not a dead object, an echo of the world as God's body.", "Pachamama is the earth itself as a mother goddess; Ramanuja's God has the world as a body but is also infinitely beyond it."]
    ]
  },
  dvaita: {
    kinds: {
      title: "Dvaita and its traditions",
      intro: "Dvaita ('two-ness') says God and souls are eternally different: we can love and serve God but never become God.",
      items: [
        ["Madhva", "13th-century founder from Udupi: five eternal differences, between God and souls, God and matter, soul and soul, soul and matter, and matter and matter."],
        ["The great scholars", "Jayatirtha and Vyasatirtha (14th–16th centuries) wrote sharp, technical defences of Dvaita against Advaita."],
        ["The eight monasteries of Udupi", "Madhva founded eight mathas whose heads take turns, every two years, to worship the Krishna image he installed."],
        ["The Haridasas", "Singer-saints like Purandara Dasa and Kanaka Dasa carried Dvaita devotion to ordinary people in Kannada songs, helping shape Carnatic music."]
      ],
      alike: "All hold that God (Vishnu) is supreme and independent, souls are real and dependent, and devotion with knowledge leads to liberation.",
      differ: "Scholars defend the system with logic; the Haridasas spread it through song in the people's language."
    },
    world: [
      ["Thomas Aquinas", "Italy, 13th century", "God is the perfect, independent creator, and creatures depend on God completely but are never identical with God.", "Aquinas' God creates the world from nothing; Madhva's God shapes eternal matter and souls that have always existed."],
      ["Madhva's 'eternal damnation'", "Unique in Indian thought", "Madhva taught that some souls are eternally bound, which reminded early scholars of Christian ideas of hell.", "Some suggested Christian influence on Madhva, but there's no solid evidence; it can be explained from Indian sources."],
      ["High God in African religions", "e.g. Chukwu (Igbo, Nigeria), Ngai (Kikuyu, Kenya)", "Many African traditions hold a supreme creator, distinct from and above all creatures and spirits.", "In many African traditions the high God is approached through ancestors and spirits; Dvaita's devotee approaches Vishnu directly with love."]
    ]
  },
  shaiva: {
    kinds: {
      title: "The Shaiva schools",
      intro: "Shaivism worships Shiva as the supreme reality, but its schools explain him very differently.",
      items: [
        ["Pashupata", "One of the oldest Shaiva groups: ascetics who sometimes acted strangely in public to invite scorn and wear down the ego."],
        ["Shaiva Siddhanta", "Tamil and Sanskrit: God (Pati), souls (pashu) and bondage (pasha) are three realities. By grace, the soul is freed and becomes like Shiva without becoming him. Meykandar's 13th-century Shivajnanabodham is its key text; the Nayanar saints' hymns its devotion."],
        ["Kashmir Shaivism (Trika)", "Non-dual: everything is Shiva's consciousness playfully appearing as the world. Freedom is recognising (pratyabhijna) that you are Shiva. Abhinavagupta (around 1000) also wrote the great Indian theory of beauty and emotion in art (rasa)."],
        ["Virashaiva / Lingayat", "Basava's 12th-century movement in Karnataka: worship of Shiva through a personal linga worn on the body, rejection of caste and temple ritual, and 'work is worship'."],
        ["Nath tradition", "Gorakhnath's yogis, who developed hatha yoga and are honoured across North India and Nepal."]
      ],
      alike: "All see Shiva as the highest reality and the source of grace, and value both devotion and inner discipline.",
      differ: "They range from dualist (Siddhanta) to fully non-dual (Kashmir Shaivism), from temple ritual to rejecting temples (Lingayats), and from householders to wandering yogis."
    },
    world: [
      ["Heraclitus", "Greece, c. 500 BCE", "The world is constant change, like a living fire, held together by a hidden harmony: like Shiva's cosmic dance of creation and destruction.", "Heraclitus' fire is a natural principle; Shiva is a conscious, gracious Lord."],
      ["Nataraja at CERN", "Switzerland, 2004", "India gave CERN, the particle physics lab, a statue of Shiva dancing, a symbol of the endless dance of energy and matter, as physicist Fritjof Capra described in 'The Tao of Physics'.", "Physics describes particles with mathematics; the dance of Shiva is a spiritual image of consciousness at play."],
      ["Hegel's self-knowing Spirit", "Germany, 1807", "Spirit unfolds into the world and comes to recognise itself, close to Kashmir Shaivism's recognition (pratyabhijna).", "Hegel's Spirit realises itself through history and reason; Shaivism's through direct, often sudden, recognition."],
      ["Ogun of the Yoruba", "West Africa and the Americas", "Ogun, god of iron and work, is honoured by blacksmiths, drivers and workers, as Basava taught that honest work is worship.", "Ogun is one orisha among many; for Lingayats, Shiva is the one supreme God."]
    ]
  },
  bhakti: {
    kinds: {
      title: "The many streams of bhakti",
      intro: "Bhakti ('loving devotion') swept across India in waves from the 6th to the 17th century, each in its own language.",
      items: [
        ["Alvars and Nayanars (Tamil, 6th–9th c.)", "Poet-saints of Vishnu (12 Alvars, including the woman saint Andal) and of Shiva (63 Nayanars), from every caste, who sang their love from temple to temple."],
        ["Varkari (Maharashtra)", "Jnaneshwar, Namdev, Janabai, Eknath and Tukaram, devotees of Vitthal at Pandharpur, sang in Marathi. Their yearly walk (wari) still draws hundreds of thousands."],
        ["Nirguna Sants (God without form)", "Kabir, Ravidas and Dadu worshipped a formless God, mocked caste and empty ritual in both Hinduism and Islam, and influenced the Sikh Gurus."],
        ["Saguna bhakti (God with form)", "Love of Krishna (Mirabai, Surdas, Vallabha's Pushtimarg, Chaitanya's Gaudiya tradition that later gave rise to ISKCON) and of Rama (Tulsidas)."],
        ["Haridasas and Sankardev", "Purandara and Kanaka Dasa in Karnataka; Sankardev's Ekasarana ('one shelter') movement in Assam, with its community prayer halls (namghars)."]
      ],
      alike: "All put love above ritual, learning and caste; used the people's languages instead of Sanskrit; and included women and low-caste saints.",
      differ: "They differ on God's form (formless or personal), which God (Shiva, Vishnu, Krishna, Rama or one beyond names), and how far they challenged society."
    },
    world: [
      ["Sufism (Rumi, Bulleh Shah)", "Persia, Turkey and Punjab, 13th–18th centuries", "Ecstatic love poetry to God as the Beloved, sung by ordinary people; Sufis and Bhakti saints met, debated and influenced each other in India.", "Sufis love one God within Islam; Bhakti saints may love Krishna, Shiva or Rama, sometimes as a playful child or lover."],
      ["Christian mystics", "Spain and Europe, e.g. Teresa of Avila, 16th century", "The soul's love for God described in the language of romance and longing, as Mirabai and Andal did.", "Their love passes through Christ and the Church; bhakti saints often bypassed priests altogether."],
      ["Liberation theology", "Latin America, Gustavo Gutierrez (Peru), 1971", "God takes the side of the poor and oppressed: the same protest against social injustice that Kabir, Ravidas and Tukaram sang about.", "Liberation theology is a programme of social and political change; bhakti mainly changed hearts and communities through song."],
      ["Ethiopian sacred song", "Ethiopia, from St Yared in the 6th century", "A tradition of chanted hymns that lets ordinary believers pour out devotion through music, as kirtan and bhajans do.", "It's a formal church liturgy with set chants; bhakti songs were often spontaneous and personal."]
    ]
  },
  sikh: {
    kinds: {
      title: "Sikh traditions and orders",
      intro: "Sikhism follows the ten Gurus (from Guru Nanak, 1469, to Guru Gobind Singh) and, since 1708, the scripture itself as the eternal Guru, the Guru Granth Sahib.",
      items: [
        ["Khalsa", "The community of initiated Sikhs founded by Guru Gobind Singh in 1699, who keep the five Ks: uncut hair (kesh), a comb (kangha), a steel bracelet (kara), a short undergarment (kachera) and a small sword (kirpan)."],
        ["Sahajdhari", "Sikhs who follow the Gurus' teaching without (yet) taking initiation."],
        ["Udasi and Nirmala", "Orders of ascetic and scholarly Sikhs; the Udasis trace their line to Guru Nanak's son Sri Chand and looked after many gurdwaras in the 18th–19th centuries."],
        ["Nihang", "Warrior order in blue robes, keepers of martial traditions like gatka."],
        ["Namdhari and others", "Groups that differ from the main tradition, for example in accepting a living Guru after Guru Gobind Singh."]
      ],
      alike: "All believe in one God (Ik Onkar), remembering God's name (naam japna), honest work (kirat karni), sharing (vand chhakna), equality of all and service (seva), seen in the free kitchen, langar.",
      differ: "They differ on initiation, outward discipline, lifestyle (householder or ascetic) and, for a few, on the line of Gurus."
    },
    world: [
      ["Quakers", "England, 17th century", "No priests, equality of all people and a focus on inner light and service, very close to Sikh egalitarianism.", "Quakers worship in silence; Sikhs sing their scripture (kirtan) together."],
      ["Ubuntu", "Southern Africa", "'I am because we are': sharing and caring for the community, like langar and vand chhakna.", "Ubuntu is a social philosophy without a founder or scripture; Sikhism rests on the Gurus and the Guru Granth Sahib."],
      ["The 'Protestant work ethic'", "Max Weber, Germany, 1905", "Hard, honest work as a moral and spiritual duty, like kirat karni.", "Weber linked it to anxious proof of salvation; Sikhs see work as worship joined to sharing what you earn."],
      ["Islamic tawhid", "The Islamic world", "Strict oneness of a formless God, close to Ik Onkar.", "Sikhism accepts karma and rebirth and sees God in all creation."]
    ]
  },
  modern: {
    kinds: {
      title: "Strands of modern Indian thought",
      intro: "From 1800, Indian thinkers met Western science, colonial rule and Christianity, and responded in many different ways.",
      items: [
        ["Reform movements", "Ram Mohan Roy's Brahmo Samaj (1828) and Dayananda Saraswati's Arya Samaj (1875) fought idol worship, child marriage and the burning of widows, appealing to the Upanishads and Vedas."],
        ["Neo-Vedanta", "Vivekananda and Radhakrishnan presented Vedanta as a universal, rational spirituality and a basis for respect between faiths."],
        ["Integral thought", "Sri Aurobindo saw evolution as spirit rising through matter towards a divine life on earth."],
        ["Anti-caste philosophy", "Jyotirao Phule, Narayana Guru, Periyar and B. R. Ambedkar argued that caste is unjust and must go, through education, rational thought, new temples or a new religion."],
        ["Gandhian thought", "Satyagraha ('truth-force'), nonviolence, self-reliance (swadeshi) and simple living, drawn from the Gita, Jainism, Tolstoy and the Sermon on the Mount."],
        ["Independent voices", "Rabindranath Tagore's humanism and J. Krishnamurti's call to be free of all authority, including gurus."]
      ],
      alike: "All tried to make Indian wisdom answer modern questions: freedom, equality, science, and how to live with many religions.",
      differ: "Some revived ancient texts, some rejected them; some focused on the inner self, others on social and political change."
    },
    world: [
      ["Martin Luther King Jr", "USA, 1950s–60s", "King called Gandhi's nonviolence 'the guiding light of our technique'; he visited India in 1959.", "King grounded it in Christian love and the Bible; Gandhi in a mix of Hindu, Jain and Christian sources."],
      ["Nelson Mandela and South Africa", "South Africa", "Gandhi spent 21 years in South Africa, where he first developed satyagraha. Mandela honoured him as an inspiration.", "Mandela's movement eventually accepted armed struggle when peaceful protest was crushed, a step Gandhi always rejected."],
      ["Kwame Nkrumah", "Ghana, 1949–57", "Nkrumah's 'Positive Action' campaign of strikes and nonviolent protest towards Ghana's independence drew on Gandhi's methods.", "Nkrumah combined them with socialism and a vision of a united Africa."],
      ["Paulo Freire", "Brazil, 1968", "'Pedagogy of the Oppressed': education should awaken the poor to their own power, as Phule and Ambedkar taught 'educate, agitate, organise'.", "Freire worked from Marxist and Christian ideas; Phule and Ambedkar faced caste, which Freire's Latin America framed as class."],
      ["Albert Einstein and Tagore", "Germany, 1930", "Their famous conversation on whether truth exists apart from human minds.", "Einstein held to a reality independent of us; Tagore to a reality always met through human consciousness."]
    ]
  }
};
