// All content for the site lives here, so it is easy to edit or extend.
// Gita verse numbers follow the common 18-chapter, 700-verse numbering.
// Every bridge has: same (where the ideas agree) and differ (where they clearly part ways).

const MODERN = {
  // Greece and Rome
  stoic:     { name: "Stoicism", who: "Epictetus, Seneca, Marcus Aurelius", era: "c. 300 BCE – 180 CE", region: "Greece & Rome" },
  aristotle: { name: "Aristotle's virtue and purpose", who: "Aristotle", era: "c. 350 BCE", region: "Greece" },
  plato:     { name: "Plato's cave", who: "Plato", era: "c. 375 BCE", region: "Greece" },
  platosoul: { name: "Plato & Pythagoras on the immortal soul", who: "Pythagoras, Plato (Phaedo, Myth of Er)", era: "c. 530–375 BCE", region: "Greece" },
  logos:     { name: "Heraclitus' Logos", who: "Heraclitus", era: "c. 500 BCE", region: "Greece" },
  socrates:  { name: "Socratic not-knowing", who: "Socrates (via Plato's Apology)", era: "399 BCE", region: "Greece" },
  // Wider world
  maat:      { name: "Ma'at (cosmic order)", who: "Ancient Egyptian religion", era: "c. 2500 BCE onward", region: "Egypt" },
  asha:      { name: "Asha (truth and order)", who: "Zarathustra, the Avesta", era: "c. 1500–1000 BCE", region: "Iran" },
  dao:       { name: "The Dao and yin–yang", who: "Laozi, Zhuangzi", era: "c. 4th century BCE", region: "China" },
  confucius: { name: "Confucian example and family duty", who: "Confucius, Mencius", era: "c. 500 BCE", region: "China" },
  ubuntu:    { name: "Ubuntu", who: "Southern African philosophy", era: "traditional; Tutu, Ramose today", region: "Africa" },
  indig:     { name: "Indigenous gratitude and kinship with nature", who: "Haudenosaunee Thanksgiving Address, Aboriginal Country", era: "traditional to today", region: "Americas & Australia" },
  sufi:      { name: "Sufi love mysticism", who: "Rumi, Ibn Arabi", era: "1200s", region: "Persia & Anatolia" },
  apophatic: { name: "Negative theology", who: "Pseudo-Dionysius, Maimonides", era: "c. 500; 1190", region: "Christian & Jewish" },
  // Modern West
  kant:      { name: "Kant's ethics of duty", who: "Immanuel Kant", era: "1785", region: "Germany" },
  kantphen:  { name: "Appearance vs. thing-in-itself", who: "Immanuel Kant", era: "1781", region: "Germany" },
  exist:     { name: "Existentialism", who: "Kierkegaard, Sartre, Camus", era: "1840s – 1950s", region: "Europe" },
  spinoza:   { name: "Spinoza's one substance", who: "Baruch Spinoza", era: "1677", region: "Netherlands" },
  schop:     { name: "Schopenhauer", who: "Arthur Schopenhauer", era: "1818", region: "Germany" },
  idealism:  { name: "Idealism", who: "Berkeley, Hegel", era: "1710 – 1830", region: "Europe" },
  phenom:    { name: "Phenomenology", who: "Husserl, Merleau-Ponty", era: "1900s", region: "Europe" },
  hume:      { name: "Hume's bundle self", who: "David Hume", era: "1739", region: "Scotland" },
  process:   { name: "Process philosophy", who: "Heraclitus, Whitehead", era: "c. 500 BCE; 1929", region: "Greece & England" },
  witt:      { name: "Wittgenstein and language", who: "Ludwig Wittgenstein", era: "1921 – 1953", region: "Austria & England" },
  logic:     { name: "Logic and theory of knowledge", who: "Aristotle, Frege, Gettier", era: "ancient to 1963", region: "Europe & US" },
  atomism:   { name: "Atomism and modern chemistry", who: "Democritus, Dalton", era: "c. 400 BCE; 1808", region: "Greece & England" },
  descartes: { name: "Mind–matter dualism", who: "René Descartes", era: "1641", region: "France" },
  hermen:    { name: "Interpretation and speech acts", who: "Gadamer, J. L. Austin", era: "1960s", region: "Germany & England" },
  persp:     { name: "Perspectivism and pluralism", who: "Nietzsche, William James", era: "1880s – 1900s", region: "Germany & US" },
  hick:      { name: "Religious pluralism", who: "John Hick", era: "1989", region: "England" },
  material:  { name: "Materialism and empiricism", who: "Epicurus, Locke, today's physicalists", era: "ancient to today", region: "Greece & England" },
  util:      { name: "Animal ethics", who: "Peter Singer, Tom Regan", era: "1975 onward", region: "Australia & US" },
  systems:   { name: "Systems thinking and deep ecology", who: "Bertalanffy, Arne Naess", era: "1950s – 1970s", region: "Austria & Norway" },
  cosmology: { name: "Modern cosmology", who: "Lemaître, Hawking", era: "1927 onward", region: "worldwide" },
  intergen:  { name: "Duties across generations", who: "Edmund Burke, climate ethics", era: "1790; today", region: "England & worldwide" },
  pragmat:   { name: "Pragmatism", who: "William James, John Dewey", era: "1890s – 1930s", region: "US" },
  // Psychology and science
  flow:      { name: "Flow psychology", who: "Mihaly Csikszentmihalyi", era: "1990", region: "US" },
  cbt:       { name: "CBT, DBT and ACT therapies", who: "Aaron Beck, Marsha Linehan, Steven Hayes", era: "1960s – 1990s", region: "US" },
  mindful:   { name: "Mindfulness and attention science", who: "Jon Kabat-Zinn, attention research", era: "1979 onward", region: "US & worldwide" },
  persona:   { name: "Temperament and personality", who: "Galen's humours, the Big Five", era: "ancient; 1980s", region: "Greece & US" },
  growth:    { name: "Growth mindset and social learning", who: "Carol Dweck, Albert Bandura", era: "1977 – 2006", region: "US" },
  maslow:    { name: "Maslow's hierarchy of needs", who: "Abraham Maslow", era: "1943", region: "US" },
  sleepsci:  { name: "Science of consciousness and sleep", who: "sleep and consciousness research", era: "1950s onward", region: "worldwide" },
  panenth:   { name: "Panentheism", who: "Krause, Hartshorne", era: "1800s – 1900s", region: "Germany & US" }
};

// ---------------- Ideas from the Vedas and Upanishads ----------------
const VEDA = [
  {
    id: "rta", name: "Cosmic order", sk: "Ṛta", src: "Rigveda (e.g. 4.23, 10.190)",
    adult: "Rta is the order that keeps the sun rising, the seasons turning and rivers flowing, and it is also the moral order that keeps people truthful. Later, the word dharma largely took over its role.",
    kid: "The sun comes up every morning, and the rain feeds the plants. The Vedas say there's a big rule-book of nature called rta. When we're honest and fair, we're helping keep it in balance.",
    analogy: "An orchestra keeping time: every player matters, and one player going wild spoils the music.",
    deep: [
      "In the Rigveda, the gods Varuna and Mitra guard rta. Breaking a promise or telling a lie isn't just rude; it disturbs the same order that keeps the stars in their tracks. Nature, ritual and ethics are one fabric.",
      "This 'one fabric' idea is why Indian thought rarely separates ecology from ethics. Over time, rta's role passed to dharma (duty, right order) and to karma (actions have consequences that come back)."
    ],
    then: "A Vedic priest's hymn at dawn treated the sunrise as the order of rta made visible, and asked the gods to keep it.",
    now: "Climate scientists talk about 'tipping points' in Earth's systems. Disturb the order too much and it pushes back. That's rta in the language of science.",
    links: [
      { to: "maat", same: "Egypt's Ma'at is the closest twin: one principle for cosmic order, truth and justice. Kings ruled 'by Ma'at', and the dead had their heart weighed against Ma'at's feather.", differ: "Ma'at is personified as a goddess and tied to the pharaoh's rule; rta is guarded by gods but isn't one of them, and it isn't linked to a single ruler." },
      { to: "asha", same: "Zoroastrian asha comes from the same root as rta; the two words are siblings from shared Indo-Iranian ancestors. Both mean truth and right order.", differ: "Zoroastrianism sets asha against druj (the lie) in a sharp war between good and evil. Vedic thought has no single evil enemy of rta." },
      { to: "logos", same: "Heraclitus' Logos is the hidden rational order that runs through all change, just as rta runs through the seasons.", differ: "Logos is something you grasp by reason; rta is upheld by ritual, truth-telling and the gods as well as by understanding." },
      { to: "dao", same: "The Dao is the natural way all things follow. Like rta, it covers both nature and how people should live.", differ: "The Dao is followed by not forcing (wu wei), with little ritual; Vedic religion upholds rta through elaborate ritual and sacrifice." },
      { to: "systems", same: "Ecology and systems thinking see the world as linked feedback loops where every part affects the whole.", differ: "Systems science describes how things work without saying how we ought to act; rta is both a description and a moral command." }
    ]
  },
  {
    id: "ekam", name: "One truth, many names", sk: "Ekam sat viprā bahudhā vadanti", src: "Rigveda 1.164.46",
    adult: "'Truth is one; the wise call it by many names.' Indra, Agni, Mitra and Varuna may be different faces of one reality. This verse became the classic Indian basis for tolerance.",
    kid: "Your mum might be called 'Mum' by you, 'Doctor' at work and her own name by friends. Same person, many names! The Vedas say God, or truth, is a bit like that.",
    analogy: "Many paths climb the same mountain.",
    deep: [
      "The verse sits in a long, riddling hymn and was probably about the many gods of the Vedic pantheon. Later thinkers, especially Vivekananda and Gandhi, read it as a principle: different religions can be different routes to one truth.",
      "That reading is powerful, but it's worth knowing its limits. Some traditions don't accept that all paths lead to the same goal, and respecting them means not forcing them into 'it's all the same'."
    ],
    then: "Emperor Ashoka (3rd century BCE) carved a rock edict saying that whoever honours their own sect while condemning others' harms their own sect.",
    now: "Interfaith gatherings, and the Parliament of the World's Religions (first held in Chicago in 1893, where Vivekananda spoke), still rest on this attitude.",
    links: [
      { to: "hick", same: "John Hick argued the great religions are different human responses to one ultimate Reality, much like 'one truth, many names'.", differ: "Hick was a Christian philosopher responding to modern religious diversity; the Vedic verse comes from inside one tradition naming its own gods. Critics say both can overlook real disagreements." },
      { to: "persp", same: "Perspectivism and pluralism say no single viewpoint holds the whole truth.", differ: "Nietzsche doubted there is one truth at all. The Vedic verse is sure there is one truth; only the names differ." },
      { to: "sufi", same: "Ibn Arabi wrote that his heart could take on every form, 'a pasture for gazelles and a convent for monks', a famous Sufi image of one Real seen in many faiths.", differ: "Sufism stays inside Islam, with the Qur'an and the Prophet at its centre; the Vedic verse has no single founder or book that comes first." }
    ]
  },
  {
    id: "nasadiya", name: "The hymn that admits it doesn't know", sk: "Nāsadīya Sūkta", src: "Rigveda 10.129",
    adult: "The creation hymn asks what existed before existence and ends: perhaps the one who oversees it all knows, or perhaps even he does not know. It's one of the oldest texts to make humble doubt part of the sacred.",
    kid: "This very old poem asks, 'How did everything begin?' And then it says, 'Maybe even the one in the highest heaven doesn't know!' It's okay to say 'I'm not sure' about big questions.",
    analogy: "A great scientist saying 'we don't know yet' at the edge of a discovery.",
    deep: [
      "Most ancient creation stories describe the beginning with confidence. The Nasadiya Sukta describes a time 'neither non-being nor being', darkness hidden by darkness, and desire as the first seed of mind, and then it questions itself.",
      "That makes doubt and wonder a respected part of Indian thought from the start, and it helps explain why so many later schools, from Nyaya to Buddhism, argued openly about the basics."
    ],
    then: "Vedic poets in the Punjab, around 1100 BCE, chanted this hymn as part of their sacred collection, doubt and all.",
    now: "Cosmologists can trace the universe back to the Big Bang but still debate what, if anything, came 'before'. Carl Sagan quoted the hymn in his TV series Cosmos.",
    links: [
      { to: "cosmology", same: "Both treat the origin of the universe as an open question at the edge of what we can know.", differ: "Cosmology uses measurement and mathematics; the hymn uses poetry and intuition. Science doesn't ask 'who' oversees the world." },
      { to: "socrates", same: "Socrates was called wise because he knew that he did not know. The hymn shows the same honesty about the deepest questions.", differ: "Socrates questioned people to expose false certainty in ethics; the hymn turns doubt on cosmic origins and even on the gods." }
    ]
  },
  {
    id: "yajna", name: "Giving back to keep the world turning", sk: "Yajña", src: "Rigveda; Gita 3.10–3.16",
    adult: "Yajna (sacrifice, offering) was the centre of Vedic religion. The Gita widens it into a cycle: beings live on food, food comes from rain, rain from offering, and offering from action. Whoever only takes and never gives back is 'a thief' (3.12).",
    kid: "Plants give us food, we take care of plants, the rain helps them grow. Yajna means giving back. If you only take and never give, the circle breaks.",
    analogy: "A potluck dinner: everyone brings something and everyone eats.",
    deep: [
      "Early yajna was literal: offerings poured into fire, with exact chants, to sustain the gods who sustain the world. The Upanishads and the Gita turned this inward: work, study, self-control and even breathing can be offerings.",
      "The ethical heart is reciprocity. The world is a web of give-and-take, and a good life puts back at least as much as it takes."
    ],
    then: "The Agnihotra, a twice-daily milk offering into fire at sunrise and sunset, is still performed by some traditional families.",
    now: "Volunteering, paying it forward, and 'leave the campsite cleaner than you found it' are everyday yajna.",
    links: [
      { to: "indig", same: "The Haudenosaunee Thanksgiving Address greets and thanks the earth, waters, plants, animals, winds and sun before any gathering, as a living expression of give-and-take with nature.", differ: "It is gratitude spoken to nature as kin, with no fire ritual and no priesthood. Vedic yajna had specialist priests and precise rules." },
      { to: "ubuntu", same: "Ubuntu, 'a person is a person through other persons', also says we exist through giving and receiving.", differ: "Ubuntu is about the human community; yajna also includes gods, nature and the cosmos." },
      { to: "intergen", same: "Both see life as a chain of giving that must be kept going.", differ: "Modern ethics argues from fairness between people; yajna argues from a sacred cosmic cycle." }
    ]
  },
  {
    id: "rna", name: "Three debts we are born with", sk: "Ṛṇa-traya", src: "Taittiriya Samhita 6.3.10.5; Shatapatha Brahmana",
    adult: "We are born owing debts: to the gods (repaid by worship and care of the world), to the sages (repaid by learning and teaching) and to the ancestors (repaid by raising and caring for the next generation). Some texts add a fourth, to all humans, repaid by hospitality.",
    kid: "Someone taught you to read, someone cooked for you, and someone planted the trees you climb. We 'owe' them, so we say thank you by learning, helping and being kind.",
    analogy: "A library book: you enjoy it, then return it in good shape for the next reader.",
    deep: [
      "The debt idea turns gratitude into a life plan: study when young (repaying teachers), build a family and a livelihood (repaying ancestors) and serve the wider world (repaying the gods and humanity).",
      "It's a strong reply to the modern habit of seeing ourselves as self-made. Nobody is. We stand on what others gave, and adulthood means passing it on."
    ],
    then: "Teachers were honoured with guru-dakshina, a gift from the student at the end of study, and ancestors with yearly shraddha rites.",
    now: "Teachers' Day (5 September in India), caring for ageing parents, mentoring juniors and climate action for our grandchildren are all ways of repaying rna.",
    links: [
      { to: "confucius", same: "Confucian filial piety (xiao) says our first duty is to honour parents and ancestors and to continue the family's good name.", differ: "Confucianism builds society on family roles and rituals of respect; the Vedic debts also reach out to gods, sages and all beings." },
      { to: "intergen", same: "Edmund Burke called society a partnership between the dead, the living and the unborn. Climate ethics today asks what we owe future generations.", differ: "Burke argued for political caution, and climate ethics argues from justice; rna is a sacred, personal duty built into each life." },
      { to: "ubuntu", same: "Ubuntu sees each person as woven from relationships, so owing others is natural, not a burden.", differ: "Ubuntu stresses the living community; rna gives special weight to ancestors, teachers and the gods." }
    ]
  },
  {
    id: "neti", name: "Not this, not this", sk: "Neti neti", src: "Brihadaranyaka Upanishad 2.3.6",
    adult: "The deepest reality can't be pinned down by any description. You come close to it by denying every label: not this, not this. Words point; they don't capture.",
    kid: "Try to describe the taste of mango to someone who's never had one. 'It's not like apple, not like orange...' Some things you just have to taste for yourself.",
    analogy: "A finger pointing at the moon is not the moon.",
    deep: [
      "The sage Yajnavalkya uses neti neti because Brahman is the knower behind all knowing, so it can never become an object in front of you. Every description puts it in a box, and every box is wrong.",
      "This 'way of negation' later shaped Advaita Vedanta and has close cousins in Buddhist emptiness, Daoist wordlessness and Christian and Jewish mysticism."
    ],
    then: "Upanishadic teachers led students by questions and denials rather than lectures.",
    now: "Meditation teachers say 'notice the thought, and notice that you are not the thought.' Even science writers admit that language struggles with quantum reality.",
    links: [
      { to: "apophatic", same: "Negative theology says God is beyond every name we can give, so we speak truly only by saying what God is not.", differ: "Christian and Jewish negative theology still rests on a personal Creator revealed in scripture; neti neti points to Brahman, which is your own deepest self." },
      { to: "dao", same: "'The Dao that can be spoken of is not the eternal Dao': the first line of the Dao De Jing makes the same point.", differ: "The Dao is a natural way to flow with; Brahman is pure consciousness-being to be realised. Daoism is not about escaping rebirth." },
      { to: "witt", same: "Wittgenstein ended his first book with 'Whereof one cannot speak, thereof one must be silent.'", differ: "Wittgenstein was setting limits on logic and language, not pointing toward a spiritual reality, though he admitted that 'the mystical' exists." }
    ]
  },
  {
    id: "states", name: "Four states of awareness", sk: "Jāgrat, Svapna, Suṣupti, Turīya", src: "Mandukya Upanishad",
    adult: "We move every day through waking, dreaming and dreamless sleep. The Mandukya Upanishad says there's a fourth, turiya: the pure awareness that is present in all three, unchanged.",
    kid: "Every night you dream, and in deep sleep you don't even know you exist! But in the morning you say 'I slept well.' Who was there to notice? The Upanishad says that's the real you.",
    analogy: "The same screen shows a comedy, a horror film and a blank pause.",
    deep: [
      "Using everyday sleep as evidence is clever. In deep sleep there are no thoughts or objects, yet we later recall restfulness, so something was present. That 'something' is turiya, consciousness itself.",
      "The Upanishad links the states to the syllable Om: A (waking), U (dreaming), M (deep sleep) and the silence after, turiya."
    ],
    then: "Teachers asked students to study their own sleep and dreams as a laboratory of the self.",
    now: "Sleep scientists map the stages of sleep (light, deep and REM) with brain scans, and researchers study 'minimal phenomenal experience' in meditators who report awareness without content.",
    links: [
      { to: "sleepsci", same: "Both study waking, dreaming and deep sleep as distinct states of the mind.", differ: "Science measures brains and asks how consciousness arises from them; the Upanishad says consciousness is basic, and brains and states appear within it." },
      { to: "dao", same: "Zhuangzi dreamt he was a butterfly and then wondered whether he was a butterfly dreaming he was Zhuangzi: a playful look at waking and dreaming.", differ: "Zhuangzi uses the dream to loosen fixed ideas and enjoy change; the Upanishad uses it to point to a changeless witness." },
      { to: "phenom", same: "Phenomenology studies experience from the inside, as the Upanishad does with sleep.", differ: "Most phenomenologists don't claim a fourth, contentless awareness." }
    ]
  },
  {
    id: "purushartha", name: "Four aims of a good life", sk: "Puruṣārtha", src: "Dharmashastras, Mahabharata, Kamasutra",
    adult: "A full human life pursues four aims: dharma (right living), artha (wealth and security), kama (pleasure, love, beauty) and moksha (spiritual freedom). Money and pleasure aren't sins; they are good when guided by dharma.",
    kid: "You need to be good (dharma), have what you need like food and a home (artha), have fun and love (kama), and keep growing to be free and peaceful inside (moksha). All four matter!",
    analogy: "A table with four legs: take one away and it wobbles.",
    deep: [
      "This scheme is surprisingly balanced. Ancient India produced a treatise on statecraft and economics (the Arthashastra) and one on love and pleasure (the Kamasutra), as well as texts on duty and liberation, because all four aims count.",
      "Dharma is the frame: earn, but honestly; enjoy, but without harming. Moksha is the horizon that keeps the other three from becoming the whole story."
    ],
    then: "The four stages of life (student, householder, forest-dweller, renunciant) gave each aim its season.",
    now: "Work–life balance, financial wellbeing, healthy relationships and 'finding meaning' map onto artha, kama, dharma and moksha. Many people plan retirement as a time to give back and go deeper.",
    links: [
      { to: "aristotle", same: "Aristotle's good life (eudaimonia) also needs virtue, enough wealth, friendship and pleasure in the right measure.", differ: "Aristotle's highest aim is contemplation within this life and the city; moksha is release from the whole cycle of birth and death." },
      { to: "maslow", same: "Maslow ranked needs from survival up to 'self-actualisation' and later 'self-transcendence', a ladder like artha → kama → dharma → moksha.", differ: "Maslow's list is psychological and starts from basic needs; the purusharthas put dharma (ethics) first as the frame for everything." }
    ]
  }
];

// ---------------- Ideas from the Bhagavad Gita ----------------
const GITA = [
  {
    id: "karma", name: "Act without clinging to results", sk: "Niṣkāma Karma", src: "Gita 2.47, 3.8, 3.19",
    adult: "You have a right to your action, but never to its fruits (2.47). Do the work fully and well, and drop the anxious grip on outcomes. This is not passivity: Krishna's whole point is that Arjuna must act.",
    kid: "Imagine you're a cricketer. Your job is to bowl your best ball. Whether the batter hits a six is not fully up to you. Bowl well, then bowl the next one.",
    analogy: "A farmer plants and waters but cannot command the rain.",
    deep: [
      "Arjuna wants to drop his bow and walk away, because he thinks the only way to avoid bad results is to do nothing. Krishna says inaction is impossible (even keeping your body alive is action, 3.8) and that the problem is not action but attachment: acting from craving for a result or fear of it.",
      "So the Gita splits every act into two parts: the effort, which is yours, and the outcome, which depends on many forces. Give the first everything, hand the second over, and offer the whole to something larger than yourself. Freedom from anxiety is a side-effect, not the goal."
    ],
    then: "Arjuna, on the field at Kurukshetra, must fight a war against his own relatives without hatred and without a hunger for the throne.",
    now: "A student who studies sincerely without obsessing over rank often does better and stays sane. Athletes call this 'process over outcome'. A doctor does everything right even though some patients won't recover.",
    links: [
      { to: "stoic", same: "Epictetus opens his Handbook with 'Some things are within our power, others are not.' Both say: put your effort into your own choices and make peace with outcomes you don't control.", differ: "For the Stoics, virtue is the only real good and the universe is ruled by impersonal reason; there is no offering of action to a loving God and no goal of liberation from rebirth. The Gita adds bhakti (devotion) and moksha." },
      { to: "kant", same: "Kant says an act has moral worth only when done from duty, not for reward. The Gita also refuses to make rewards the reason for acting.", differ: "Kant's duty comes from reason and is the same for every rational person (the categorical imperative). The Gita's duty depends on your role and nature (svadharma), and it does care about results for the world (lokasangraha, 3.20)." },
      { to: "flow", same: "Flow research finds people do their best work when absorbed in the task itself rather than watching the scoreboard, just as nishkama karma would predict.", differ: "Flow is a psychological state with no moral compass: a thief can be in flow. The Gita insists the action must also be right (dharma) and offered, not just absorbing." }
    ]
  },
  {
    id: "dharma", name: "Your own path", sk: "Svadharma", src: "Gita 3.35, 18.47",
    adult: "Better your own duty done imperfectly than another's done perfectly (3.35). Each person has a calling that fits their nature (svabhava) and situation. Living someone else's path, however impressive, creates inner conflict.",
    kid: "A fish trying to climb a tree will feel bad. A fish swimming feels great. Find what you're made to do, and practise it.",
    analogy: "Every instrument in an orchestra matters. A violin playing the drum part makes worse music.",
    deep: [
      "Arjuna is tempted to become a beggar-monk, which sounds holy but isn't his calling; he's a protector. Krishna's answer is that holiness isn't one job description. Your path is where your nature, your skills and the world's need meet.",
      "In history, svadharma was often read as caste duty fixed by birth, and reformers like Gandhi, Ambedkar and Narayana Guru argued strongly about that. Many modern readers take it as nature and aptitude, not birth, a reading the Gita's own emphasis on qualities and actions (4.13) supports."
    ],
    then: "A warrior's duty was to defend; a teacher's was to teach; a householder's was to support family and guests.",
    now: "Choosing a career that fits you rather than one that impresses relatives; parents noticing what a child loves instead of forcing a 'safe' path.",
    links: [
      { to: "aristotle", same: "Aristotle says each thing's good lies in doing its own function (ergon) well. Both tie the good life to living out your nature with excellence.", differ: "Aristotle's function is the same for all humans: reason. The Gita's svadharma is individual and differs from person to person. And Aristotle's goal is happiness in this life, not liberation." },
      { to: "exist", same: "Existentialists say you must own your choices instead of following 'the crowd' (Heidegger's 'das Man'), which is like the warning against living another's dharma.", differ: "Sartre says there is no given human nature: 'existence precedes essence', so you invent yourself. The Gita says you have a real nature, shaped by the gunas and past karma, and wisdom means discovering it, not inventing it." },
      { to: "confucius", same: "Confucius' 'rectification of names' says each person should fully live their role, so a ruler rules and a son behaves as a son.", differ: "Confucian roles are mainly family and social; svadharma also includes inner nature and a spiritual goal." }
    ]
  },
  {
    id: "atman", name: "The self that does not die", sk: "Ātman", src: "Gita 2.13, 2.20, 2.22",
    adult: "The true self is never born and never dies (2.20). Bodies change the way we change clothes (2.22). Grief and fear lose their grip when you see yourself as more than a passing body and personality.",
    kid: "An actor plays a king in one play and a farmer in the next. The costumes change, but it's the same actor underneath.",
    analogy: "Light passing through different coloured glass looks different, but it is the same light.",
    deep: [
      "Krishna's first teaching is about death, because Arjuna's despair is grief for those who will die. The argument starts from experience: you were a child, then a youth, and you'll be old, yet 'you' continue (2.13). If the self survives those changes, why not the change called death?",
      "The Gita treats the atman as pure awareness, untouched by weapons, fire or water (2.23). Thoughts, emotions and personality belong to nature (prakriti), not to the self. That's a bigger claim than 'the soul is the mind'."
    ],
    then: "Funeral rites and the Garuda Purana taught that the soul journeys on, and families were consoled by Gita 2.22.",
    now: "Hospice workers and grief counsellors in India often read chapter 2 to families. Even non-religious people find comfort in 'I am more than my worst day or my body's illness'.",
    links: [
      { to: "platosoul", same: "Pythagoras and Plato taught that the soul is immortal and is reborn in new bodies. Plato's Myth of Er even has souls choosing their next lives. That's very close to Gita 2.22.", differ: "For Plato the soul is reason, and it longs for the eternal Forms; for the Gita the self is pure awareness, beyond reason, and liberation ends rebirth altogether." },
      { to: "descartes", same: "Descartes also says the self is more certain than the body ('I think, therefore I am').", differ: "For Descartes the thinking mind is the self. For the Gita, thinking belongs to nature (prakriti); the self is the silent witness behind thought. Descartes' souls are many and created by God; in Advaita the self is ultimately one." },
      { to: "hume", same: "Hume also looked inward to find the self, using the same method of introspection.", differ: "He found only a bundle of perceptions and no lasting self. That's much closer to Buddhist anatta, and a sharp contrast with the Gita." }
    ]
  },
  {
    id: "sthita", name: "Steady wisdom", sk: "Sthitaprajña", src: "Gita 2.14, 2.54–2.72",
    adult: "The wise are not shaken by pleasure or pain, praise or blame. Like a tortoise drawing in its limbs, they withdraw the senses when needed (2.58). Sensations come and go, so endure them (2.14). Steadiness is a skill that grows.",
    kid: "Think of a lake. When it's windy you can't see the bottom. When the water is still, everything is clear. Calm minds see clearly too.",
    analogy: "The ocean stays full and calm even as rivers keep pouring in (2.70).",
    deep: [
      "Arjuna asks a practical question: how does a steady person talk, sit and walk (2.54)? Krishna's portrait is of someone who still feels, but whose centre isn't owned by feelings, and who enjoys without craving and suffers without collapsing.",
      "This isn't coldness. Later chapters describe the same person as friendly and compassionate to all (12.13). Calm is the ground that makes real kindness possible."
    ],
    then: "Sages like Janaka, a king who ruled well while staying inwardly free, were the Gita's models.",
    now: "A pilot who stays calm in an emergency; a parent who doesn't explode at a toddler's tantrum; managers trained in 'emotional regulation'.",
    links: [
      { to: "stoic", same: "The Stoic sage aims for apatheia, freedom from being dragged around by passions. Marcus Aurelius' 'inner citadel' is a cousin of the steady-minded sage.", differ: "Stoics say passions are false judgements to be corrected by reason. The Gita roots them in desire and the gunas, and adds devotion and meditation as remedies, not just reasoning." },
      { to: "cbt", same: "CBT grew partly from Stoic ideas: what upsets us is not events but our judgements about them. Both train you to change your reaction.", differ: "Therapy aims at mental health and coping; the Gita aims at freedom of the self, and a steady mind is a step, not the finish line." },
      { to: "mindful", same: "Mindfulness training teaches you to notice feelings without being swept away, which is the practical skill behind 2.58.", differ: "Modern mindfulness is often secular and used for stress relief or performance; the Gita sets it within ethics and devotion." }
    ]
  },
  {
    id: "chain", name: "How a thought becomes a fall", sk: "Dhyāyato viṣayān", src: "Gita 2.62–2.63",
    adult: "Dwelling on objects breeds attachment; attachment breeds desire; blocked desire breeds anger; anger breeds delusion; delusion confuses memory; that destroys judgement, and with judgement gone one is lost. It's one of the earliest maps of how emotions escalate.",
    kid: "You keep looking at your friend's new toy. Then you really want it. Then you get cross when you can't have it. Then you say something mean. It all started with just looking and looking.",
    analogy: "A small spark in dry grass becomes a forest fire.",
    deep: [
      "The genius of these two verses is that they put the cause early. We usually blame the angry outburst, but the Gita says the fire started with what we let our attention dwell on, long before.",
      "That makes the solution practical: guard your attention, notice the first link, and the rest of the chain never forms. That's why the next verses praise the person who moves among objects with the senses under control (2.64)."
    ],
    then: "Duryodhana, in the Mahabharata, broods on the Pandavas' wealth until envy turns into a plot and then into war.",
    now: "Endless scrolling past others' holidays leads to comparison, then wanting, then resentment. Online outrage often escalates in exactly these steps.",
    links: [
      { to: "cbt", same: "Dialectical behaviour therapy (DBT) uses 'chain analysis' to trace how a trigger becomes a thought, then a feeling, then a regretted action, and to break the chain early. That's 2.62–63 in clinical form.", differ: "Therapy chains are personal and mapped with a therapist, aiming at healthier behaviour. The Gita's chain is universal and ends in spiritual ruin, and its cure includes devotion and self-knowledge." },
      { to: "mindful", same: "Attention research shows that what we repeatedly attend to shapes what we crave. Both say: catch it at the 'dwelling' step.", differ: "Science describes the mechanism neutrally; the Gita calls attachment the root of bondage." }
    ]
  },
  {
    id: "mind", name: "Training the restless mind", sk: "Abhyāsa & Vairāgya", src: "Gita 6.5, 6.34–6.35",
    adult: "Arjuna says the mind is as hard to hold as the wind (6.34). Krishna agrees, and says it's tamed by steady practice (abhyasa) and letting go (vairagya). Lift yourself by yourself; you can be your own friend or your own enemy (6.5).",
    kid: "Your mind is like a puppy. It runs everywhere! You don't shout at a puppy. You gently bring it back, again and again, and one day it learns to sit.",
    analogy: "Learning a musical instrument: daily practice, and letting go of the urge to rush.",
    deep: [
      "What's refreshing is that Krishna doesn't deny the difficulty. He says Arjuna is right: the mind is restless. The answer isn't willpower in one heroic moment but repetition over time, plus dropping the hooks that keep pulling the mind away.",
      "Verse 6.5 is a charter of self-responsibility: no one can lift you but you. Yet 6.16–17 also warns against extremes: yoga isn't for someone who eats too much or too little, or sleeps too much or too little."
    ],
    then: "Students in gurukulas practised daily recitation, memorisation and meditation, small steps repeated for years.",
    now: "Habit apps, 'don't break the streak' calendars and the science of habit formation all agree: tiny daily practice beats occasional bursts.",
    links: [
      { to: "growth", same: "Growth-mindset and self-efficacy research say abilities grow with practice and with belief in that growth: 'lift yourself by yourself'.", differ: "Psychology aims at achievement and wellbeing; the Gita aims at a mind still enough to know the self." },
      { to: "pragmat", same: "William James' famous chapter on habit (1890) says we become what we repeatedly do, so make your nervous system your ally.", differ: "James explained habit through the nervous system; the Gita talks about samskaras (impressions) that may even carry over between lives." },
      { to: "mindful", same: "Brain studies on meditation suggest attention can be trained like a muscle.", differ: "Lab meditation is measured in minutes; the Gita sees practice as a lifelong spiritual discipline." }
    ]
  },
  {
    id: "gunas", name: "Three qualities of everything", sk: "Guṇas", src: "Gita 14.5–14.18, 17.8–17.10",
    adult: "All of nature, our moods and minds included, is woven from three qualities: sattva (clarity, balance), rajas (energy, desire, restlessness) and tamas (heaviness, inertia, confusion). Seeing which one is active helps you choose wisely.",
    kid: "Sattva is like a clear, glowing lamp. Rajas is like a fan spinning super fast. Tamas is like a sleepy, flat battery. We all have all three. Notice which one is in charge today!",
    analogy: "Food too: fresh fruit (sattva), very spicy fast food (rajas), stale leftovers (tamas). Chapter 17 actually makes this comparison.",
    deep: [
      "The gunas come from Samkhya, and the Gita uses them everywhere: to classify food (ch. 17), charity, knowledge, work and even happiness (ch. 18). Sattvic happiness tastes like poison at first and nectar later; rajasic happiness is the reverse.",
      "Crucially, even sattva binds: it ties you to the pleasure of being good. The ideal is to go beyond all three (gunatita, 14.22–26), acting through them without being owned by them."
    ],
    then: "Ayurveda grouped diets, seasons and medicines by the gunas and doshas.",
    now: "Morning routines (sattva), deadline adrenaline (rajas), the post-lunch slump and doom-scrolling (tamas). Nutritionists warn about ultra-processed food, which the Gita would call tamasic.",
    links: [
      { to: "persona", same: "Like Galen's four humours or the Big Five personality traits, the gunas describe temperament.", differ: "Personality traits are fairly stable and measured with surveys; the gunas also describe all of nature, and they shift moment to moment." },
      { to: "dao", same: "Chinese thought sees everything as a balance of yin (receptive, still) and yang (active, bright), forces that mix in all things, just as the gunas do.", differ: "Yin and yang are a pair meant to stay balanced; the gunas are three, ranked (sattva is better than tamas), and the goal is ultimately to transcend them." },
      { to: "aristotle", same: "Aristotle's golden mean looks for the balance between too much and too little, as sattva is the balanced state.", differ: "The mean is a point between two vices; sattva is a quality of its own, not a midpoint." }
    ]
  },
  {
    id: "yoga", name: "Skill and balance in action", sk: "Samatvam, Kauśalam", src: "Gita 2.48, 2.50, 6.16–6.17",
    adult: "Yoga is evenness of mind (2.48) and skill in action (2.50). For the Gita, yoga isn't only sitting still; it's acting in the world with balance and excellence, and with moderation in eating, sleep and work.",
    kid: "Yoga isn't just bending your body. It's also doing your homework calmly and carefully, whether it's easy or hard.",
    analogy: "A surgeon who stays calm works better than one who panics.",
    deep: [
      "'Yoga is skill in action' (yogah karmasu kaushalam) is one of the most quoted lines in India today. The skill meant here is acting without being bound: excellence plus inner freedom.",
      "Balance (samatvam) means the same mind in success and failure. That evenness is what lets skill flow, because fear and greed are what make our hands shake."
    ],
    then: "Archery training: Arjuna, asked what he sees, names only the bird's eye.",
    now: "Musicians, coders and surgeons describe their best work as calm, focused and almost effortless.",
    links: [
      { to: "dao", same: "Zhuangzi's Cook Ding carves an ox so skilfully that his knife never dulls; he follows the natural joints without forcing. That's 'skill in action' from China.", differ: "Daoist wu wei stresses non-forcing and spontaneity, with little talk of duty; the Gita links skill to dharma and offering." },
      { to: "flow", same: "Flow happens when challenge and skill are balanced and the mind is calm and absorbed, a modern picture of 2.50.", differ: "Flow is about the experience; the Gita is about freedom from karma's binding." },
      { to: "pragmat", same: "Pragmatists judge ideas by how they work in action, which fits the Gita's practical, action-centred yoga.", differ: "Pragmatism doubts fixed eternal truths; the Gita grounds action in an eternal self." }
    ]
  },
  {
    id: "bhakti", name: "Love and offering", sk: "Bhakti", src: "Gita 9.26, 12.13–20, 18.66",
    adult: "Even a leaf, a flower, a fruit or water offered with love is accepted (9.26). The path of devotion turns ordinary life into an offering, and it ends in trusting surrender (18.66). Krishna also says: reflect fully, then do as you choose (18.63).",
    kid: "When you make a drawing for someone you love, it doesn't need to be perfect. What matters is the love you put into it.",
    analogy: "A child's wobbly handmade card means more than an expensive one.",
    deep: [
      "The Gita makes devotion open to all: it says that women, traders, labourers and even 'those of sinful birth' can reach the highest by taking refuge (9.32). That verse fuelled the bhakti movements that later broke caste barriers in song.",
      "The surrender of 18.66 comes right after the respect for freedom in 18.63. Devotion here is chosen with open eyes, not forced."
    ],
    then: "Mirabai left royal convention to sing for Krishna; Tukaram's songs were sung by farmers on the road to Pandharpur.",
    now: "Kirtan nights in cities around the world, temple volunteers, and simply doing your job as an offering.",
    links: [
      { to: "sufi", same: "Rumi's poems of longing for the Beloved, the reed flute crying for its reed bed, are among the closest parallels to bhakti anywhere. Both use love, music and poetry as paths to God.", differ: "Sufism is rooted in the Qur'an and the strict oneness of God (no images, no avatars); bhakti often adores God in a form such as Krishna or Rama." },
      { to: "exist", same: "Kierkegaard's 'leap of faith' and his passionate inward commitment are close to bhakti's wholehearted trust.", differ: "Kierkegaard stresses anxiety, sin and the absurd; bhakti stresses joy, play (lila) and sweetness." },
      { to: "panenth", same: "Many bhakti schools see God as both within the world and beyond it, which philosophers call panentheism.", differ: "Panentheism is an abstract theory; bhakti is a relationship lived through emotion." }
    ]
  },
  {
    id: "field", name: "The field and its knower", sk: "Kṣetra & Kṣetrajña", src: "Gita 13.1–13.2",
    adult: "The body, with mind and senses, is the 'field'; the one who knows it is the 'knower of the field'. You can watch your thoughts, so you are not just your thoughts.",
    kid: "You can watch clouds float across the sky. The clouds are your thoughts. You are the sky, big and calm, and the clouds don't hurt the sky.",
    analogy: "A cinema screen shows fire and floods, but the screen never burns or gets wet.",
    deep: [
      "Chapter 13 lists what belongs to the field: the elements, ego, intellect, the senses, desire, hatred, pleasure, pain and even the will. Almost everything we normally call 'me' is on the field side.",
      "This is the Samkhya distinction between purusha and prakriti, put in farming language. Krishna adds that he is the knower in every field (13.2), which links the individual witness to God."
    ],
    then: "Teachers used the image of a farmer who cares for a field without being the field.",
    now: "'I'm having the thought that I'm a failure' feels very different from 'I'm a failure'. This one step back is a core skill in modern therapy.",
    links: [
      { to: "cbt", same: "Acceptance and Commitment Therapy's 'defusion' teaches 'I notice I'm having the thought that...' rather than 'I am...', the same move of stepping back into the knower.", differ: "ACT uses it as a tool for psychological flexibility and makes no claim about a deeper self; the Gita says the knower is your true, deathless nature." },
      { to: "phenom", same: "Phenomenology separates what appears from the awareness it appears to.", differ: "Husserl's 'transcendental ego' is a method for studying experience, not an eternal soul." }
    ]
  },
  {
    id: "equal", name: "Seeing the same in all", sk: "Sama-darśana", src: "Gita 5.18, 6.29, 6.32",
    adult: "The wise see the same reality in a learned person, a cow, an elephant, a dog and an outcaste (5.18). Equal vision becomes the root of compassion: feel others' joy and pain as your own (6.32).",
    kid: "Every living thing has a spark of life inside, the same as you. That's why being kind to a puppy, a beetle and your classmate all matter.",
    analogy: "One sun reflected in many pots of water.",
    deep: [
      "Verse 5.18 is striking because it names the people and animals ancient society ranked lowest, and puts them side by side with the most respected. Equal vision is a spiritual claim with social consequences.",
      "Verse 6.32 makes it emotional, not just metaphysical: the highest yogi judges others' happiness and suffering by their own."
    ],
    then: "Narayana Guru in Kerala (around 1900) preached 'one caste, one religion, one God for humanity', drawing on this vision.",
    now: "Animal-welfare movements, anti-discrimination laws and simply treating cleaners and CEOs with the same respect.",
    links: [
      { to: "spinoza", same: "Spinoza saw all things as expressions of one reality, 'God or Nature', and equal regard follows naturally from that.", differ: "Spinoza's God is impersonal and doesn't love us back; the Gita's Krishna is personal and loving." },
      { to: "util", same: "Animal ethics argues that the ability to suffer, not species, is what counts morally.", differ: "Singer reasons from suffering and consequences; the Gita reasons from the same divine self in all." },
      { to: "ubuntu", same: "Ubuntu sees the other person's dignity as bound up with your own.", differ: "Ubuntu focuses on human community; sama-darshana includes animals and all beings." },
      { to: "systems", same: "Deep ecology (Arne Naess, who drew on Gandhi and Spinoza) sees humans as one strand of a living whole.", differ: "Deep ecology is an environmental philosophy and doesn't require belief in a self or God." }
    ]
  },
  {
    id: "lead", name: "Leading by example", sk: "Lokasaṅgraha", src: "Gita 3.20–3.26",
    adult: "Whatever a great person does, others follow (3.21). Even the wise keep acting for the welfare of the world, and they shouldn't unsettle simpler people's faith in work by abandoning theirs (3.26).",
    kid: "Younger kids copy older kids. If you put your plate away, they'll start doing it too. You're a role model already!",
    analogy: "The lead goose sets the direction for the whole flock.",
    deep: [
      "Krishna uses himself as the example: he has nothing to gain, yet he works, because if he stopped, everyone would copy him (3.22–24). Leadership here is responsibility, not privilege.",
      "Lokasangraha literally means 'holding the world together'. It shows the Gita does care about consequences, for society if not for oneself."
    ],
    then: "King Janaka is the Gita's example of a ruler who reached perfection through action (3.20).",
    now: "Leaders who arrive first and leave last; parents who read in front of their kids instead of just telling them to read.",
    links: [
      { to: "confucius", same: "Confucius: 'The virtue of the gentleman is like the wind, and that of common people like grass. When the wind blows, the grass bends' (Analects 12.19).", differ: "Confucian leadership works through ritual, family and government; the Gita adds spiritual detachment from personal gain." },
      { to: "growth", same: "Bandura's research shows children copy behaviour they see, especially from people they admire.", differ: "Social learning is a neutral mechanism; the Gita turns it into a duty." },
      { to: "aristotle", same: "Aristotle said we become virtuous by imitating virtuous people.", differ: "Aristotle's exemplar seeks his own flourishing; Krishna works with nothing to gain." }
    ]
  }
];

// ---------------- The schools ----------------
const SCHOOLS = [
  {
    id: "nyaya", name: "Nyaya", sk: "Logic", group: "Astika (accepts the Vedas)", src: "Gautama, Nyaya Sutras (c. 2nd century CE)",
    adult: "The science of reasoning. How do we know anything? Through four valid means (pramanas): perception, inference, comparison and reliable testimony. Clear thinking leads to freedom from suffering.",
    kid: "Nyaya is like being a detective. 'I see smoke on the hill, so there must be fire.' It teaches you to give good reasons.",
    analogy: "A courtroom: evidence, witnesses and reasoning before a verdict.",
    deep: [
      "Nyaya's five-step argument goes: claim (the hill has fire), reason (it has smoke), example (wherever there's smoke there's fire, as in a kitchen), application (the hill has smoke of that kind), conclusion (so the hill has fire). It also catalogued fallacies and debating tricks.",
      "Later Navya-Nyaya (from Gangesha, 14th century) built a precise technical language for reasoning that influenced grammar, law and philosophy across India."
    ],
    then: "Public debates (shastrartha) at royal courts and universities like Nalanda and Navadvipa followed Nyaya rules.",
    now: "Fact-checking a viral forward: did I see it, infer it, compare it, or just hear it? And is that source reliable?",
    links: [
      { to: "logic", same: "Nyaya's five-step argument and Aristotle's syllogism are both formal logic. Indian thinkers (for example the Buddhist Dharmottara and later Nyaya logicians) discussed cases where a belief is true only by luck, centuries before Gettier made them famous in 1963.", differ: "Aristotle's logic is about the form of valid arguments; Nyaya logic always includes a real example and is about knowing the world, not just form." },
      { to: "pragmat", same: "Nyaya tests knowledge by whether it leads to successful action, a very pragmatist idea.", differ: "Nyaya believes in a real self, God and liberation; pragmatists were mostly agnostic about such things." }
    ]
  },
  {
    id: "vaisheshika", name: "Vaisheshika", sk: "Atoms & categories", group: "Astika", src: "Kanada, Vaisheshika Sutras",
    adult: "Everything is made of tiny, eternal, indivisible particles (paramanu) of earth, water, fire and air, combined in pairs and triads. Reality is sorted into categories: substance, quality, action, universal, particularity and inherence.",
    kid: "Kanada (his name may even mean 'atom-eater'!) said everything is built from tiny pieces too small to see, like Lego bricks of the universe.",
    analogy: "Bricks, then walls, then a house.",
    deep: [
      "Vaisheshika asks what the world is made of and how to classify everything in it. Its six (later seven) categories are an early ontology, a list of the basic kinds of things.",
      "Its atoms are moved by an unseen force (adrishta) linked to karma, so even physics serves a moral order."
    ],
    then: "Philosophers argued about whether a pot is something new or just atoms arranged pot-wise.",
    now: "Chemistry's elements and molecules, and the habit of breaking big problems into small parts.",
    links: [
      { to: "atomism", same: "Democritus in Greece and Kanada in India both proposed atoms long before modern chemistry.", differ: "Neither had experimental proof; Dalton (1808) brought the evidence. Democritus' atoms move by chance in a void; Kanada's are guided by unseen moral force." },
      { to: "logic", same: "Vaisheshika's categories match Aristotle's project in his Categories.", differ: "The lists differ, and Vaisheshika includes 'inherence' (samavaya), a special glue relation with no exact Greek match." }
    ]
  },
  {
    id: "samkhya", name: "Samkhya", sk: "Witness & nature", group: "Astika", src: "Kapila; Samkhya Karika of Ishvarakrishna (c. 4th–5th century CE)",
    adult: "Two basic realities: purusha (pure consciousness, the witness) and prakriti (nature, made of the three gunas). Mind, ego and senses all unfold from nature. Freedom comes from realising you are the witness, not the show.",
    kid: "Imagine watching a video game. The game (prakriti) has all the action and characters. You (purusha) are the one watching. Don't forget you're the player, not the character!",
    analogy: "A dancer (nature) performs; once the audience (consciousness) has truly seen, the dance stops. This is the Samkhya Karika's own image.",
    deep: [
      "Samkhya maps 25 principles, from subtle to gross: nature gives rise to intellect, ego, mind, senses and elements. It's an early evolutionary picture of the inner and outer world.",
      "It needs no creator God; nature unfolds by itself. Yoga took over Samkhya's map and added a practice and a special purusha, Ishvara."
    ],
    then: "Ayurveda's theory of body and mind is built on Samkhya principles.",
    now: "Watching your mind in meditation, and the 'observer' self in psychology.",
    links: [
      { to: "descartes", same: "Both are dualisms: two fundamentally different kinds of reality.", differ: "They cut the world in different places. Descartes puts mind with consciousness; Samkhya puts mind on the side of matter, leaving consciousness alone. So Samkhya avoids Descartes' puzzle of how mind moves matter." },
      { to: "process", same: "Samkhya's nature evolves step by step from subtle to gross (parinama), an early picture of a world that unfolds and changes from within.", differ: "Process philosophy makes change the deepest reality; Samkhya keeps an unchanging witness outside the process." }
    ]
  },
  {
    id: "yogaschool", name: "Yoga (Patanjali)", sk: "Stilling the mind", group: "Astika", src: "Patanjali, Yoga Sutras (c. 2nd century BCE – 5th century CE)",
    adult: "Yoga is the stilling of the movements of the mind (1.2). An eight-limbed path: ethics, self-discipline, posture, breath, sense-withdrawal, concentration, meditation and absorption.",
    kid: "Yoga is a gym for your attention: kindness rules, stretching, breathing, and then practising keeping your mind on one thing.",
    analogy: "Let muddy water stand still and it clears.",
    deep: [
      "The first two limbs are ethics: yamas (non-harming, truth, non-stealing, moderation, non-greed) and niyamas (cleanliness, contentment, discipline, study, devotion). Postures come only third.",
      "Patanjali advises cultivating the opposite thought when a harmful one arises (2.33), and calls practice and non-attachment the keys (1.12), the same pair as Gita 6.35."
    ],
    then: "Ascetics in forests and caves practised for liberation.",
    now: "Hundreds of millions do yoga worldwide, mostly for health. The UN marks International Day of Yoga on 21 June.",
    links: [
      { to: "mindful", same: "Modern mindfulness and attention research are close cousins of Patanjali's concentration and meditation steps.", differ: "Most modern programmes skip the ethics and the goal of liberation." },
      { to: "cbt", same: "'Cultivate the opposite thought' (2.33) is cognitive restructuring 1,700 years early.", differ: "CBT tests thoughts against evidence; Patanjali replaces them with virtuous ones as part of a spiritual discipline." }
    ]
  },
  {
    id: "mimamsa", name: "Purva Mimamsa", sk: "Interpretation & duty", group: "Astika", src: "Jaimini, Mimamsa Sutras",
    adult: "The science of interpreting sacred texts and duty (dharma). Words have real, lasting power, and detailed rules were worked out for reading commands, exceptions and meanings.",
    kid: "Mimamsa is like learning the rules of how to read the rules. Does 'do your homework before playing' mean all of it, or just maths?",
    analogy: "A judge deciding what a law really means in a new situation.",
    deep: [
      "Mimamsa's goal was to perform Vedic rituals correctly, so it built a toolkit: how to tell a main rule from a subsidiary one, how to resolve conflicts, and how context changes meaning.",
      "It argued the Vedas have no author, human or divine, and that sound is eternal, so it is one of the few schools that needs no God."
    ],
    then: "Priests used Mimamsa rules to decide how to adapt rituals when an ingredient was unavailable.",
    now: "Indian courts have cited Mimamsa rules of interpretation when reading statutes. Every 'what did the boss actually mean in that email?' is Mimamsa.",
    links: [
      { to: "hermen", same: "Mimamsa's rules for interpreting texts look like modern hermeneutics and legal interpretation, and its study of commands is an early speech-act theory.", differ: "Gadamer says meaning changes with every reader's horizon; Mimamsa believes the Vedic text has a fixed, eternal meaning." },
      { to: "witt", same: "Both argued hard about how words connect to meaning and action.", differ: "Later Wittgenstein says meaning is use in a form of life; Mimamsa says the word–meaning link is eternal and uncreated." }
    ]
  },
  {
    id: "advaita", name: "Advaita Vedanta", sk: "Non-duality", group: "Astika (Vedanta)", src: "Shankara (c. 8th century CE), building on Gaudapada",
    adult: "Not-two: the deepest self (Atman) is the same as ultimate reality (Brahman). The world of separate things is maya, an appearance we mistake for the full truth, like a rope mistaken for a snake in dim light.",
    kid: "In the dark you see a rope and scream 'Snake!' Turn on the light and it was a rope all along. Advaita says many of our fears are like that snake.",
    analogy: "Waves and ocean: many shapes, one water.",
    deep: [
      "Shankara distinguishes two levels of truth. In everyday life the world, people and duties are real enough. From the highest view, only Brahman is real, and the many are an appearance superimposed on it, just as the snake is superimposed on the rope.",
      "Liberation isn't going somewhere; it's knowing what you already are. Knowledge (jnana) removes ignorance the way light removes darkness."
    ],
    then: "Shankara walked across India debating other schools and founded monasteries that still exist.",
    now: "Ramana Maharshi's 'Who am I?' practice, the Ramakrishna Mission and many global non-duality teachers.",
    links: [
      { to: "spinoza", same: "Spinoza's one infinite substance is one of the closest Western parallels to Brahman.", differ: "Spinoza's world is fully real, as modes of God; Advaita's world of many is ultimately appearance (maya)." },
      { to: "schop", same: "Schopenhauer read the Upanishads in translation and called them the consolation of his life. His 'world as representation' echoes maya.", differ: "For Schopenhauer reality underneath is a blind, striving Will, which is rather gloomy; for Advaita it's being, consciousness and bliss (sat-chit-ananda)." },
      { to: "kantphen", same: "Kant said we know things only as they appear to us, never as they are in themselves.", differ: "Kant says the thing-in-itself can never be known; Advaita says it can be realised directly, because it is you." },
      { to: "plato", same: "Plato's prisoners take shadows for reality; Advaita's seeker takes the rope for a snake. Both are about waking up from appearance.", differ: "Plato's reality is a world of many Forms; Advaita's is one undivided Brahman." },
      { to: "idealism", same: "Idealists like Berkeley and Hegel saw mind or spirit as basic to reality.", differ: "Berkeley keeps a personal God and many minds; Hegel's Spirit develops through history. Advaita's Brahman neither develops nor divides." }
    ]
  },
  {
    id: "vishisht", name: "Vishishtadvaita", sk: "Qualified non-duality", group: "Astika (Vedanta)", src: "Ramanuja (11th–12th century CE)",
    adult: "Qualified non-dualism: souls and the world are real and form the 'body' of God, who is their inner self. Unity, but with real differences. Devotion (bhakti) and surrender are central.",
    kid: "Your hand and foot are different, but they're both part of you. Ramanuja said we and the world are like parts of God's body.",
    analogy: "Body and soul: one living person, two real aspects.",
    deep: [
      "Ramanuja rejected the idea that the world is illusion. If Brahman is perfect and the world is God's body, the world is real and good, and so is each individual soul, which stays itself even in liberation.",
      "He famously shared a secret mantra with the public from a temple tower, saying he'd gladly suffer if it saved others, a story often told about his compassion."
    ],
    then: "Temple worship at Srirangam was organised by Ramanuja, opening roles to people of many castes.",
    now: "Sri Vaishnava communities in South India and abroad, and anyone who sees nature as sacred because it's 'God's body'.",
    links: [
      { to: "panenth", same: "God includes the world but is more than it: very close to panentheism.", differ: "Modern panentheism often makes God change with the world; Ramanuja's God is perfect and unchanging." },
      { to: "process", same: "Whitehead's process theology also sees God and world as deeply intertwined while distinct.", differ: "For Whitehead, God grows with the world; for Ramanuja, God is complete already." }
    ]
  },
  {
    id: "dvaita", name: "Dvaita", sk: "Duality", group: "Astika (Vedanta)", src: "Madhva (13th century CE)",
    adult: "Dualism: God, souls and matter are eternally distinct. Souls depend completely on God, and liberation is joyful nearness to God, not merging into God.",
    kid: "A sunflower always turns to the sun. It's not the sun and never will be, but it's happiest facing it.",
    analogy: "A reflection depends on the sun but is never the sun.",
    deep: [
      "Madhva listed five eternal differences: God and soul, God and matter, soul and soul, soul and matter, and matter and matter. Every soul is unique, forever.",
      "Unusually for Indian thought, Madhva taught that some souls may never reach liberation, a view his critics strongly opposed."
    ],
    then: "The Haridasa singers of Karnataka spread Dvaita through songs in Kannada.",
    now: "The Udupi Krishna temple's free meals (anna dana) feed thousands daily.",
    links: [
      { to: "exist", same: "Like Kierkegaard's individual standing before God, Dvaita keeps a real, permanent relationship between the soul and God.", differ: "Kierkegaard's faith is anguished; Madhva's is confident and grounded in scripture and logic." },
      { to: "apophatic", same: "Both keep a clear gap between Creator and creature, as in Jewish and Christian theism.", differ: "Dvaita still includes karma, rebirth and Vishnu's avatars." }
    ]
  },
  {
    id: "buddhism", name: "Buddhism", sk: "Middle way", group: "Nastika (doesn't accept Vedic authority)", src: "Siddhartha Gautama, the Buddha (c. 5th century BCE)",
    adult: "Life involves suffering (dukkha), caused by craving; it can end, through the Eightfold Path. There is no permanent self (anatta), and everything arises in dependence on other things.",
    kid: "A car is made of wheels, seats and an engine. Take them all apart: where's the 'car'? Buddhists say you're a bit like that, made of parts that keep changing.",
    analogy: "A river: always called the same river, never the same water.",
    deep: [
      "The Buddha's Middle Way rejects both indulgence and extreme self-punishment. His diagnosis works like a doctor's: symptom (suffering), cause (craving), prognosis (it can end), treatment (the Eightfold Path).",
      "Later schools went deep: Nagarjuna's emptiness (everything lacks independent existence), Yogachara's analysis of mind, and Dignaga and Dharmakirti's logic."
    ],
    then: "Ashoka sent missions across Asia; Nalanda became one of the world's first great universities.",
    now: "Mindfulness apps, MBSR in hospitals, and Dr Ambedkar's Navayana Buddhism as a path of equality.",
    links: [
      { to: "hume", same: "Hume's bundle theory of the self is strikingly close to anatta.", differ: "Hume drew sceptical conclusions; the Buddha used no-self as a path to freedom from suffering." },
      { to: "process", same: "Everything flows (Heraclitus), and the world is made of events, not things (Whitehead): both echo impermanence.", differ: "Process thought celebrates becoming; Buddhism sees attachment to becoming as suffering." },
      { to: "systems", same: "Dependent origination (everything arises from conditions) resembles systems thinking.", differ: "Systems science is descriptive; dependent origination is also a map of how suffering arises and ends." },
      { to: "witt", same: "Nagarjuna's Madhyamaka, which shows every concept depends on others, is often compared to the later Wittgenstein.", differ: "Nagarjuna aimed at liberation; Wittgenstein at dissolving philosophical confusion." },
      { to: "cbt", same: "Mindfulness-based therapies borrow directly from Buddhist meditation.", differ: "Therapy uses the techniques without the goal of nirvana." }
    ]
  },
  {
    id: "jainism", name: "Jainism", sk: "Non-violence & many-sidedness", group: "Nastika", src: "Mahavira (c. 6th–5th century BCE), 24th Tirthankara",
    adult: "Every living being has a soul (jiva). Non-violence (ahimsa) is the highest duty. Truth has many sides (anekantavada), so any single viewpoint captures only part of it.",
    kid: "Six blind people touch an elephant. One feels the trunk ('It's a snake!'), one a leg ('It's a tree!'). They're all partly right. Listen to others' views!",
    analogy: "Everyone at a cricket match sees a different angle; the TV replay needs all the cameras.",
    deep: [
      "Jain logic formalises humility with syadvada, 'from one perspective' (syat): from one angle the pot exists, from another it doesn't, from another it's indescribable, and so on through seven combinations.",
      "Ahimsa covers thought, speech and action, and extends to insects and plants, which is why Jain monks may sweep their path and many Jains avoid root vegetables."
    ],
    then: "Mahavira walked as a wandering monk for over 12 years before reaching kevala (perfect knowledge).",
    now: "Jain principles influenced Gandhi's non-violence, and today they inspire vegan ethics and 'intellectual humility' research.",
    links: [
      { to: "persp", same: "Nietzsche's perspectivism and William James' pluralism both say no single view holds all of truth.", differ: "Nietzsche doubts any complete truth exists; Jains say an omniscient kevalin does see the whole." },
      { to: "util", same: "Jain ahimsa extends care to the smallest creatures; modern animal ethics widens the moral circle too.", differ: "Singer allows harm if it reduces total suffering; Jain ahimsa is a near-absolute vow." }
    ]
  },
  {
    id: "charvaka", name: "Charvaka (Lokayata)", sk: "Materialism", group: "Nastika", src: "Brihaspati (traditional); texts mostly survive through critics",
    adult: "Only perception gives real knowledge. There is no soul apart from the body, no afterlife and no karma beyond this life. Enjoy life sensibly while you have it.",
    kid: "Charvakas were the 'prove it!' people. If you can't see it, touch it or test it, they didn't believe it.",
    analogy: "A scientist who says 'show me the data'.",
    deep: [
      "Charvakas argued that inference is never fully safe, since you can't check every case of smoke to be sure it always comes with fire, so only perception is reliable. Consciousness, they said, arises from the body's elements the way intoxicating power arises from fermented grain.",
      "Their opponents quoted them in order to refute them, which is how we know their ideas. Their presence shows ancient India had room for open atheism."
    ],
    then: "Charvaka debaters mocked rituals for the dead: if food offered at home reaches the dead, why do travellers bother packing lunch? Their family could just offer it at home.",
    now: "Rationalist movements in India campaign against superstition, and the scientific method begins with 'show me the evidence'.",
    links: [
      { to: "material", same: "Charvaka is India's ancient materialism and empiricism, comparable to Epicurus, Locke and modern physicalism.", differ: "Modern empiricism trusts careful inference (science); Charvaka was even more sceptical of inference itself." }
    ]
  }
];

// ---------------- World religions ----------------
const RELIGIONS = [
  { id: "judaism", name: "Judaism", origin: "Ancient Israel, c. 2nd–1st millennium BCE",
    shared: "A strong focus on right action and sacred law (halakha has a family resemblance to dharma), a sense of the holy in daily life, and centuries of careful commentary on scripture, like the Mimamsa and Vedanta commentaries.",
    diverge: [["Ultimate reality", "One personal God who creates the world and stays distinct from it, rather than a Brahman that is also your deepest self."], ["Time", "History moves forward with a purpose, rather than in vast repeating cycles (yugas, kalpas)."], ["After death", "Mainstream teaching focuses on this life and the world to come, not rebirth. Some Kabbalistic traditions do teach gilgul, a kind of reincarnation."], ["Path", "Covenant and keeping the commandments within a community, rather than individual liberation from a cycle."]],
    note: "Judaism is diverse, from Orthodox to Reform, and includes mystical streams that come closer to Indian ideas." },
  { id: "christianity", name: "Christianity", origin: "1st century CE, Roman Judea",
    shared: "Love and devotion to God (close to bhakti), self-giving love, humility and a God who comes close to humanity. Mystics like Meister Eckhart speak of union with God in ways that sound like Advaita.",
    diverge: [["Incarnation", "One unique incarnation, Jesus, rather than repeated avatars who come 'whenever dharma declines' (Gita 4.7–8)."], ["Grace vs. karma", "Salvation is mainly a free gift of grace through Christ, rather than worked out through karma over many lives."], ["After death", "One life, then resurrection and judgement, rather than rebirth."], ["The soul", "Created by God, not eternal and uncreated like the Atman."]],
    note: "Catholic, Orthodox and Protestant views differ a lot, especially on grace and works." },
  { id: "islam", name: "Islam", origin: "7th century CE, Arabia",
    shared: "'Islam' means surrender to God, close to the Gita's call to surrender (18.66). Sufis like Ibn Arabi spoke of the 'oneness of being' (wahdat al-wujud), and the Mughal prince Dara Shikoh wrote 'The Confluence of the Two Seas' on Sufism and Vedanta.",
    diverge: [["God", "Strict oneness (tawhid): no partners, images or incarnations, while Indian traditions often welcome many forms of the divine."], ["Revelation", "The Qur'an is the final, word-for-word revelation through the last prophet, Muhammad."], ["After death", "One life, then the Day of Judgement, rather than rebirth."], ["Time", "Creation has a beginning and an end, rather than endless cycles."]],
    note: "Sunni, Shia and Sufi traditions differ in emphasis; Sufism is often the bridge in dialogue with Indian thought." },
  { id: "buddhismr", name: "Buddhism", origin: "c. 5th century BCE, India",
    shared: "Born in India, it shares much: karma, rebirth, meditation, liberation (nirvana), non-violence and the aim of ending suffering.",
    diverge: [["Scripture", "Doesn't accept the authority of the Vedas."], ["Self", "Teaches no permanent self (anatta), against the Atman of the Upanishads and the Gita."], ["God", "No creator God is needed for liberation."], ["Society", "Opened the monastic path to all, regardless of caste."]],
    note: "Theravada, Mahayana and Vajrayana differ widely; some Mahayana ideas (Buddha-nature) come close to Vedantic ones." },
  { id: "jainismr", name: "Jainism", origin: "Ancient India; Mahavira c. 6th–5th century BCE",
    shared: "Karma, rebirth, liberation (kevala), ahimsa, asceticism and meditation are all shared.",
    diverge: [["Scripture", "Rejects Vedic authority and ritual sacrifice."], ["God", "No creator God; perfected souls (Tirthankaras) are revered as guides."], ["Karma", "Karma is a fine kind of matter that sticks to the soul, not just a moral law."], ["Ethics", "Non-violence is taken to its furthest extent, down to the smallest creatures."]],
    note: "Digambara and Shvetambara are the two main traditions." },
  { id: "sikhism", name: "Sikhism", origin: "15th century CE, Punjab",
    shared: "Karma, rebirth and liberation (mukti), remembering God's name (naam simran, close to bhakti), and Bhakti and Sant poets are included in its scripture.",
    diverge: [["God", "One formless God (Ik Onkar), no avatars and no worship of images."], ["Society", "Rejects caste distinctions and empty ritual; the langar seats everyone on the same floor."], ["Path", "Liberation as a householder living honestly and sharing, rather than renouncing the world."], ["Scripture", "The Guru Granth Sahib is the living Guru."]],
    note: "Sikhism has its own distinct identity and is not a branch of Hinduism or Islam." },
  { id: "zoroastrianism", name: "Zoroastrianism", origin: "Ancient Iran, c. 1500–1000 BCE (dates debated)",
    shared: "A sibling of the Vedic tradition: the Avesta and Rigveda share language and ideas. Asha is a cousin of rta. Fire is sacred in both.",
    diverge: [["Ethics", "A sharp moral struggle between good (Ahura Mazda) and evil (Angra Mainyu), where humans choose sides."], ["Words flip", "'Deva' means god in Sanskrit but demon in Avestan, while 'ahura' (asura) went the other way."], ["Time", "History moves toward a final renewal, not endless cycles."], ["After death", "Judgement at the Chinvat bridge, rather than rebirth."]],
    note: "Today's Parsi community in India keeps this ancient tradition alive." },
  { id: "chinese", name: "Daoism and Confucianism", origin: "China, c. 6th–4th century BCE",
    shared: "The Dao, a nameless source and flow of all things, resembles Brahman and rta. Wu wei (effortless action) is close to acting without clinging. Confucian ritual and roles echo Mimamsa and svadharma.",
    diverge: [["Goal", "Harmony with nature and society, rather than liberation from rebirth."], ["Self", "Less talk of an eternal soul; more on balance, relationships and this life."], ["Society", "Confucianism centres on family, respect and good government."], ["Influence", "Later met Buddhism from India, giving birth to Chan (Zen)."]],
    note: "Chinese religion often blends Daoist, Confucian and Buddhist practice in one life." }
];

const COMPARE = {
  cols: ["Gita / Vedanta", "Buddhism", "Stoicism", "Existentialism", "Abrahamic faiths"],
  rows: [
    ["What is the self?", "An eternal witness, one with Brahman (Advaita) or part of God (Ramanuja)", "No fixed self; a changing process", "Reason within us, a spark of cosmic reason", "No given self; we make ourselves by choosing", "A created soul, made by and accountable to God"],
    ["Why do we suffer?", "Ignorance of our true self, and attachment", "Craving and clinging", "Wrong judgements about what matters", "Life has no built-in meaning, and we feel it", "Separation from God, sin, a broken world"],
    ["What is the way out?", "Selfless action, knowledge, devotion, meditation", "The Eightfold Path", "Virtue, and accepting what isn't up to us", "Honest, courageous choice and commitment", "Faith, grace, obedience, love of God and neighbour"],
    ["After death?", "Rebirth until liberation (moksha)", "Rebirth until nirvana", "Return to the cosmos; no personal afterlife for most Stoics", "Mostly nothing beyond this life", "Resurrection or the soul's judgement, then heaven or hell"],
    ["How should I act?", "Do your duty without craving results", "With compassion and mindfulness", "With virtue, according to nature", "Authentically, taking responsibility", "Follow God's commands and love"]
  ]
};

const QUIZ = [
  { q: "A cricketer focuses on bowling a great ball, not on the scoreboard. Which Gita idea is that?", a: ["Acting without clinging to results", "The three gunas", "Maya"], c: 0 },
  { q: "You see a rope in the dark and think it's a snake. Which school uses this story?", a: ["Charvaka", "Advaita Vedanta", "Vaisheshika"], c: 1 },
  { q: "Blind people each touch a different part of an elephant. Which idea does this teach?", a: ["Many-sided truth (Jainism)", "Atoms (Vaisheshika)", "Surrender (Bhakti)"], c: 0 },
  { q: "The Vedic idea of rta has a twin in ancient Egypt. What is it called?", a: ["Ma'at", "Nirvana", "Logos"], c: 0 },
  { q: "Which very old hymn says 'perhaps even the one above does not know' how the world began?", a: ["Nasadiya Sukta", "Hanuman Chalisa", "Gayatri Mantra"], c: 0 },
  { q: "Which Western school also splits life into 'up to me' and 'not up to me'?", a: ["Existentialism", "Stoicism", "Materialism"], c: 1 },
  { q: "A puppy keeps running off and you gently bring it back. What is this like?", a: ["Training the mind with practice", "Svadharma", "Rebirth"], c: 0 },
  { q: "'A person is a person through other persons.' Which philosophy is this?", a: ["Ubuntu", "Charvaka", "Dvaita"], c: 0 }
];
