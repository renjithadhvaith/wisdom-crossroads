// All content for the site lives here, so it is easy to edit or extend.
// Verse numbers follow the common critical numbering of the Bhagavad Gita (18 chapters, 700 verses).

const MODERN = {
  stoic:      { name: "Stoicism", who: "Epictetus, Seneca, Marcus Aurelius", era: "c. 300 BCE to 180 CE, revived today" },
  kant:       { name: "Kant's ethics of duty", who: "Immanuel Kant", era: "1785" },
  aristotle:  { name: "Aristotle's virtue and purpose", who: "Aristotle", era: "c. 350 BCE" },
  exist:      { name: "Existentialism", who: "Kierkegaard, Sartre, Camus", era: "1840s to 1950s" },
  spinoza:    { name: "Spinoza's one substance", who: "Baruch Spinoza", era: "1677" },
  schop:      { name: "Schopenhauer", who: "Arthur Schopenhauer", era: "1818" },
  idealism:   { name: "Idealism", who: "Berkeley, Hegel", era: "1710 to 1830" },
  plato:      { name: "Plato's cave", who: "Plato", era: "c. 375 BCE" },
  kantphen:   { name: "Appearance vs. thing-in-itself", who: "Immanuel Kant", era: "1781" },
  phenom:     { name: "Phenomenology", who: "Husserl, Merleau-Ponty", era: "1900s" },
  hume:       { name: "Hume's bundle self", who: "David Hume", era: "1739" },
  process:    { name: "Process philosophy", who: "Heraclitus, Whitehead", era: "c. 500 BCE; 1929" },
  witt:       { name: "Wittgenstein and language", who: "Ludwig Wittgenstein", era: "1921 to 1953" },
  logic:      { name: "Logic and epistemology", who: "Aristotle, Frege, Popper", era: "ancient to 1900s" },
  atomism:    { name: "Atomism and modern chemistry", who: "Democritus, Dalton", era: "c. 400 BCE; 1808" },
  descartes:  { name: "Mind and matter dualism", who: "René Descartes", era: "1641" },
  hermen:     { name: "Hermeneutics and speech acts", who: "Gadamer, Austin", era: "1960s" },
  persp:      { name: "Perspectivism and pluralism", who: "Nietzsche, William James", era: "1880s to 1900s" },
  material:   { name: "Materialism and empiricism", who: "Epicurus, Locke, modern physicalists", era: "ancient to today" },
  util:       { name: "Animal ethics", who: "Peter Singer, Tom Regan", era: "1975 onward" },
  systems:    { name: "Systems thinking and ecology", who: "Bertalanffy, Arne Naess", era: "1950s to 1970s" },
  flow:       { name: "Flow psychology", who: "Mihaly Csikszentmihalyi", era: "1990" },
  cbt:        { name: "CBT and modern therapy", who: "Aaron Beck, Albert Ellis", era: "1950s to 1960s" },
  mindful:    { name: "Mindfulness and attention science", who: "Jon Kabat-Zinn, attention research", era: "1979 onward" },
  persona:    { name: "Temperament and personality", who: "Galen's humours, the Big Five", era: "ancient; 1980s" },
  growth:     { name: "Growth mindset and self-efficacy", who: "Carol Dweck, Albert Bandura", era: "1977 to 2006" },
  panenth:    { name: "Panentheism", who: "Krause, Hartshorne", era: "1800s to 1900s" },
  pragmat:    { name: "Pragmatism", who: "William James, John Dewey", era: "1890s to 1930s" }
};

const GITA = [
  {
    id: "karma", name: "Act without clinging to results", sk: "Nishkama Karma", verse: "2.47",
    adult: "You have a right to your action, but not to its fruits. Do the work fully and well, and let go of the anxious grip on outcomes. This is not passivity: Krishna's whole point is that Arjuna should act.",
    kid: "Imagine you're a cricketer. Your job is to bowl your best ball. Whether the batter hits a six is not fully up to you. Bowl well, then bowl the next one.",
    analogy: "A farmer plants and waters, but cannot command the rain.",
    links: [
      { to: "stoic", note: "Epictetus opens the Enchiridion by splitting the world into what is up to us and what is not. The Gita and the Stoics both say: put your effort into the first and your peace in letting go of the second." },
      { to: "kant", note: "Kant praises acting from duty rather than for reward. Unlike Kant, the Gita grounds duty in your role and nature (svadharma) and in offering action to the divine, not in pure reason." },
      { to: "flow", note: "Flow research finds people do their best when absorbed in the task itself, not watching the scoreboard. Coaches call this focusing on process goals instead of outcome goals." }
    ]
  },
  {
    id: "dharma", name: "Your own path", sk: "Svadharma", verse: "3.35, 18.47",
    adult: "Better to do your own duty imperfectly than someone else's perfectly. Each person has a calling that fits their nature and situation. Copying someone else's path, however impressive, creates inner conflict.",
    kid: "A fish trying to climb a tree will feel bad. A fish swimming feels great. Find what you are made to do, and practise it.",
    analogy: "Every instrument in an orchestra matters. A violin playing the drum part makes worse music.",
    links: [
      { to: "aristotle", note: "Aristotle's ergon (function) says a good life means doing well what is distinctive to you. Both tie the good life to living out your nature." },
      { to: "exist", note: "Existentialists say you must own your choices rather than follow the crowd. They differ sharply on one point: Sartre says there is no given nature ('existence precedes essence'), while the Gita says your nature is a real guide." }
    ]
  },
  {
    id: "atman", name: "The self that does not die", sk: "Atman", verse: "2.20, 2.22",
    adult: "The true self is never born and never dies. Bodies change the way we change clothes. Grief and fear lose some grip when you see yourself as more than a passing body and personality.",
    kid: "An actor plays a king in one play and a farmer in the next. The costumes change, but it's the same actor underneath.",
    analogy: "Light passing through different coloured glass looks different, but it is the same light.",
    links: [
      { to: "descartes", note: "Descartes also says the thinking self is more certain than the body. But for him the mind is the self; for the Gita, mind and thoughts belong to nature, and the self is the silent witness behind them." },
      { to: "phenom", note: "Phenomenology studies the first-person point of view that every experience shows up to. That 'witness' viewpoint is close to how Indian thought describes the self (sakshi)." },
      { to: "hume", note: "A contrast: Hume looked inward and found only a bundle of perceptions, no lasting self. That is much closer to the Buddhist view, and a good way to see what the Gita is claiming." }
    ]
  },
  {
    id: "sthita", name: "Steady wisdom", sk: "Sthitaprajna", verse: "2.54–2.72",
    adult: "The wise person is not shaken by pleasure or pain, praise or blame. Like a tortoise drawing in its limbs, they can withdraw the senses when needed. Steadiness is a skill that grows with practice.",
    kid: "Think of a lake. When it's windy, you can't see the bottom. When the water is still, everything is clear. Calm minds see clearly too.",
    analogy: "The ocean stays full and calm even as rivers keep pouring in (2.70).",
    links: [
      { to: "stoic", note: "The Stoic sage aims for freedom from being dragged around by passions. Marcus Aurelius' 'inner citadel' is a close cousin of the steady-minded sage." },
      { to: "cbt", note: "Cognitive therapy was partly inspired by Stoicism: it's not events but our judgements about them that upset us. The Gita adds that desire and attachment are the root of those judgements." },
      { to: "mindful", note: "Mindfulness training teaches you to notice feelings without being swept away, which is the practical skill behind steady wisdom." }
    ]
  },
  {
    id: "chain", name: "How a thought becomes a fall", sk: "Dhyayato vishayan", verse: "2.62–2.63",
    adult: "Dwelling on objects breeds attachment; attachment breeds desire; blocked desire breeds anger; anger clouds judgement; and lost judgement leads to ruin. It's one of the earliest maps of how emotions escalate.",
    kid: "You keep looking at your friend's new toy. Then you really want it. Then you get cross when you can't have it. Then you say something mean. It all started with just looking and looking.",
    analogy: "A small spark in dry grass becomes a forest fire.",
    links: [
      { to: "cbt", note: "Therapists use 'chain analysis' to trace how a trigger turns into a thought, a feeling and then a regretted action. The Gita's chain is a 2,000-year-old version." },
      { to: "mindful", note: "Attention research shows that where we put our attention shapes what we crave. Interrupt the chain early, at the 'dwelling' step." }
    ]
  },
  {
    id: "mind", name: "Training the restless mind", sk: "Abhyasa & Vairagya", verse: "6.5, 6.34–6.35",
    adult: "Arjuna says the mind is as hard to hold as the wind. Krishna agrees, and says it is tamed by steady practice and letting go. Lift yourself by yourself; you can be your own friend or your own enemy.",
    kid: "Your mind is like a puppy. It runs everywhere! You don't shout at a puppy. You gently bring it back, again and again, and one day it learns to sit.",
    analogy: "Learning a musical instrument: daily practice, and letting go of the urge to rush.",
    links: [
      { to: "growth", note: "Growth-mindset and self-efficacy research say abilities grow with practice and belief in that growth. 'Lift yourself by yourself' (6.5) says the same." },
      { to: "mindful", note: "Brain studies on meditation suggest attention is trainable, like a muscle. Ancient advice, modern evidence." }
    ]
  },
  {
    id: "gunas", name: "Three qualities of everything", sk: "Gunas", verse: "14.5–14.18",
    adult: "All of nature, including our moods and minds, is woven from three qualities: sattva (clarity, balance), rajas (energy, desire, restlessness) and tamas (heaviness, inertia, confusion). Seeing which one is active helps you choose wisely.",
    kid: "Sattva is like a clear, glowing lamp. Rajas is like a fan spinning super fast. Tamas is like a sleepy, flat battery. We all have all three. Notice which one is in charge today!",
    analogy: "Food, too: fresh fruit (sattva), very spicy fast food (rajas), stale leftovers (tamas). Chapter 17 actually makes this comparison.",
    links: [
      { to: "persona", note: "Like the Greek four humours or the Big Five personality traits, the gunas describe temperament. Unlike them, the gunas also describe nature itself, and they shift moment to moment." },
      { to: "aristotle", note: "Aristotle's golden mean looks for balance between too much and too little. Sattva is not a middle point, but it plays a similar role as the balanced, clear state." }
    ]
  },
  {
    id: "yoga", name: "Skill and balance in action", sk: "Samatvam, Kaushalam", verse: "2.48, 2.50",
    adult: "Yoga is evenness of mind (2.48) and skill in action (2.50). For the Gita, yoga isn't only sitting still; it's acting in the world with balance and excellence.",
    kid: "Yoga isn't just bending your body. It's also doing your homework calmly and carefully, whether it's easy or hard.",
    analogy: "A surgeon who stays calm works better than one who panics.",
    links: [
      { to: "flow", note: "Flow happens when challenge and skill are balanced and the mind is calm and absorbed: a close modern picture of 'skill in action'." },
      { to: "pragmat", note: "Pragmatists judged ideas by how they work in action. The Gita's practical, action-centred yoga fits that test well." }
    ]
  },
  {
    id: "bhakti", name: "Love and offering", sk: "Bhakti", verse: "9.26, 18.66",
    adult: "Even a leaf, a flower, a fruit or water, offered with love, is accepted (9.26). The path of devotion turns ordinary life into an offering and ends in trusting surrender (18.66).",
    kid: "When you make a drawing for someone you love, it doesn't need to be perfect. What matters is the love you put into it.",
    analogy: "A child's wobbly handmade card means more than an expensive one.",
    links: [
      { to: "exist", note: "Kierkegaard's 'leap of faith' and passionate inward commitment are close to bhakti's wholehearted trust, from a Christian thinker." },
      { to: "panenth", note: "Many bhakti traditions see God as both within the world and beyond it. Modern philosophers call this panentheism." }
    ]
  },
  {
    id: "field", name: "The field and its knower", sk: "Kshetra & Kshetrajna", verse: "13.1–13.2",
    adult: "The body (with mind and senses) is the 'field'; the one who knows it is the 'knower of the field'. You can watch your thoughts, so you are not just your thoughts.",
    kid: "You can watch clouds float across the sky. The clouds are your thoughts. You are the sky, big and calm, and the clouds don't hurt the sky.",
    analogy: "A cinema screen shows fire and floods, but the screen never burns or gets wet.",
    links: [
      { to: "phenom", note: "Phenomenology separates what appears from the awareness it appears to. The field/knower split is an old, sharper version." },
      { to: "cbt", note: "Modern 'defusion' techniques (from Acceptance and Commitment Therapy) teach 'I am having the thought that...' rather than 'I am...'. Same move: stepping back into the knower." }
    ]
  },
  {
    id: "equal", name: "Seeing the same in all", sk: "Sama-darshana", verse: "5.18, 6.29",
    adult: "The wise see the same reality in a learned person, a cow, an elephant, a dog and an outcaste (5.18). Equal vision becomes the root of compassion and fairness.",
    kid: "Every living thing has a spark of life inside, the same as you. That's why being kind to a puppy, a beetle and your classmate all matter.",
    analogy: "One sun reflected in many pots of water.",
    links: [
      { to: "spinoza", note: "Spinoza saw all things as expressions of one reality, 'God or Nature'. Equal vision follows naturally from that kind of monism." },
      { to: "util", note: "Modern animal ethics argues that the capacity to suffer, not species, is what counts morally. A different reason, similar circle of concern." },
      { to: "systems", note: "Deep ecology (Arne Naess, who drew on Gandhi and Spinoza) sees humans as one strand of a living whole." }
    ]
  },
  {
    id: "lead", name: "Leading by example", sk: "Lokasangraha", verse: "3.20–3.21",
    adult: "Whatever a great person does, others follow; the standard they set, the world follows. Even the wise keep acting, for the welfare of the world.",
    kid: "Younger kids copy older kids. If you put your plate away, they'll start doing it too. You are a role model already!",
    analogy: "The lead goose sets the direction for the whole flock.",
    links: [
      { to: "aristotle", note: "Aristotle said we become virtuous by imitating virtuous people and practising good acts. Social learning research (Bandura) confirms we learn by watching models." },
      { to: "growth", note: "Bandura's research on modelling shows children copy behaviour they see, especially from people they admire." }
    ]
  }
];

const SCHOOLS = [
  {
    id: "nyaya", name: "Nyaya", group: "Astika (accepts the Vedas)", founder: "Gautama, Nyaya Sutras (c. 2nd century CE)",
    core: "The science of reasoning. How do we know anything? Through four valid means (pramanas): perception, inference, comparison and reliable testimony. Clear thinking leads to freedom from suffering.",
    kid: "Nyaya is like being a detective. 'I see smoke on the hill, so there must be fire.' It teaches you to give good reasons.",
    links: [
      { to: "logic", note: "Nyaya's five-step argument and Aristotle's syllogism are both formal logic. Nyaya's smoke-and-fire example is a textbook case of inference. Indian logicians also debated cases where a true belief is reached by luck, centuries before Gettier made them famous in 1963." },
      { to: "pragmat", note: "Nyaya tests knowledge by whether it leads to successful action, which is a very pragmatist idea." }
    ]
  },
  {
    id: "vaisheshika", name: "Vaisheshika", group: "Astika", founder: "Kanada, Vaisheshika Sutras",
    core: "Everything is made of tiny, eternal, indivisible particles (paramanu) of earth, water, fire and air, combined in pairs and triads. Reality is sorted into categories: substance, quality, action, and more.",
    kid: "Kanada (his name may even mean 'atom-eater'!) said everything is built from tiny pieces too small to see, like Lego bricks of the universe.",
    links: [
      { to: "atomism", note: "Democritus in Greece and Kanada in India both proposed atoms long before modern chemistry. Neither had experimental proof; Dalton (1808) brought the evidence." },
      { to: "logic", note: "Vaisheshika's list of categories is an early ontology, the same project Aristotle took on with his Categories." }
    ]
  },
  {
    id: "samkhya", name: "Samkhya", group: "Astika", founder: "Kapila; Samkhya Karika of Ishvarakrishna (c. 4th–5th century CE)",
    core: "Two basic realities: purusha (pure consciousness, the witness) and prakriti (nature, made of the three gunas). Mind, ego and senses all unfold from nature. Freedom comes from realising you are the witness, not the show.",
    kid: "Imagine watching a video game. The game (prakriti) has all the action and characters. You (purusha) are the one watching. Samkhya says: don't forget you're the player, not the character!",
    links: [
      { to: "descartes", note: "Both are dualisms, but they cut the world in different places. Descartes puts mind with consciousness; Samkhya puts mind on the side of matter, leaving consciousness alone." },
      { to: "process", note: "Samkhya's nature evolves step by step from subtle to gross (parinama), an early picture of a world that unfolds and changes from within." }
    ]
  },
  {
    id: "yogaschool", name: "Yoga (Patanjali)", group: "Astika", founder: "Patanjali, Yoga Sutras (c. 2nd century BCE to 5th century CE)",
    core: "Yoga is the stilling of the movements of the mind (1.2). An eight-limbed path: ethics, self-discipline, posture, breath, withdrawal of senses, concentration, meditation and absorption.",
    kid: "Yoga is a gym for your attention: kindness rules, stretching, breathing, and then practising keeping your mind on one thing.",
    links: [
      { to: "mindful", note: "Modern mindfulness programmes and attention research are close cousins of Patanjali's concentration and meditation steps." },
      { to: "cbt", note: "Patanjali advises cultivating the opposite thought when a harmful one arises (2.33), much like cognitive restructuring in CBT." }
    ]
  },
  {
    id: "mimamsa", name: "Purva Mimamsa", group: "Astika", founder: "Jaimini, Mimamsa Sutras",
    core: "The science of interpreting sacred texts and duty (dharma). Words have real, lasting power; rules for reading commands, exceptions and meanings were worked out in great detail.",
    kid: "Mimamsa is like learning the rules of how to read the rules. What does 'do your homework before playing' really mean? All of it, or just maths?",
    links: [
      { to: "hermen", note: "Mimamsa's careful rules for interpreting texts look like modern hermeneutics and legal interpretation. Its study of commands is an early form of speech-act theory." },
      { to: "witt", note: "Mimamsa and Indian grammarians argued hard about how words connect to meaning, as Wittgenstein and philosophy of language later did." }
    ]
  },
  {
    id: "advaita", name: "Advaita Vedanta", group: "Astika (Vedanta)", founder: "Shankara (c. 8th century CE), building on Gaudapada",
    core: "Not-two: the deepest self (Atman) is the same as ultimate reality (Brahman). The world of many separate things is maya, an appearance we mistake for the full truth, like a rope mistaken for a snake in dim light.",
    kid: "In the dark you see a rope and scream 'Snake!' Turn on the light and it was a rope all along. Advaita says many of our fears are like that snake.",
    links: [
      { to: "spinoza", note: "Spinoza's one infinite substance is one of the closest Western parallels to Brahman." },
      { to: "schop", note: "Schopenhauer read the Upanishads in translation and called them the consolation of his life. His 'world as representation' echoes maya." },
      { to: "kantphen", note: "Kant said we know things only as they appear to us, never as they are in themselves. Advaita goes further and says the thing-in-itself can be realised directly." },
      { to: "plato", note: "Plato's prisoners take shadows for reality; Advaita's seeker takes the rope for a snake. Both stories are about waking up from appearance." },
      { to: "idealism", note: "Idealists like Berkeley and Hegel also saw mind or spirit as basic to reality, though in different ways from Advaita." }
    ]
  },
  {
    id: "vishisht", name: "Vishishtadvaita", group: "Astika (Vedanta)", founder: "Ramanuja (11th–12th century CE)",
    core: "Qualified non-dualism: souls and the world are real and form the 'body' of God, who is their inner self. Unity, but with real differences. Devotion (bhakti) is central.",
    kid: "Your hand and foot are different, but they're both part of you. Ramanuja said we and the world are like parts of God's body.",
    links: [
      { to: "panenth", note: "God includes the world but is more than it: this is very close to what modern philosophers call panentheism." },
      { to: "process", note: "Whitehead's process theology also sees God and world as deeply intertwined while staying distinct." }
    ]
  },
  {
    id: "dvaita", name: "Dvaita", group: "Astika (Vedanta)", founder: "Madhva (13th century CE)",
    core: "Dualism: God, souls and matter are eternally distinct. Souls depend on God completely, and liberation is joyful nearness to God, not merging into God.",
    kid: "A sunflower always turns to the sun. It's not the sun, and never will be, but it is happiest facing it.",
    links: [
      { to: "exist", note: "Like Kierkegaard's picture of the individual standing before God, Dvaita keeps a real, permanent relationship between soul and God." }
    ]
  },
  {
    id: "buddhism", name: "Buddhism", group: "Nastika (does not accept Vedic authority)", founder: "Siddhartha Gautama, the Buddha (c. 5th century BCE)",
    core: "Life involves suffering, caused by craving; it can end, through the Eightfold Path. There is no permanent self (anatta), and everything arises in dependence on other things.",
    kid: "A car is made of wheels, seats and an engine. Take them all apart: where's the 'car'? Buddhists say you are a bit like that, made of parts that keep changing.",
    links: [
      { to: "hume", note: "Hume's bundle theory of the self is strikingly close to the Buddhist no-self teaching." },
      { to: "process", note: "Everything flows (Heraclitus) and the world is made of events, not things (Whitehead): both echo impermanence." },
      { to: "systems", note: "Dependent origination, the idea that everything arises from conditions, resembles systems thinking and ecology." },
      { to: "witt", note: "Nagarjuna's Madhyamaka, which shows that every concept depends on others, is often compared with the later Wittgenstein." },
      { to: "cbt", note: "Mindfulness-based therapies borrow directly from Buddhist meditation." }
    ]
  },
  {
    id: "jainism", name: "Jainism", group: "Nastika", founder: "Mahavira (c. 6th–5th century BCE), 24th Tirthankara",
    core: "Every living being has a soul (jiva). Non-violence (ahimsa) is the highest duty. Truth has many sides (anekantavada), so any single viewpoint captures only part of it.",
    kid: "Six blind people touch an elephant. One feels the trunk ('it's a snake!'), one a leg ('it's a tree!'). They're all partly right. Listen to others' views!",
    links: [
      { to: "persp", note: "Nietzsche's perspectivism and William James' pluralism both say no single viewpoint holds all of truth, like anekantavada." },
      { to: "util", note: "Jain ahimsa extends care to the tiniest creatures. Modern animal ethics widens the moral circle in a similar direction." }
    ]
  },
  {
    id: "charvaka", name: "Charvaka (Lokayata)", group: "Nastika", founder: "Brihaspati (traditional); texts mostly survive through critics",
    core: "Only perception gives real knowledge. There is no soul apart from the body, no afterlife and no karma beyond this life. Enjoy life sensibly while you have it.",
    kid: "Charvakas were the 'prove it!' people. If you can't see it, touch it or test it, they didn't believe it.",
    links: [
      { to: "material", note: "Charvaka is India's ancient materialism and empiricism, comparable to Epicurus, Locke, and modern physicalism." }
    ]
  }
];

const RELIGIONS = [
  {
    id: "judaism", name: "Judaism", origin: "Ancient Israel, c. 2nd–1st millennium BCE",
    shared: "A strong focus on right action and sacred law (halakha has a family resemblance to dharma); a sense of the holy in daily life; centuries of careful commentary on scripture, much like Mimamsa and Vedanta commentaries.",
    diverge: [
      ["Ultimate reality", "One personal God who creates the world and stays distinct from it, rather than a Brahman that is also your deepest self."],
      ["Time", "History moves forward, with a direction and purpose, rather than in vast repeating cycles (yugas, kalpas)."],
      ["After death", "Mainstream teaching focuses on this life and the world to come, not on rebirth. Some Kabbalistic traditions do teach gilgul, a form of reincarnation."],
      ["Path", "Covenant and keeping the commandments within a community, rather than individual liberation from a cycle."]
    ],
    note: "Judaism is diverse, from Orthodox to Reform, and includes mystical streams that come closer to Indian ideas."
  },
  {
    id: "christianity", name: "Christianity", origin: "1st century CE, Roman Judea",
    shared: "Love and devotion to God (close to bhakti); self-giving love; humility; a God who comes close to humanity. Mystics like Meister Eckhart speak of union with God in ways that sound like Advaita.",
    diverge: [
      ["Incarnation", "One unique incarnation, Jesus, rather than repeated avatars who come 'whenever dharma declines' (Gita 4.7–8)."],
      ["Grace vs. karma", "Salvation is mainly a free gift of grace through Christ, rather than earned or worked out through karma over many lives."],
      ["After death", "One life, then resurrection and judgement, rather than rebirth."],
      ["The soul", "The soul is created by God, not eternal and uncreated like the Atman."]
    ],
    note: "Catholic, Orthodox and Protestant views differ a lot, especially on grace and works."
  },
  {
    id: "islam", name: "Islam", origin: "7th century CE, Arabia",
    shared: "'Islam' means surrender to God, close to the Gita's call to surrender (18.66). Sufi mystics like Ibn Arabi spoke of the 'oneness of being' (wahdat al-wujud), and the Mughal prince Dara Shikoh wrote a book on the meeting of Sufism and Vedanta.",
    diverge: [
      ["God", "Strict oneness (tawhid): God has no partners, images or incarnations; Indian traditions often welcome many forms of the divine."],
      ["Revelation", "The Qur'an is the final, word-for-word revelation through the last prophet, Muhammad."],
      ["After death", "One life, then the Day of Judgement, rather than rebirth."],
      ["Time", "Creation has a beginning and an end, rather than endless cycles."]
    ],
    note: "Sunni, Shia and Sufi traditions differ in emphasis, and Sufism is often the bridge in dialogue with Indian thought."
  },
  {
    id: "buddhismr", name: "Buddhism", origin: "c. 5th century BCE, India",
    shared: "Born in India and shares much: karma, rebirth, meditation, liberation (nirvana), non-violence, and the aim of ending suffering.",
    diverge: [
      ["Scripture", "Does not accept the authority of the Vedas."],
      ["Self", "Teaches no permanent self (anatta), against the Atman of the Upanishads and the Gita."],
      ["God", "No creator God is needed for liberation."],
      ["Society", "Opened the monastic path to all, regardless of caste."]
    ],
    note: "Theravada, Mahayana and Vajrayana schools differ widely; some Mahayana ideas (Buddha-nature) come close to Vedantic ones."
  },
  {
    id: "jainismr", name: "Jainism", origin: "Ancient India; Mahavira c. 6th–5th century BCE",
    shared: "Karma, rebirth, liberation (kevala), ahimsa, asceticism and meditation are all shared.",
    diverge: [
      ["Scripture", "Rejects Vedic authority and ritual sacrifice."],
      ["God", "No creator God; perfected souls (Tirthankaras) are revered as guides."],
      ["Karma", "Karma is a fine kind of matter that sticks to the soul, not just a moral law."],
      ["Ethics", "Non-violence is taken to its furthest extent, down to the smallest creatures."]
    ],
    note: "Digambara and Shvetambara are the two main traditions."
  },
  {
    id: "sikhism", name: "Sikhism", origin: "15th century CE, Punjab",
    shared: "Karma, rebirth and liberation (mukti); remembering God's name (naam simran), close to bhakti; the Bhakti and Sant poets are part of its scripture.",
    diverge: [
      ["God", "One formless God (Ik Onkar), with no avatars and no worship of images."],
      ["Society", "Rejects caste distinctions and empty ritual; the langar (free community kitchen) puts everyone on the same floor."],
      ["Path", "Liberation is pursued as a householder living honestly and sharing, rather than by renouncing the world."],
      ["Scripture", "The Guru Granth Sahib is the living Guru."]
    ],
    note: "Sikhism has its own distinct identity and is not a branch of Hinduism or Islam."
  },
  {
    id: "zoroastrianism", name: "Zoroastrianism", origin: "Ancient Iran, c. 1500–1000 BCE (dates debated)",
    shared: "A sibling of the Vedic tradition: the Avesta and the Rigveda share language and ideas. Asha (cosmic truth and order) is a cousin of the Vedic rta. Fire is sacred in both.",
    diverge: [
      ["Ethics", "A sharp moral struggle between good (Ahura Mazda) and evil (Angra Mainyu), where humans choose sides."],
      ["Words flip", "'Deva' means god in Sanskrit but became a word for demon in Avestan, while 'ahura' (asura) went the other way."],
      ["Time", "History moves toward a final renewal of the world, not endless cycles."],
      ["After death", "A judgement at the Chinvat bridge, rather than rebirth."]
    ],
    note: "Today's Parsi community in India keeps this ancient tradition alive."
  },
  {
    id: "chinese", name: "Daoism and Confucianism", origin: "China, c. 6th–4th century BCE",
    shared: "The Dao, a nameless source and flow of all things, resembles Brahman and rta. Wu wei (effortless action) is close to acting without clinging. Confucian ritual and roles echo Mimamsa and svadharma.",
    diverge: [
      ["Goal", "Living in harmony with nature and society, rather than liberation from a cycle of rebirth."],
      ["Self", "Less talk of an eternal soul; more focus on balance, relationships and this life."],
      ["Society", "Confucianism centres on family, respect and good government."],
      ["Influence", "Later met Buddhism from India, giving birth to Chan (Zen)."]
    ],
    note: "Chinese religion often blends Daoist, Confucian and Buddhist practice in one life."
  }
];

// The big comparison grid: rows are questions, columns are traditions.
const COMPARE = {
  cols: ["Gita / Vedanta", "Buddhism", "Stoicism", "Existentialism", "Abrahamic faiths"],
  rows: [
    ["What is the self?", "An eternal witness, one with Brahman (Advaita) or part of God (Ramanuja)", "No fixed self, a changing process", "Reason within us, a spark of the cosmic reason", "No given self; we make ourselves by choosing", "A created soul, made by and accountable to God"],
    ["Why do we suffer?", "Ignorance of our true self, and attachment", "Craving and clinging", "Wrong judgements about what matters", "Life has no built-in meaning, and we feel it", "Separation from God, sin, a broken world"],
    ["What is the way out?", "Selfless action, knowledge, devotion, meditation", "The Eightfold Path", "Virtue and accepting what isn't up to us", "Honest, courageous choice and commitment", "Faith, grace, obedience, love of God and neighbour"],
    ["What happens after death?", "Rebirth until liberation (moksha)", "Rebirth until nirvana", "Return to the cosmos; no personal afterlife for most Stoics", "Mostly nothing beyond this life", "Resurrection or the soul's judgement, then heaven or hell"],
    ["How should I act?", "Do your duty, without craving the results", "With compassion and mindfulness", "With virtue, according to nature", "Authentically, taking responsibility", "Follow God's commands and love"]
  ]
};

const QUIZ = [
  { q: "A cricketer focuses on bowling a great ball, not on the scoreboard. Which Gita idea is that?", a: ["Acting without clinging to results", "The three gunas", "Maya"], c: 0 },
  { q: "You see a rope in the dark and think it's a snake. Which school uses this story?", a: ["Charvaka", "Advaita Vedanta", "Vaisheshika"], c: 1 },
  { q: "Blind people each touch a different part of an elephant. Which idea does this teach?", a: ["Many-sided truth (Jainism)", "Atoms (Vaisheshika)", "Surrender (Bhakti)"], c: 0 },
  { q: "Kanada said everything is made of tiny pieces. Which Greek thinker had a similar idea?", a: ["Plato", "Democritus", "Marcus Aurelius"], c: 1 },
  { q: "An actor changes costumes but stays the same person. What does the Gita compare this to?", a: ["The body changing, the self staying (Atman)", "Leading by example", "Logic"], c: 0 },
  { q: "Which Western school also splits life into 'up to me' and 'not up to me'?", a: ["Existentialism", "Stoicism", "Materialism"], c: 1 },
  { q: "A puppy keeps running off, and you gently bring it back. What is this like?", a: ["Training the mind with practice", "Svadharma", "Rebirth"], c: 0 },
  { q: "Which school said 'If I can't see it, I won't believe it'?", a: ["Nyaya", "Dvaita", "Charvaka"], c: 2 }
];
