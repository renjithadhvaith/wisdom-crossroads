// Bridges of Thought: four ways to explore.
// Story mode (SCENES), Great debates (DEBATES), Life questions (LIFE) and Original verses (VERSES).
// Each one compares Indian thought with Western philosophy and the Abrahamic religions (Judaism, Christianity, Islam).
// Translations of the verses are this site's own and free to reuse. Bible lines are from the King James Version (public domain);
// Qur'an and other lines are given as the site's own plain renderings of the meaning.
// Loaded before app.js; app.js calls EXPLORE_INIT(api) at the end.

const SCENES = [
  { y: "c. 1500 BCE", title: "Songs around the fire", art: "fire", sky: ["#f6c37a", "#e07b39"], open: "t-vedic",
    text: "In the land of seven rivers in north-west India, poet-families gather at dawn around a fire. They sing to Agni, the fire that carries offerings to the gods; to Ushas, the dawn; to Indra, who breaks open the clouds. Every syllable is memorised, father to son, teacher to student. These hymns become the Rigveda, and the whole world, they sing, is held together by rta, a living order of truth.",
    kid: "Long ago, people sang to the sunrise and the fire, and learned every word by heart so it would never be lost.",
    west: "In Egypt, around 1350 BCE, Pharaoh Akhenaten tried to make the sun disc, the Aten, the only god, and Egyptians lived by Maat, a cosmic order much like rta.",
    abr: "Jewish tradition places Abraham and, later, Moses in roughly this age, though historians debate the dates. The Torah's God is one and personal, while the Vedic poets praised many gods, sometimes hinting they were faces of one." },
  { y: "c. 1000 BCE", title: "Who made all this?", art: "stars", sky: ["#1d2547", "#4b3f7a"], open: "i-nasadiya",
    text: "One poet looks up at the night and asks the boldest question of all. Before there was anything, was there even nothing? Who knows how it all began? Perhaps the one who watches from the highest heaven knows. 'Or perhaps he does not know.' A holy book that ends its creation story with a question mark.",
    kid: "A poet asked: how did the world begin? And then said, honestly: maybe nobody knows!",
    west: "In Greece, around 700 BCE, Hesiod's Theogony tells confidently how the gods came out of Chaos.",
    abr: "Genesis opens with certainty: 'In the beginning God created the heaven and the earth... and darkness was upon the face of the deep.' Both begin in darkness; Genesis gives an answer, the Vedic hymn leaves the question open." },
  { y: "c. 800–500 BCE", title: "The forest teachers", art: "forest", sky: ["#bfe3c6", "#4f9a6b"], open: "t-upanishad",
    text: "Some seekers leave the fire altars for the forests. Under the trees, teachers and students talk late into the night. What is the self? What is the reality behind everything? A father shows his son salt dissolved in water: you can't see it, but it's in every drop. 'You are That.' At King Janaka's court, the sage Yajnavalkya is questioned by the philosopher Gargi. These conversations become the Upanishads.",
    kid: "Teachers in the forest taught that something precious and invisible is inside everyone, like salt hidden in water.",
    west: "Around 600 BCE in Greek Ionia, Thales asked what everything is made of and answered: water. Western philosophy begins with a similar search for the one thing behind the many.",
    abr: "In the 8th century BCE the Hebrew prophets Amos and Isaiah declared that God wants justice and mercy more than sacrifices, a turn away from ritual alone that echoes the Upanishads' move inward." },
  { y: "c. 500 BCE", title: "Two princes walk away", art: "wheel", sky: ["#f9e2a6", "#d4a21c"], open: "t-buddhist",
    text: "In the kingdoms of the Ganges plain, two princes leave their palaces. Mahavira walks for years in silence and teaches non-violence towards every living thing. Siddhartha Gautama sits under a tree until he understands why we suffer and how to be free: he becomes the Buddha, and sets the 'wheel of dharma' turning. Around them, wandering thinkers argue about everything, from fate to atoms to whether there is any soul at all.",
    kid: "Two princes gave up their palaces to find out how to be truly happy and kind. One became the Buddha.",
    west: "At the same time, Pythagoras taught rebirth and vegetarianism, Heraclitus said all is change, and in China Confucius and Laozi were teaching. Historians call this the 'Axial Age'.",
    abr: "Many Jews were in exile in Babylon (586–538 BCE). There the idea of one God for all the world grew sharper, until the Persian king Cyrus let them go home." },
  { y: "326 BCE", title: "Alexander meets the naked philosophers", art: "mountain", sky: ["#d9e4f2", "#7f97b8"], open: "t-jain",
    text: "Alexander the Great reaches the Indus. Greek writers say that near Taxila he met Indian ascetics, 'gymnosophists' or naked philosophers, and asked them questions. One, called Calanus by the Greeks, went with Alexander's army and, when he grew ill in Persia, calmly ended his life on a pyre, astonishing the Greeks. East and West had met face to face.",
    kid: "When the Greek king Alexander came to India, he met wise men who owned nothing, and was amazed by them.",
    west: "Alexander had been taught by Aristotle. Pyrrho, who travelled with him, came home and founded Greek scepticism, possibly inspired by what he saw in India.",
    abr: "In Alexander's wake, Greek became the world's language; in Alexandria the Hebrew Bible was translated into Greek (the Septuagint), so Jewish thought too met Greek philosophy." },
  { y: "c. 260 BCE", title: "The emperor who put down his sword", art: "pillar", sky: ["#f3d9c6", "#b8562a"], open: "t-buddhist",
    text: "Emperor Ashoka conquers Kalinga. Over a hundred thousand die. Horrified, he turns to the Buddha's teaching and carves his remorse into stone: from now on, conquest by dharma, not by war. His pillars and rock edicts across India call for kindness to animals, respect for all sects and care for the sick. He sends teachers to Sri Lanka and beyond.",
    kid: "A powerful emperor saw how terrible war was, felt sorry, and spent the rest of his life spreading kindness.",
    west: "Ashoka's Rock Edict 13 names five Greek kings, including Antiochus and Ptolemy, to whom he sent messengers of dharma. In Athens, Zeno had just founded Stoicism.",
    abr: "Ashoka's call to respect other faiths ('whoever honours his own sect while condemning others harms his own') has no parallel among ancient empires; the Hebrew prophets' dream of nations beating swords into ploughshares (Isaiah 2:4) is the nearest echo." },
  { y: "c. 400 BCE – 200 CE", title: "A song on the battlefield", art: "chariot", sky: ["#f7cfa0", "#d9771e"], open: "t-gita",
    text: "The great epics take shape. In the Ramayana, Prince Rama keeps his word through exile and war. In the Mahabharata, two sets of cousins go to war, and the warrior Arjuna collapses in his chariot, unable to fight his own family. His charioteer, Krishna, answers in 700 verses: the Bhagavad Gita. Do your duty without craving results; know the self that never dies; offer everything in love.",
    kid: "A hero froze before a big battle, and his friend Krishna taught him how to be brave and do the right thing.",
    west: "In Rome, Stoics like Seneca and later Epictetus taught a very similar calm: do what is yours to do and accept the rest.",
    abr: "Around 30 CE, Jesus' Sermon on the Mount taught 'love your enemies', the opposite starting point from a battlefield. Christian tradition says the apostle Thomas reached Kerala in 52 CE, where Syrian Christians still live." },
  { y: "c. 150–500 CE", title: "The great schools write it down", art: "scroll", sky: ["#e3dcf3", "#6b5aa6"], open: "t-nyaya",
    text: "The schools set out their ideas in short, packed verses called sutras: Nyaya's logic, Vaisheshika's atoms, Samkhya's spirit and nature, Patanjali's Yoga, Mimamsa's rules, the Brahma Sutras of Vedanta. Buddhist Nagarjuna shows that nothing exists on its own. For the next thousand years, Indian thinkers debate each other in public, and losers sometimes become the winner's students.",
    kid: "Thinkers wrote their best ideas in short sentences, and held big debates to find out who was right.",
    west: "Plotinus, born in Egypt, taught that all comes from 'the One'. Marcus Aurelius, a Stoic emperor, wrote his private Meditations.",
    abr: "Rabbis compiled the Mishnah (c. 200 CE), the start of the Talmud's vast debates, a culture of argument much like India's. Augustine (354–430) shaped Christian thought on grace and free will." },
  { y: "c. 427–1200", title: "Nalanda, the great university", art: "temple", sky: ["#f0e2c0", "#a3793c"], open: "t-buddhist",
    text: "At Nalanda in Bihar, thousands of students from across Asia study logic, medicine, grammar and philosophy in a huge monastery-university. The Chinese pilgrim Xuanzang spends years there in the 630s and carries hundreds of texts home to China. Indian mathematics, with its zero and decimal numbers, travels west.",
    kid: "Nalanda was one of the world's first big universities, where students came from far away to learn.",
    west: "Europe's Roman world had broken apart; Boethius wrote 'The Consolation of Philosophy' in prison in 524.",
    abr: "Muhammad (c. 570–632) received the Qur'an, and Islam spread fast. In Baghdad's House of Wisdom, scholars translated Indian astronomy and mathematics; al-Khwarizmi wrote on 'Hindu numerals', and his name gives us the word 'algorithm'." },
  { y: "c. 700–800", title: "The young monk who walked India", art: "mountain", sky: ["#f5d0dd", "#b5476b"], open: "t-advaita",
    text: "Shankara, still a young man, walks the length of India from Kerala to Kashmir, debating every school. His message: there is only one reality, Brahman, and your true self is it. The world of separate things is like a rope mistaken for a snake. Tradition says he founded four great monasteries at India's four corners, which still stand.",
    kid: "A young monk walked all over India teaching that everything is connected as one.",
    west: "In the 9th century, the Irish thinker John Scotus Eriugena described God as a 'nothing' beyond all being, close to the Upanishads' 'not this, not that'.",
    abr: "Islamic philosophers like al-Kindi, and later Ibn Sina (980–1037), debated God and the soul in the language of Greek philosophy; the Jewish thinker Saadia Gaon did the same." },
  { y: "c. 600–1700", title: "Songs of love in every language", art: "lotus", sky: ["#fbd6c2", "#d0612f"], open: "t-bhakti",
    text: "In Tamil temples, poet-saints sing to Shiva and Vishnu as friends and lovers. The wave of bhakti spreads north over a thousand years: Basava in Karnataka, Tukaram in Maharashtra, Mirabai in Rajasthan, Kabir in Varanasi, Tulsidas retelling the Ramayana in Hindi. They sing in the people's languages, laugh at caste and empty ritual, and say love is the only way to God.",
    kid: "Singer-saints said you don't need fancy rules to reach God, only a loving heart, and anyone can sing.",
    west: "Francis of Assisi (1181–1226) sang to 'Brother Sun' and 'Sister Mother Earth'; Thomas Aquinas built a great system of faith and reason.",
    abr: "The Sufi poet Rumi (1207–1273) wrote of God as the Beloved, and Sufi saints like Nizamuddin Auliya in Delhi shared music and ideas with bhakti singers. In Spain, the Jewish mystical book the Zohar appeared." },
  { y: "1469–1605", title: "One God, one humanity", art: "lamp", sky: ["#cfe0f1", "#2c6aa0"], open: "t-sikh",
    text: "In Punjab, Guru Nanak emerges from three days in a river saying: 'There is no Hindu, there is no Muslim.' He teaches one God, honest work, sharing and equality, and founds the free kitchen where all sit together. A century later, the Mughal emperor Akbar builds a House of Worship where Hindus, Jains, Muslims, Zoroastrians and Jesuit priests debate before him.",
    kid: "Guru Nanak taught that everyone is equal, and started kitchens where anyone can eat for free.",
    west: "In 1517 Martin Luther began the Reformation; the printing press spread new ideas across Europe.",
    abr: "Akbar's debates brought Islam, Christianity and Indian faiths into one room; in 1657 his great-grandson Dara Shikoh translated the Upanishads into Persian, believing they shared the Qur'an's secret." },
  { y: "1800–1900", title: "East meets West again", art: "globe", sky: ["#d5e6ea", "#3a4b8c"], open: "t-modern",
    text: "Under British rule, Ram Mohan Roy campaigns against widow-burning and starts the Brahmo Samaj. European scholars translate the Upanishads and the Gita; in America, Emerson and Thoreau read them in Concord. In 1893 Swami Vivekananda stands up at the World's Parliament of Religions in Chicago, says 'Sisters and brothers of America', and the hall rises to applaud.",
    kid: "Indian books travelled to Europe and America, and an Indian monk became famous for teaching respect for all religions.",
    west: "Schopenhauer called the Upanishads 'the consolation of my life'; Darwin's 'Origin of Species' (1859) challenged old ideas of creation.",
    abr: "Ram Mohan Roy admired Jesus' ethics and wrote 'The Precepts of Jesus' (1820). Missionaries and Indian reformers argued, borrowed and pushed each other." },
  { y: "1900–1956", title: "Truth-force and equality", art: "people", sky: ["#f2e4c9", "#7d6b5d"], open: "t-modern",
    text: "Gandhi takes the Gita's selfless action and Jainism's non-violence into politics: satyagraha, 'truth-force'. Salt marches, fasts and peaceful protest help end an empire. Tagore wins the Nobel Prize for poetry. Ambedkar writes India's constitution and leads hundreds of thousands into Buddhism to leave caste behind.",
    kid: "Gandhi showed that you can stand up to injustice without hurting anyone, and Ambedkar fought so everyone would be treated equally.",
    west: "Tolstoy wrote to Gandhi about non-resistance (1909–10); later Martin Luther King Jr and Nelson Mandela drew on Gandhi.",
    abr: "Gandhi said the Sermon on the Mount 'went straight to my heart'. Khan Abdul Ghaffar Khan, a devout Muslim Pashtun, raised a non-violent 'army' of 100,000 people." },
  { y: "Today", title: "A conversation for the whole world", art: "sunrise", sky: ["#fde8c8", "#e9a23b"], open: "map",
    text: "Today yoga is practised on every continent, mindfulness is taught in hospitals, physicists quote the Upanishads, and the Gita is read in boardrooms. The old questions are new again: what is a self in the age of AI? How do we live in balance with nature? How can people of different faiths live together? Indian philosophy is one voice in a world-wide conversation, and you're part of it.",
    kid: "These old ideas are still helping people today, and now you know them too!",
    west: "Psychologists study meditation, and philosophers like Derek Parfit and Galen Strawson debate the Buddhist idea of no-self.",
    abr: "The Catholic monk Thomas Merton met the Dalai Lama in 1968, and Christian 'centering prayer' learned from Eastern meditation. Interfaith dialogue is now part of all three Abrahamic faiths." }
];

const DEBATES = [
  { id: "real", q: "Is the world real?", kid: "Is everything around us really there, or more like a dream?",
    india: [
      ["Advaita Vedanta", "Only Brahman is ultimately real. The world is an appearance (maya), like a rope seen as a snake: real enough while you live in it, but not the final truth."],
      ["Vishishtadvaita", "Yes, completely real: the world is God's own body, real and dependent on God."],
      ["Dvaita", "Yes, and eternally distinct from God, who rules it."],
      ["Nyaya-Vaisheshika", "Yes: made of real atoms and qualities that we can know by perception and reasoning."],
      ["Buddhism", "Things are real as processes but 'empty' of fixed, independent existence (Madhyamaka); some Buddhists said experience is 'mind only' (Yogachara)."],
      ["Charvaka", "Only matter is real: earth, water, fire and air. Nothing else."]
    ],
    west: [
      ["Plato", "What we see are shadows; the true reality is the eternal Forms, known by reason."],
      ["George Berkeley (1710)", "'To be is to be perceived': the world exists as ideas in minds, ultimately God's."],
      ["Kant (1781)", "We know the world only as it appears to us; the 'thing in itself' is beyond knowledge."],
      ["Modern physics", "Matter is real but strange: mostly empty space and quantum fields, very unlike how it looks."]
    ],
    abr: [
      ["Judaism, Christianity, Islam", "The world is fully real, created by God out of nothing and called 'good' (Genesis 1:31). It is not God and not an illusion."],
      ["Sufism (Ibn Arabi)", "Only God truly exists (wahdat al-wujud); creatures are God's reflections, close to Advaita."]
    ],
    meet: "Almost everyone agrees the world is not what it seems at first glance: Plato's shadows, Kant's appearances, maya and emptiness all say look deeper.",
    split: "The Abrahamic faiths, Vishishtadvaita, Dvaita and Nyaya say the world is solidly real and good; Advaita, some Buddhists and Berkeley say its reality is borrowed or mind-made." },
  { id: "self", q: "Is there a soul or a true self?", kid: "Is there a 'real you' inside, or are you always changing?",
    india: [
      ["Upanishads and Advaita", "Yes: the atman, pure awareness, which is one with Brahman. 'You are That.'"],
      ["Jainism", "Yes: countless individual souls (jiva), each of infinite knowledge and bliss when freed from karma."],
      ["Samkhya and Yoga", "Yes: many pure witnesses (purusha), separate from body and mind."],
      ["Dvaita", "Yes: eternal individual souls, forever distinct from God."],
      ["Buddhism", "No fixed self (anatta): a person is a stream of body, feelings, perceptions, habits and awareness, like a chariot made of parts."],
      ["Charvaka", "No: consciousness comes from the body and ends with it."]
    ],
    west: [
      ["Plato", "The soul is immortal and existed before birth."],
      ["Descartes (1641)", "'I think, therefore I am': the self is a thinking thing, separate from the body."],
      ["David Hume (1739)", "When I look inside, I find only a bundle of perceptions, never a self."],
      ["Neuroscience", "The sense of self is built by the brain, moment by moment."]
    ],
    abr: [
      ["Judaism", "God breathed life (nefesh, neshamah) into the first human; a person is a unity of body and soul."],
      ["Christianity", "Each person has an immortal soul created by God, and will rise again in a body."],
      ["Islam", "God breathed his spirit (ruh) into Adam; each soul is created, lives once and is judged."]
    ],
    meet: "Most traditions agree that you are more than your passing moods and roles, and that knowing yourself changes how you live.",
    split: "In the Abrahamic faiths the soul is created and is never God; in Advaita the self is the divine itself; Buddhism and Hume deny any fixed self at all." },
  { id: "god", q: "Is there a creator God?", kid: "Did someone make the world?",
    india: [
      ["Nyaya", "Yes: like a pot needs a potter, the ordered world needs an intelligent maker (Ishvara). Udayana wrote proofs."],
      ["Vedanta", "Brahman is the source of all; as Ishvara, the Lord, it creates, keeps and dissolves the world in endless cycles."],
      ["Sikhism and Bhakti", "Yes: one loving God, the creator, close to every heart."],
      ["Mimamsa", "No creator needed: the Vedas are eternal and the world has always existed."],
      ["Classical Samkhya", "No: nature unfolds by itself before the witnessing spirit."],
      ["Jainism and Buddhism", "No creator God; the universe is beginningless and runs by its own laws, such as karma."]
    ],
    west: [
      ["Aristotle", "An 'unmoved mover' is the ultimate cause of all motion."],
      ["Thomas Aquinas (1270s)", "Five 'ways' to prove God, including the first cause and design."],
      ["David Hume", "The argument from design is weak: we've never seen worlds being made."],
      ["Modern atheism and science", "Many scientists see no need for a creator; others see the order of nature as pointing to one."]
    ],
    abr: [
      ["Judaism, Christianity, Islam", "One personal God created everything from nothing, once, and cares for creation. 'Hear, O Israel: the LORD our God is one LORD' (Deuteronomy 6:4); 'Say: He is God, the One' (Qur'an 112)."]
    ],
    meet: "Nyaya's 'pot and potter' argument and Aquinas' arguments are close cousins; Sikh and Abrahamic one-God belief are very close.",
    split: "Jainism, Buddhism, Mimamsa and Samkhya are spiritual paths without a creator, which surprises many in the West. Indian theists also see creation as cyclical, not a single beginning." },
  { id: "free", q: "Are we free, or is it all karma and fate?", kid: "Do you choose what you do, or is it already decided?",
    india: [
      ["Ajivika", "Everything is fixed by destiny (niyati). Effort changes nothing."],
      ["Karma in most schools", "Your past actions shape your situation, but your present choices shape your future. Karma is cause and effect, not fate."],
      ["Bhagavad Gita", "You have a right to act, not to the results. Act freely, and offer the outcome to God."],
      ["Buddhism", "Karma means intention (cetana): what you choose now is the seed of what comes."],
      ["Jainism", "Your own effort frees the soul; no God can do it for you."]
    ],
    west: [
      ["The Stoics", "Fate rules events, but your judgement and response are up to you."],
      ["Spinoza (1677)", "Everything is determined; freedom is understanding why."],
      ["Kant", "As moral beings we must regard ourselves as free."],
      ["Sartre (1946)", "We are 'condemned to be free': there is no fixed human nature, we make ourselves."]
    ],
    abr: [
      ["Judaism", "'All is foreseen, yet freedom is given' (Rabbi Akiva, Pirkei Avot 3:15)."],
      ["Christianity", "Debated for centuries: Augustine and Calvin stressed God's grace and predestination, others stressed free will."],
      ["Islam", "God decrees all things (qadar), yet people are responsible for what they choose; theologians like al-Ash'ari tried to hold both together."]
    ],
    meet: "Nearly all traditions try to hold two truths together: much is beyond our control, but our choices still matter.",
    split: "Karma is an impersonal law with no judge; in the Abrahamic faiths a personal God judges and forgives. Ajivika and Spinoza lean to full determinism; Sartre to full freedom." },
  { id: "death", q: "What happens when we die?", kid: "Where do we go after we die?",
    india: [
      ["Most Hindu, Jain and Buddhist schools", "Rebirth: the self (or, for Buddhists, the stream of karma) continues into a new life, until liberation (moksha, nirvana) ends the cycle."],
      ["Advaita", "Liberation is realising you were never born and never die."],
      ["Bhakti and Dvaita", "The freed soul lives forever in loving service of God."],
      ["Charvaka", "Nothing: the body turns to ashes and there is no return."]
    ],
    west: [
      ["Plato", "The soul is immortal and may be reborn (in the Phaedo and Republic)."],
      ["Epicurus", "'Death is nothing to us': where death is, we are not."],
      ["Modern science", "Consciousness depends on the brain; there's no scientific evidence of survival."]
    ],
    abr: [
      ["Judaism", "Focus on this life; belief in a world to come (olam ha-ba) and resurrection, with many views."],
      ["Christianity", "One life, then judgement; eternal life with God through Christ, and resurrection of the body."],
      ["Islam", "'Every soul shall taste death' (Qur'an 3:185). One life, a Day of Judgement, and paradise or hell."]
    ],
    meet: "Plato and India both teach rebirth; Epicurus and the Charvakas both say death is simply the end.",
    split: "Indian traditions see many lives in a cycle and aim to escape it; Abrahamic faiths see one life, then judgement and eternity." },
  { id: "know", q: "How can we know anything for sure?", kid: "How do you know something is true?",
    india: [
      ["Charvaka", "Only by perception: if you can't see, touch or test it, don't believe it."],
      ["Buddhism (Dignaga, Dharmakirti)", "Two ways: perception and inference."],
      ["Nyaya", "Four: perception, inference, comparison and reliable testimony."],
      ["Mimamsa and Vedanta", "Six, including scripture: some truths, like Brahman or dharma, can only be known through the Vedas."]
    ],
    west: [
      ["Empiricism (Locke, Hume)", "All knowledge comes from experience."],
      ["Rationalism (Descartes)", "Reason gives certain knowledge; start by doubting everything."],
      ["Kant", "Experience and the mind's built-in structures work together."],
      ["Karl Popper (1934)", "Science never proves; it tests ideas that could be shown false."]
    ],
    abr: [
      ["Judaism, Christianity, Islam", "Revelation (Torah, Bible, Qur'an) plus reason. Maimonides, Aquinas and Ibn Rushd all argued faith and reason cannot truly conflict."]
    ],
    meet: "Charvaka and Western empiricism are close; Nyaya and Aquinas both trust reason plus reliable testimony.",
    split: "Indian schools made 'how do we know?' the first question of philosophy; Abrahamic thought starts from God's revealed word." },
  { id: "suffer", q: "Why is there suffering?", kid: "Why do bad and sad things happen?",
    india: [
      ["Buddhism", "Suffering comes from craving and clinging, and it can end (the Four Noble Truths)."],
      ["Karma (Hindu and Jain)", "What we suffer is the fruit of past actions, ours, not a punishment from outside."],
      ["Samkhya and Advaita", "From ignorance: mistaking yourself for body and mind."],
      ["Bhakti", "From forgetting God; love and grace heal it."]
    ],
    west: [
      ["The Stoics", "We suffer from our judgements about events, not the events themselves."],
      ["Schopenhauer", "Life is endless wanting; only quieting the will brings peace (he credited the Upanishads and Buddhism)."],
      ["Modern psychology", "Rumination and avoidance deepen pain; acceptance and meaning help."]
    ],
    abr: [
      ["Judaism", "The Book of Job: suffering is sometimes beyond human understanding, yet we can still trust and question God."],
      ["Christianity", "Suffering entered through sin; God shares it in Christ's suffering and redeems it."],
      ["Islam", "Hardship is a test, and 'with hardship comes ease' (Qur'an 94:5)."]
    ],
    meet: "Buddhism, Stoicism and Schopenhauer all say the mind's grasping makes pain worse, and can be trained.",
    split: "Karma explains suffering by your own past; Abrahamic faiths by sin, testing and God's mysterious purposes." }
];

const LIFE = [
  { id: "angry", q: "I'm angry", kid: "When you're angry, stop and breathe before you speak.",
    answers: [
      ["Bhagavad Gita", "india", "From desire comes anger, from anger confusion, and confusion destroys your judgement (2.62–63). See where the anger started: an expectation that wasn't met."],
      ["Buddhism", "india", "'Holding on to anger is like grasping a hot coal to throw at someone; you're the one who gets burned' (a modern saying in the Buddha's spirit). Hatred never ends by hatred, only by non-hatred (Dhammapada 5)."],
      ["Jainism", "india", "Anger is one of four 'passions' (kashayas) that bind karma to the soul. Answer it with forgiveness (kshama); Jains ask forgiveness of all beings each year at Paryushana."],
      ["Stoicism", "west", "Seneca wrote a whole book, 'On Anger': the greatest remedy for anger is delay."],
      ["Judaism", "abr", "'He that is slow to anger is better than the mighty' (Proverbs 16:32)."],
      ["Christianity", "abr", "'Be ye angry, and sin not: let not the sun go down upon your wrath' (Ephesians 4:26)."],
      ["Islam", "abr", "The Prophet said the strong person is not the one who wrestles others down, but the one who controls himself when angry (Sahih al-Bukhari 6114; Sahih Muslim 2609)."]
    ],
    tryThis: "Before you reply, take three slow breaths and ask: what did I expect that didn't happen?" },
  { id: "fail", q: "I'm afraid of failing", kid: "Try your best; that is the win, whatever the result.",
    answers: [
      ["Bhagavad Gita", "india", "'Your right is to the work alone, never to its fruits' (2.47). Give it everything, and let the result go."],
      ["Upanishads", "india", "Your true self can't be harmed by success or failure; you are bigger than any exam."],
      ["Stoicism", "west", "Epictetus: some things are up to us and some aren't. Effort is up to you; the outcome isn't."],
      ["Modern psychology", "west", "Carol Dweck's 'growth mindset': failure is information, not a verdict on you."],
      ["Judaism", "abr", "'A righteous man falleth seven times, and riseth up again' (Proverbs 24:16)."],
      ["Christianity", "abr", "'My strength is made perfect in weakness' (2 Corinthians 12:9)."],
      ["Islam", "abr", "'Tie your camel, then trust in God' (Jami at-Tirmidhi 2517; graded hasan by some scholars, weak by others): do your part, then let go."]
    ],
    tryThis: "Write down what is in your control today, do just that, and cross out the rest." },
  { id: "grief", q: "I've lost someone I love", kid: "It's OK to be sad. Love doesn't end when someone dies.",
    answers: [
      ["Bhagavad Gita", "india", "The self 'is not born and does not die; it is not slain when the body is slain' (2.20). Like changing clothes, the self moves on."],
      ["Buddhism", "india", "Kisa Gotami's mustard seed: no family has escaped death. Grief shared with others becomes compassion."],
      ["Sikhism", "india", "Death is accepted as God's will (hukam); the community sings hymns and shares food to carry the family."],
      ["Western philosophy", "west", "Epicurus: death is not an evil to the one who dies. Modern grief research: we keep 'continuing bonds' with those we lose."],
      ["Judaism", "abr", "Mourners sit shiva for seven days while the community visits, and say the Kaddish prayer, which praises God and doesn't mention death."],
      ["Christianity", "abr", "'Blessed are they that mourn: for they shall be comforted' (Matthew 5:4), with hope of resurrection."],
      ["Islam", "abr", "'We belong to God, and to Him we return' (Qur'an 2:156), said at news of every death."]
    ],
    tryThis: "Tell a story about the person to someone who will listen. Remembering together is something every tradition does." },
  { id: "purpose", q: "I don't know my purpose", kid: "Do what you're good at, in a way that helps others.",
    answers: [
      ["Bhagavad Gita", "india", "Follow your own dharma (svadharma): 'Better your own duty done imperfectly than another's done well' (3.35)."],
      ["Four aims of life", "india", "Hindu thought balances dharma (doing right), artha (making a living), kama (enjoying life) and moksha (freedom)."],
      ["Sikhism", "india", "Remember God, work honestly and share what you earn: purpose is found in everyday life."],
      ["Aristotle", "west", "The good life (eudaimonia) is using your best abilities well, in a community."],
      ["Viktor Frankl (1946)", "west", "We find meaning through work, love and the attitude we take to suffering."],
      ["Judaism", "abr", "Tikkun olam, 'repairing the world': each person has a part in healing it."],
      ["Christianity", "abr", "Love God and love your neighbour (Matthew 22:37–39), using the gifts you were given."],
      ["Islam", "abr", "Each human is God's steward (khalifa) on earth, entrusted to care for it justly."]
    ],
    tryThis: "List three things you love doing, and three problems you care about. Purpose is often where they meet." },
  { id: "worry", q: "I can't stop worrying", kid: "Notice your breath; you're safe right now.",
    answers: [
      ["Yoga Sutra", "india", "Yoga is stilling the mind's waves (1.2). Steady practice and letting go (abhyasa, vairagya) calm them (1.12)."],
      ["Buddhism", "india", "Mindfulness: notice the worry as a passing thought, without feeding it. The 'second arrow' is the extra pain we add to pain."],
      ["Bhakti", "india", "Surrender the burden: 'Abandon all duties and take refuge in me alone; do not grieve' (Gita 18.66)."],
      ["Stoicism", "west", "Seneca: 'We suffer more often in imagination than in reality.'"],
      ["Judaism", "abr", "'Cast thy burden upon the LORD, and he shall sustain thee' (Psalm 55:22)."],
      ["Christianity", "abr", "'Take therefore no thought for the morrow... Sufficient unto the day is the evil thereof' (Matthew 6:34)."],
      ["Islam", "abr", "'Truly, in the remembrance of God do hearts find rest' (Qur'an 13:28)."]
    ],
    tryThis: "Breathe out longer than you breathe in, ten times, and name five things you can see." },
  { id: "wronged", q: "Someone hurt me", kid: "You don't have to hurt them back to be strong.",
    answers: [
      ["Tirukkural", "india", "Punish those who harm you by doing them a kindness that makes them ashamed (Kural 314)."],
      ["Buddhism", "india", "Hatred never ends by hatred, only by love: an ancient law (Dhammapada 5)."],
      ["Jainism", "india", "'I forgive all beings; may all beings forgive me' (khamemi savve jiva), the Jain prayer of forgiveness."],
      ["Gandhi", "india", "'An eye for an eye only ends up making the whole world blind' (attributed); hate the deed, not the doer."],
      ["Marcus Aurelius", "west", "The best revenge is not to become like the one who wronged you (Meditations 6.6)."],
      ["Judaism", "abr", "'Thou shalt not avenge, nor bear any grudge... but thou shalt love thy neighbour as thyself' (Leviticus 19:18)."],
      ["Christianity", "abr", "'Love your enemies... pray for them which despitefully use you' (Matthew 5:44)."],
      ["Islam", "abr", "Repel evil with what is better, and your enemy may become a close friend (Qur'an 41:34)."]
    ],
    tryThis: "Forgiving isn't saying it was OK. It's deciding not to carry it. Set a boundary, then let the grudge go." },
  { id: "lonely", q: "I feel lonely", kid: "Say hello to someone; they may be lonely too.",
    answers: [
      ["Upanishads", "india", "The same self is in everyone: 'One who sees all beings in the self, and the self in all beings, feels no hatred' (Isha 6), and no real separation."],
      ["Sikhism", "india", "Seva and sangat: serving others and joining the community, as in the langar, where everyone eats together."],
      ["Ubuntu (Africa)", "west", "'I am because we are': we become ourselves through others."],
      ["Aristotle", "west", "Humans are social animals, and friendship is one of life's greatest goods."],
      ["Judaism", "abr", "'It is not good that the man should be alone' (Genesis 2:18); prayer needs a community of ten (minyan)."],
      ["Christianity", "abr", "'Where two or three are gathered together in my name, there am I in the midst of them' (Matthew 18:20)."],
      ["Islam", "abr", "God is 'nearer to him than his jugular vein' (Qur'an 50:16), and the Prophet compared believers to one body: when one part aches, the whole body feels it (Sahih al-Bukhari 6011; Sahih Muslim 2586)."]
    ],
    tryThis: "Do one small kind thing for someone today. Serving is the quickest road to belonging." },
  { id: "jealous", q: "I'm jealous of others", kid: "Their good luck doesn't take away yours.",
    answers: [
      ["Isha Upanishad", "india", "'Do not covet anyone's wealth' (verse 1): everything belongs to the whole."],
      ["Buddhism", "india", "Practise mudita, joy in others' joy, the antidote to envy."],
      ["Yoga Sutra", "india", "Cultivate friendliness to the happy and compassion for the unhappy, and the mind grows calm (1.33)."],
      ["Stoicism", "west", "Others' success is outside your control; your character is not."],
      ["Judaism", "abr", "'Thou shalt not covet' (Exodus 20:17). 'Who is rich? One who is happy with his portion' (Pirkei Avot 4:1)."],
      ["Christianity", "abr", "'Charity envieth not' (1 Corinthians 13:4)."],
      ["Islam", "abr", "'Do not envy one another, do not hate one another, do not turn your backs on one another; be servants of God, as brothers' (Sahih Muslim 2564)."]
    ],
    tryThis: "Congratulate the person you envy, sincerely. It's hard, and it works." }
];

const VERSES = [
  { id: "karma", title: "Your right is to the action", lang: "Sanskrit", voice: "hi-IN", src: "Bhagavad Gita 2.47",
    orig: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    tl: "karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo 'stv akarmaṇi",
    tr: "Your right is to the action alone, never to its fruits. Don't let the fruit be your motive, and don't cling to doing nothing.",
    par: [["Epictetus, Enchiridion 1", "west", "Some things are up to us, and some are not."], ["Ecclesiastes 9:10 (KJV)", "abr", "Whatsoever thy hand findeth to do, do it with thy might."]],
    note: "Both the Gita and the Stoics separate effort from outcome. The Gita adds offering the result to God, which Ecclesiastes' 'do it with thy might' shares in spirit." },
  { id: "deathless", title: "Never born, never dying", lang: "Sanskrit", voice: "hi-IN", src: "Bhagavad Gita 2.20",
    orig: "न जायते म्रियते वा कदाचिन्\nनायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे ॥",
    tl: "na jāyate mriyate vā kadācin\nnāyaṃ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato 'yaṃ purāṇo\nna hanyate hanyamāne śarīre",
    tr: "It is never born, and it never dies. It did not come into being, and will not cease to be. Unborn, eternal, everlasting, ancient, it is not killed when the body is killed.",
    par: [["Plato, Phaedo", "west", "The soul is immortal and imperishable."], ["Qur'an 3:185 (meaning)", "abr", "Every soul shall taste death."]],
    note: "Plato and the Gita both see the soul as deathless. Islam, Judaism and Christianity say the soul is created and lives on by God's will, not by being eternal in itself." },
  { id: "ekam", title: "Truth is one, the wise call it by many names", lang: "Vedic Sanskrit", voice: "hi-IN", src: "Rigveda 1.164.46",
    orig: "इन्द्रं मित्रं वरुणमग्निमाहुरथो दिव्यः स सुपर्णो गरुत्मान् ।\nएकं सद्विप्रा बहुधा वदन्त्यग्निं यमं मातरिश्वानमाहुः ॥",
    tl: "indraṃ mitraṃ varuṇam agnim āhur atho divyaḥ sa suparṇo garutmān\nekaṃ sad viprā bahudhā vadanty agniṃ yamaṃ mātariśvānam āhuḥ",
    tr: "They call it Indra, Mitra, Varuna, Agni, and the heavenly, winged Garutman. Truth is one; the wise speak of it in many ways: they call it Agni, Yama, Matarishvan.",
    par: [["Deuteronomy 6:4 (KJV)", "abr", "Hear, O Israel: The LORD our God is one LORD."], ["Qur'an 112:1 (meaning)", "abr", "Say: He is God, the One."], ["Heraclitus, fragment 32", "west", "The one wise thing is willing and unwilling to be called by the name of Zeus."]],
    note: "All affirm one ultimate reality. The Abrahamic verses reject other gods; the Rigveda sees the many gods as names for the one." },
  { id: "nasadiya", title: "Perhaps he does not know", lang: "Vedic Sanskrit", voice: "hi-IN", src: "Rigveda 10.129.7",
    orig: "इयं विसृष्टिर्यत आबभूव यदि वा दधे यदि वा न ।\nयो अस्याध्यक्षः परमे व्योमन्त्सो अङ्ग वेद यदि वा न वेद ॥",
    tl: "iyaṃ visṛṣṭir yata ābabhūva yadi vā dadhe yadi vā na\nyo asyādhyakṣaḥ parame vyoman so aṅga veda yadi vā na veda",
    tr: "Where this creation came from, whether it was made or not made: the one who watches over it in the highest heaven surely knows. Or perhaps he does not know.",
    par: [["Genesis 1:1–2 (KJV)", "abr", "In the beginning God created the heaven and the earth... and darkness was upon the face of the deep."], ["Socrates, in Plato's Apology", "west", "I know that I do not know."]],
    note: "Genesis answers the question of origins with God's act; the Vedic poet keeps the question open, with a humility Socrates would have liked." },
  { id: "isha", title: "Enjoy by letting go", lang: "Sanskrit", voice: "hi-IN", src: "Isha Upanishad 1",
    orig: "ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥",
    tl: "īśā vāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat\ntena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam",
    tr: "All this, whatever moves in this moving world, is pervaded by the Lord. Enjoy it by letting go. Do not covet anyone's wealth.",
    par: [["Psalm 24:1 (KJV)", "abr", "The earth is the LORD's, and the fulness thereof."], ["Matthew 6:19–20 (KJV)", "abr", "Lay not up for yourselves treasures upon earth... but lay up for yourselves treasures in heaven."], ["Epicurus", "west", "Nothing is enough for the one to whom enough is too little."]],
    note: "Both the Psalm and the Upanishad say everything belongs to the divine, not to us. The Upanishad adds a twist: you can enjoy the world fully because you don't grasp it." },
  { id: "asato", title: "Lead me from darkness to light", lang: "Sanskrit", voice: "hi-IN", src: "Brihadaranyaka Upanishad 1.3.28",
    orig: "असतो मा सद्गमय ।\nतमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ॥",
    tl: "asato mā sad gamaya\ntamaso mā jyotir gamaya\nmṛtyor mā amṛtaṃ gamaya",
    tr: "Lead me from the unreal to the real. Lead me from darkness to light. Lead me from death to immortality.",
    par: [["Psalm 27:1 (KJV)", "abr", "The LORD is my light and my salvation; whom shall I fear?"], ["Qur'an 24:35 (meaning)", "abr", "God is the light of the heavens and the earth."], ["Plato, Republic 7", "west", "The prisoner is led out of the cave into the light of the sun."]],
    note: "Light as truth runs through all of them. In the Upanishad and Plato, you're led to see; in the Psalm and Qur'an, God is the light itself." },
  { id: "tattvamasi", title: "You are That", lang: "Sanskrit", voice: "hi-IN", src: "Chandogya Upanishad 6.8.7",
    orig: "स य एषोऽणिमैतदात्म्यमिदं सर्वं तत्सत्यं स आत्मा तत्त्वमसि श्वेतकेतो ॥",
    tl: "sa ya eṣo 'ṇimaitad ātmyam idaṃ sarvaṃ tat satyaṃ sa ātmā tat tvam asi śvetaketo",
    tr: "That finest essence: the whole world has it as its self. That is the truth. That is the Self. You are That, Shvetaketu.",
    par: [["Luke 17:21 (KJV)", "abr", "The kingdom of God is within you."], ["Qur'an 50:16 (meaning)", "abr", "We are nearer to him than his jugular vein."], ["Meister Eckhart (14th c.)", "west", "The eye with which I see God is the same eye with which God sees me."]],
    note: "All point to the divine at the very centre of a person. The Upanishad goes furthest: not just near or within, but identical. Mainstream Abrahamic faith keeps God and the soul distinct." },
  { id: "satyam", title: "Truth alone triumphs", lang: "Sanskrit", voice: "hi-IN", src: "Mundaka Upanishad 3.1.6 (India's national motto)",
    orig: "सत्यमेव जयते नानृतम्",
    tl: "satyam eva jayate nānṛtam",
    tr: "Truth alone triumphs, not falsehood.",
    par: [["John 8:32 (KJV)", "abr", "And ye shall know the truth, and the truth shall make you free."], ["Qur'an 17:81 (meaning)", "abr", "Truth has come and falsehood has vanished; falsehood is bound to vanish."]],
    note: "Strikingly close in all three. In the Upanishad 'truth' (satya) also means ultimate reality itself." },
  { id: "mother", title: "Earth is my mother", lang: "Vedic Sanskrit", voice: "hi-IN", src: "Atharvaveda 12.1.12",
    orig: "माता भूमिः पुत्रो अहं पृथिव्याः",
    tl: "mātā bhūmiḥ putro ahaṃ pṛthivyāḥ",
    tr: "The Earth is my mother, and I am her child.",
    par: [["Francis of Assisi, Canticle of the Sun (1225)", "west", "Praised be You, my Lord, through our Sister, Mother Earth, who sustains and governs us."], ["Genesis 2:15 (KJV)", "abr", "And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it."]],
    note: "Francis and the Atharvaveda both feel kinship with the earth; Genesis makes humans its caretakers. The Andean Pachamama is another 'Mother Earth' across the world." },
  { id: "matru", title: "Treat your mother as a god", lang: "Sanskrit", voice: "hi-IN", src: "Taittiriya Upanishad 1.11.2",
    orig: "मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ॥",
    tl: "mātṛ-devo bhava, pitṛ-devo bhava, ācārya-devo bhava, atithi-devo bhava",
    tr: "Let your mother be a god to you. Let your father be a god to you. Let your teacher be a god to you. Let your guest be a god to you.",
    par: [["Exodus 20:12 (KJV)", "abr", "Honour thy father and thy mother."], ["Hebrews 13:2 (KJV)", "abr", "Be not forgetful to entertain strangers: for thereby some have entertained angels unawares."], ["Qur'an 17:23 (meaning)", "abr", "Be good to your parents; do not even say 'uff' to them."]],
    note: "Honouring parents and welcoming guests is shared almost word for word. India's tourism slogan 'Atithi Devo Bhava' comes from this verse." },
  { id: "uddhared", title: "Lift yourself up by yourself", lang: "Sanskrit", voice: "hi-IN", src: "Bhagavad Gita 6.5",
    orig: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥",
    tl: "uddhared ātmanātmānaṃ nātmānam avasādayet\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ",
    tr: "Lift yourself up by your own self; don't let yourself sink down. For you alone are your own friend, and you alone are your own enemy.",
    par: [["Qur'an 13:11 (meaning)", "abr", "God does not change the condition of a people until they change what is in themselves."], ["Epictetus, Discourses", "west", "No one is free who is not master of himself."]],
    note: "All three put responsibility on the person. The Qur'an and the Gita both frame it within God's larger order." },
  { id: "yogah", title: "Yoga is stilling the mind", lang: "Sanskrit", voice: "hi-IN", src: "Yoga Sutra 1.2",
    orig: "योगश्चित्तवृत्तिनिरोधः",
    tl: "yogaś citta-vṛtti-nirodhaḥ",
    tr: "Yoga is the stilling of the movements of the mind.",
    par: [["Psalm 46:10 (KJV)", "abr", "Be still, and know that I am God."], ["Blaise Pascal, Pensées (1670)", "west", "All of humanity's problems stem from man's inability to sit quietly in a room alone."]],
    note: "Stillness opens the door in each. In the Psalm, stillness leads to God; in Patanjali, to the seer resting in its own nature." },
  { id: "hatred", title: "Hatred never ends by hatred", lang: "Pali", voice: "hi-IN", src: "Dhammapada 5 (1.5)",
    orig: "Na hi verena verāni sammantīdha kudācanaṃ,\naverena ca sammanti, esa dhammo sanantano.",
    tl: "na hi verena verāni sammantīdha kudācanaṃ\naverena ca sammanti esa dhammo sanantano",
    tr: "Hatred is never calmed by hatred in this world. By non-hatred alone is it calmed. This is an eternal law.",
    par: [["Matthew 5:44 (KJV)", "abr", "Love your enemies, bless them that curse you, do good to them that hate you."], ["Qur'an 41:34 (meaning)", "abr", "Repel evil with what is better, and the one who was your enemy will become like a close friend."], ["Martin Luther King Jr (1957)", "west", "Hate cannot drive out hate; only love can do that."]],
    note: "One of the most widely shared teachings on earth. King's line is almost a translation of the Buddha's." },
  { id: "mind", title: "Mind comes first", lang: "Pali", voice: "hi-IN", src: "Dhammapada 1 (1.1)",
    orig: "Manopubbaṅgamā dhammā, manoseṭṭhā manomayā;\nmanasā ce paduṭṭhena, bhāsati vā karoti vā,\ntato naṃ dukkhamanveti, cakkaṃva vahato padaṃ.",
    tl: "manopubbaṅgamā dhammā manoseṭṭhā manomayā\nmanasā ce paduṭṭhena bhāsati vā karoti vā\ntato naṃ dukkham anveti cakkaṃ va vahato padaṃ",
    tr: "Mind comes before all things; mind is their chief; they are made by mind. If you speak or act with a corrupted mind, suffering follows you, as the wheel follows the ox's foot.",
    par: [["Proverbs 23:7 (KJV)", "abr", "For as he thinketh in his heart, so is he."], ["Marcus Aurelius, Meditations 4.3", "west", "The universe is change; our life is what our thoughts make it."]],
    note: "All say that our inner state shapes our world. The Dhammapada adds cause and effect: suffering follows as surely as a cartwheel follows the ox." },
  { id: "jiva", title: "Souls help one another", lang: "Sanskrit", voice: "hi-IN", src: "Tattvartha Sutra 5.21 (the Jain motto)",
    orig: "परस्परोपग्रहो जीवानाम्",
    tl: "parasparopagraho jīvānām",
    tr: "Living beings exist to help one another.",
    par: [["1 Corinthians 12:26 (KJV)", "abr", "And whether one member suffer, all the members suffer with it."], ["Ubuntu (Southern Africa)", "west", "A person is a person through other persons."]],
    note: "Paul's 'one body' and Ubuntu are about human community; the Jain motto includes every living being, down to plants and insects." },
  { id: "kural1", title: "As 'A' is first of letters", lang: "Tamil", voice: "ta-IN", src: "Tirukkural 1 (Tiruvalluvar)",
    orig: "அகர முதல எழுத்தெல்லாம் ஆதி\nபகவன் முதற்றே உலகு.",
    tl: "akara mutala eḻuttellām āti\npakavaṉ mutaṟṟē ulaku",
    tr: "As the letter 'A' is the first of all letters, so the Primal Lord is the first of the world.",
    par: [["Revelation 22:13 (KJV)", "abr", "I am Alpha and Omega, the beginning and the end, the first and the last."], ["Aristotle, Metaphysics 12", "west", "There is a first, unmoved mover."]],
    note: "The Tirukkural and Revelation both use the alphabet's first letter for God. The Kural is claimed by Hindus, Jains and others alike, a book for everyone." },
  { id: "kural314", title: "Punish with kindness", lang: "Tamil", voice: "ta-IN", src: "Tirukkural 314",
    orig: "இன்னாசெய் தாரை ஒறுத்தல் அவர்நாண\nநன்னயஞ் செய்து விடல்.",
    tl: "iṉṉācey tārai oṟuttal avarnāṇa\nnaṉṉayañ ceytu viṭal",
    tr: "The way to punish those who harm you is to do them such good that they feel ashamed, and then to forget both.",
    par: [["Romans 12:20 (KJV)", "abr", "If thine enemy hunger, feed him... for in so doing thou shalt heap coals of fire on his head."], ["Qur'an 41:34 (meaning)", "abr", "Repel evil with what is better."]],
    note: "A remarkably close match with Paul's letter. The Kural adds: then forget both the harm and your kindness." },
  { id: "mulmantar", title: "One Creator", lang: "Gurmukhi (Punjabi)", voice: "pa-IN", src: "Mul Mantar, opening of the Guru Granth Sahib (Guru Nanak)",
    orig: "ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ\nਅਕਾਲ ਮੂਰਤਿ ਅਜੂਨੀ ਸੈਭੰ ਗੁਰ ਪ੍ਰਸਾਦਿ ॥",
    tl: "ik oankār sat nām karatā purakh nirbhau nirvair\nakāl mūrat ajūnī saibhan gur prasād",
    tr: "One Creator. Truth is the Name. The Maker, without fear, without hate, timeless in form, never born, self-existent, known by the Guru's grace.",
    par: [["Qur'an 112 (meaning)", "abr", "Say: He is God, the One, the Eternal. He neither begets nor is born, and there is none like Him."], ["Deuteronomy 6:4 (KJV)", "abr", "The LORD our God is one LORD."]],
    note: "The Mul Mantar and Sura 112 are very close: one God, unborn, beyond comparison. Sikhism differs by accepting karma, rebirth and God's presence in all creation." },
  { id: "kabir", title: "I went looking for the bad", lang: "Hindi (Sadhukkadi)", voice: "hi-IN", src: "A doha of Kabir",
    orig: "बुरा जो देखन मैं चला, बुरा न मिलिया कोय ।\nजो दिल खोजा आपना, मुझसे बुरा न कोय ॥",
    tl: "burā jo dekhan maiṃ calā, burā na miliyā koy\njo dil khojā āpanā, mujhse burā na koy",
    tr: "I went out looking for a bad person, and found none. When I searched my own heart, I found no one worse than me.",
    par: [["Matthew 7:3 (KJV)", "abr", "And why beholdest thou the mote that is in thy brother's eye, but considerest not the beam that is in thine own eye?"], ["The Delphic maxim", "west", "Know thyself."]],
    note: "Kabir and Jesus make the same point with humour: look at yourself before judging others." }
];

// Lesser-known stories from the Bible and the Hadith, each with an Indian parallel.
// Hadith: collection and number (sunnah.com numbering) with grading; Bible: book, chapter and verse.
const HIDDEN = [
  { id: "dog", faith: "Islam · Hadith", title: "The sinner who gave water to a dog", src: "Sahih al-Bukhari 3467; Sahih Muslim 2245 (graded sahih, authentic)",
    text: "The Prophet told of a woman known as a prostitute who passed a well on a hot day and saw a dog circling it, its tongue hanging out, nearly dying of thirst. She took off her leather sock, tied it to her headscarf, drew up water and gave the dog a drink. God forgave her for it.",
    lesson: "One act of mercy to an animal outweighed a lifetime of judgement from others. In a companion hadith (Bukhari 3482; Muslim 2242), a woman is punished for locking up a cat until it starved.",
    india: ["Yudhishthira and the dog", "At the end of the Mahabharata (Mahaprasthanika Parva), Yudhishthira refuses to enter heaven without the stray dog that followed him, saying he will not abandon one who is devoted to him. The dog turns out to be Dharma itself. Jains, too, build bird hospitals and water troughs for animals."] },
  { id: "cave", faith: "Islam · Hadith", title: "Three men trapped in a cave", src: "Sahih al-Bukhari 2272; Sahih Muslim 2743 (sahih)",
    text: "Three travellers sheltered in a cave, and a rock rolled down and sealed it. They agreed that each would pray by naming one good deed done purely for God. The first had once stood all night holding milk for his sleeping parents rather than wake them. The second had walked away from a wrong he could easily have done. The third had kept a worker's unpaid wages, invested them, and handed back the whole herd they had grown into. With each prayer the rock moved a little, until they walked free.",
    lesson: "A sincere deed, done when no one is watching, has power.",
    india: ["The 'act of truth'", "Indian stories know a similar power, the 'act of truth' (satya-kriya). In the Angulimala Sutta (Majjhima Nikaya 86), the reformed bandit Angulimala helps a woman in a difficult birth by solemnly declaring the truth of his new harmless life, and she and her baby are safe. Savitri wins back her husband from Death by the force of her truthfulness."] },
  { id: "hundred", faith: "Islam · Hadith", title: "The man who killed a hundred people", src: "Sahih al-Bukhari 3470; Sahih Muslim 2766 (sahih)",
    text: "A man had killed 99 people. He asked a monk whether he could still be forgiven; the monk said no, so he killed him too. Then he asked a scholar, who said: yes, nothing stands between you and repentance, but leave this land and go to a town where good people worship God. He set out, and died on the way. The angels of mercy and of punishment argued over him. They were told to measure the distance: he was found to be closer to the good town, and was forgiven.",
    lesson: "Turning around and starting the journey counts, even if you don't finish it.",
    india: ["Angulimala and Valmiki", "Angulimala, a killer who wore a garland of his victims' fingers, met the Buddha, changed and became a monk (Majjhima Nikaya 86). Tradition says Valmiki, the first poet, was once a highway robber named Ratnakara."] },
  { id: "sick", faith: "Islam · Hadith qudsi", title: "'I was sick, and you did not visit me'", src: "Sahih Muslim 2569 (sahih)",
    text: "On the Day of Resurrection, God will say: 'Son of Adam, I was sick and you did not visit me.' 'Lord, how could I visit you, when you are the Lord of the worlds?' 'Didn't you know that my servant was sick, and you didn't visit him? Had you visited him, you would have found me with him.' The same is said of the hungry and the thirsty.",
    lesson: "Serving people in need is meeting God. Matthew 25:35–40 says almost the same: 'Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.'",
    india: ["'Serve people as God'", "Ramakrishna taught 'shiva jnane jiva seva', serve living beings knowing them to be God, and Vivekananda built the Ramakrishna Mission on it. Sikhs see seva in the langar as service of God."] },
  { id: "ihsan", faith: "Islam · Hadith", title: "A stranger in white", src: "Sahih Muslim 8 (the Hadith of Gabriel; also Sahih al-Bukhari 50)",
    text: "A man in brilliant white clothes, with no sign of travel on him, sat knee to knee with the Prophet and asked: what is Islam? What is faith? What is excellence (ihsan)? The answer to the last: 'To worship God as though you see Him; and if you do not see Him, He truly sees you.' After he left, the Prophet told his companions it was the angel Gabriel, come to teach them their religion.",
    lesson: "Religion in three layers: practice, belief, and an inner awareness of the divine in every moment.",
    india: ["The Gita's three paths and seeing God everywhere", "Like karma, bhakti and jnana yoga, it moves from action to faith to inner vision. 'One who sees me everywhere and sees everything in me, I am never lost to them' (Gita 6.30)."] },
  { id: "donkey", faith: "Judaism and Christianity · Bible", title: "The donkey who saw the angel", src: "Numbers 22:21–35",
    text: "The prophet Balaam rode his donkey to curse Israel for a king who had paid him. Three times the donkey swerved off the road, crushed his foot against a wall and finally lay down; three times Balaam beat it. Then the donkey spoke: 'What have I done unto thee, that thou hast smitten me these three times?' Only then did Balaam's eyes open, and he saw an angel with a drawn sword blocking the road. The animal had seen what the prophet could not.",
    lesson: "Wisdom can come from the humblest teacher, if we stop being too proud to see it.",
    india: ["Dattatreya's 24 teachers", "In the Bhagavata Purana (11.7–9), the sage Dattatreya tells a king he learned from 24 teachers, including the earth, the python, the moth, the honeybee, a pigeon and a child."] },
  { id: "daughters", faith: "Judaism and Christianity · Bible", title: "Five sisters who changed the law", src: "Numbers 27:1–11",
    text: "Mahlah, Noa, Hoglah, Milcah and Tirzah, the daughters of Zelophehad, had no brothers. Under the custom, their father's land would pass out of the family. They stood before Moses, the priests and the whole assembly and asked: why should our father's name vanish because he had no son? Give us a possession. Moses took their case to God, and the answer came: 'The daughters of Zelophehad speak right.' The law was changed so that daughters could inherit.",
    lesson: "One of the oldest stories of women publicly arguing for their rights, and winning.",
    india: ["Gargi, Maitreyi and Ubhaya Bharati", "In the Brihadaranyaka Upanishad, Gargi questions Yajnavalkya before the king's court, and Maitreyi asks for wisdom instead of property; in Shankara's legend, Ubhaya Bharati judges the greatest debate of her age."] },
  { id: "midwives", faith: "Judaism and Christianity · Bible", title: "The midwives who said no to Pharaoh", src: "Exodus 1:15–21",
    text: "Pharaoh ordered two Hebrew midwives, Shiphrah and Puah, to kill every baby boy they delivered. They quietly refused, and when questioned, told Pharaoh the Hebrew women gave birth before the midwives could arrive. 'Therefore God dealt well with the midwives.' Their names are recorded; Pharaoh's isn't.",
    lesson: "Often called the first recorded act of civil disobedience: ordinary women refusing an unjust order.",
    india: ["Prahlada and satyagraha", "The boy Prahlada refused his father, the demon-king Hiranyakashipu, who ordered him to stop worshipping Vishnu (Bhagavata Purana, book 7). Gandhi called Prahlada an early satyagrahi."] },
  { id: "solomon", faith: "Judaism and Christianity · Bible", title: "Solomon's wish", src: "1 Kings 3:5–12",
    text: "God appeared to the young King Solomon in a dream: 'Ask what I shall give thee.' Solomon didn't ask for riches, long life or the death of his enemies. He asked for 'an understanding heart' to judge his people well. God was pleased, and gave him wisdom, and the riches and honour he hadn't asked for too.",
    lesson: "What you ask for shows who you are.",
    india: ["Nachiketa's choice", "In the Katha Upanishad, Death offers the boy Nachiketa wealth, long life, kingdoms and pleasures if he will drop his question about what lies beyond death. Nachiketa refuses them all: 'Keep your horses and your songs; I want to know.' Death, impressed, teaches him the self."] },
  { id: "voice", faith: "Judaism and Christianity · Bible", title: "The still small voice", src: "1 Kings 19:11–13",
    text: "The prophet Elijah, exhausted and hunted, hid in a cave on Mount Horeb. A great wind tore at the mountains, but God was not in the wind. Then an earthquake, but God was not in the earthquake. Then a fire, but God was not in the fire. 'And after the fire a still small voice.' When Elijah heard it, he wrapped his face in his cloak and went out to meet God.",
    lesson: "The divine is found less in spectacle than in quiet.",
    india: ["The Kena Upanishad and yoga", "The Kena Upanishad says Brahman is 'that which the mind cannot think, but by which the mind thinks'; Patanjali defines yoga as stilling the mind (Yoga Sutra 1.2), so the seer can rest in its own nature."] },
  { id: "jonah", faith: "Judaism and Christianity · Bible", title: "Jonah's plant and the city's cattle", src: "Jonah 4:5–11",
    text: "Most people remember the big fish. Fewer know the ending. Jonah, angry that God had spared the enemy city of Nineveh, sat outside it to sulk. God grew a plant to shade him, then let a worm kill it, and Jonah was furious about the plant. God answered: you pity a plant you didn't even grow; should I not spare Nineveh, with more than 120,000 people 'that cannot discern between their right hand and their left hand; and also much cattle?'",
    lesson: "The book ends with a question: God's mercy reaches even your enemies, and their animals.",
    india: ["Ahimsa for all beings", "The Jain motto 'souls help one another' and the Buddha's 'hatred never ends by hatred' make the same widening of mercy, to strangers, enemies and every living thing."] }
];

const EXTRA = {
  debate: { prefix: "d-", label: "Great debate", items: DEBATES, title: x => x.q },
  life: { prefix: "l-", label: "Life question", items: LIFE, title: x => x.q },
  verse: { prefix: "v-", label: "Original verse", items: VERSES, title: x => x.title },
  hidden: { prefix: "h-", label: "Lesser-known story", items: HIDDEN, title: x => x.title }
};

(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const GROUP = { india: "India", west: "Western philosophy", abr: "Abrahamic faiths" };
  const list = rows => `<ul class="views">${rows.map(([w, t]) => `<li><b>${esc(w)}</b><span>${esc(t)}</span></li>`).join("")}</ul>`;

  EXTRA.debate.render = x => `
    <div class="kind">Great debate</div><h2 id="mTitle">${esc(x.q)}</h2>
    <p class="big kid">${esc(x.kid)}</p>
    <details class="sec" open><summary>India's schools answer</summary>${list(x.india)}</details>
    <details class="sec" open><summary>Western philosophy answers</summary>${list(x.west)}</details>
    <details class="sec" open><summary>Judaism, Christianity and Islam answer</summary>${list(x.abr)}</details>
    <div class="alike"><b>Where they meet:</b> ${esc(x.meet)}</div>
    <div class="differ"><b>Where they split:</b> ${esc(x.split)}</div>`;
  EXTRA.debate.plain = x => [x.q, "", "India:", ...x.india.map(r => `• ${r[0]}: ${r[1]}`), "", "Western philosophy:", ...x.west.map(r => `• ${r[0]}: ${r[1]}`), "", "Abrahamic faiths:", ...x.abr.map(r => `• ${r[0]}: ${r[1]}`), "", "Where they meet: " + x.meet, "Where they split: " + x.split, ""].join("\n");

  EXTRA.life.render = x => `
    <div class="kind">Life question</div><h2 id="mTitle">“${esc(x.q)}”</h2>
    <p class="big kid">${esc(x.kid)}</p>
    ${["india", "west", "abr"].map(g => { const rows = x.answers.filter(a => a[1] === g); return rows.length ? `<details class="sec" open><summary>${GROUP[g]}</summary>${list(rows.map(a => [a[0], a[2]]))}</details>` : ""; }).join("")}
    <div class="analogy"><b>Try this:</b> ${esc(x.tryThis)}</div>`;
  EXTRA.life.plain = x => [`"${x.q}"`, "", ...x.answers.map(a => `• ${a[0]} (${GROUP[a[1]]}): ${a[2]}`), "", "Try this: " + x.tryThis, ""].join("\n");

  EXTRA.verse.render = x => `
    <div class="kind">Original verse · ${esc(x.lang)}</div><h2 id="mTitle">${esc(x.title)}</h2>
    <div class="src-line">${esc(x.src)}</div>
    <blockquote class="orig" lang="${esc(x.voice.split("-")[0])}">${esc(x.orig).replace(/\n/g, "<br>")}</blockquote>
    <p class="translit">${esc(x.tl).replace(/\n/g, "<br>")}</p>
    <button class="say" data-say="${esc(x.id)}">▶ Listen</button> <small class="muted">Computer voice where your device has one; pronunciation is approximate.</small>
    <h3>In plain English</h3><p class="big">${esc(x.tr)}</p>
    <details class="sec" open><summary>Echoes in the West and the Abrahamic scriptures</summary>
      ${list(x.par.map(p => [`${p[0]} · ${GROUP[p[1]] || ""}`, p[2]]))}</details>
    <div class="analogy"><b>Alike and different:</b> ${esc(x.note)}</div>
    <p class="src">Translation by Bridges of Thought, free to reuse. Bible lines from the King James Version (public domain); Qur'an lines are plain renderings of the meaning.</p>`;
  EXTRA.verse.plain = x => [x.title, x.src, "", x.orig, "", x.tl, "", x.tr, "", ...x.par.map(p => `• ${p[0]}: ${p[2]}`), "", x.note, ""].join("\n");

  EXTRA.hidden.render = x => `
    <div class="kind">Lesser-known story · ${esc(x.faith)}</div><h2 id="mTitle">${esc(x.title)}</h2>
    <div class="src-line">Source: ${esc(x.src)}</div>
    <p class="story-p">${esc(x.text)}</p>
    <div class="analogy"><b>What it teaches:</b> ${esc(x.lesson)}</div>
    <details class="sec" open><summary>An Indian parallel: ${esc(x.india[0])}</summary><p>${esc(x.india[1])}</p></details>`;
  EXTRA.hidden.plain = x => [x.title, x.faith, "Source: " + x.src, "", x.text, "", "What it teaches: " + x.lesson, "", "Indian parallel, " + x.india[0] + ": " + x.india[1], ""].join("\n");

  // ---------- Story mode artwork: simple silhouettes on a sky ----------
  const ink = "rgba(30,20,10,.62)";
  const hills = `<path d="M0 250 Q120 200 240 235 T480 225 T800 240 V300 H0Z" fill="rgba(30,20,10,.28)"/><path d="M0 270 Q160 240 320 262 T640 255 T800 268 V300 H0Z" fill="rgba(30,20,10,.45)"/>`;
  const motif = {
    fire: `<rect x="350" y="215" width="100" height="30" rx="4" fill="${ink}"/><path d="M400 120 C430 160 455 175 440 215 H360 C345 175 375 165 400 120Z" fill="#ffd27a"/><path d="M400 150 C415 175 425 190 418 215 H382 C376 190 388 178 400 150Z" fill="#ff8c2a"/>`,
    stars: Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 800}" cy="${(i * 89) % 190 + 10}" r="${i % 5 ? 1.4 : 2.6}" fill="#fff" opacity="${0.5 + (i % 3) * 0.2}"/>`).join("") + `<circle cx="620" cy="70" r="26" fill="#f4f1de" opacity=".9"/><circle cx="380" cy="232" r="9" fill="${ink}"/><path d="M372 242 h16 l6 20 h-28z" fill="${ink}"/>`,
    forest: [120, 210, 560, 650, 720].map((x, i) => `<path d="M${x} ${230 - i % 2 * 20} l-40 60 h80z M${x} ${190 - i % 2 * 20} l-32 55 h64z" fill="${ink}"/>`).join("") + `<path d="M400 130 C330 130 300 180 320 230 H480 C500 180 470 130 400 130Z" fill="${ink}"/><rect x="394" y="220" width="12" height="40" fill="${ink}"/><circle cx="360" cy="246" r="8" fill="${ink}"/><circle cx="440" cy="246" r="8" fill="${ink}"/>`,
    wheel: `<g transform="translate(400 150)" fill="none" stroke="${ink}" stroke-width="7"><circle r="70"/><circle r="12" fill="${ink}"/>${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="0" x2="${(70 * Math.cos(i * Math.PI / 4)).toFixed(1)}" y2="${(70 * Math.sin(i * Math.PI / 4)).toFixed(1)}"/>`).join("")}</g>`,
    mountain: `<path d="M180 260 L330 90 L420 190 L500 120 L650 260Z" fill="${ink}"/><path d="M330 90 L360 125 L340 120 L320 132Z" fill="#fff" opacity=".8"/>`,
    pillar: `<rect x="388" y="90" width="24" height="170" fill="${ink}"/><path d="M372 90 h56 l-8 -18 h-40z" fill="${ink}"/><g transform="translate(400 52)" fill="none" stroke="${ink}" stroke-width="4"><circle r="18"/>${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="0" x2="${(18 * Math.cos(i * Math.PI / 3)).toFixed(1)}" y2="${(18 * Math.sin(i * Math.PI / 3)).toFixed(1)}"/>`).join("")}</g>`,
    chariot: `<path d="M300 200 h190 l20 -40 h-40 v-60 l40 -10 v-10 h-6 l-40 10 v70 h-150z" fill="${ink}"/><g fill="none" stroke="${ink}" stroke-width="7"><circle cx="340" cy="225" r="32"/><circle cx="450" cy="225" r="32"/></g><path d="M510 200 l110 -10 l30 -50 l15 10 l-25 55 l20 40 h-14 l-20 -30 l-40 0 l-12 30 h-14 l10 -35 l-60 5z" fill="${ink}"/>`,
    scroll: `<path d="M260 120 Q400 90 400 120 Q400 90 540 120 V250 Q400 220 400 250 Q400 220 260 250Z" fill="#fff8e6" stroke="${ink}" stroke-width="5"/>${[140, 160, 180, 200, 220].map(y => `<line x1="285" y1="${y}" x2="380" y2="${y - 8}" stroke="${ink}" stroke-width="3"/><line x1="420" y1="${y - 8}" x2="515" y2="${y}" stroke="${ink}" stroke-width="3"/>`).join("")}`,
    temple: `<path d="M340 260 V160 Q400 40 460 160 V260Z" fill="${ink}"/><rect x="250" y="200" width="300" height="60" fill="${ink}"/>${[275, 315, 485, 525].map(x => `<rect x="${x - 6}" y="215" width="12" height="45" fill="rgba(255,255,255,.35)"/>`).join("")}<rect x="388" y="215" width="24" height="45" rx="12" fill="rgba(255,255,255,.35)"/>`,
    lotus: `<g transform="translate(400 215)" fill="${ink}">${[-60, -30, 0, 30, 60].map(a => `<path transform="rotate(${a})" d="M0 0 C-22 -40 -12 -85 0 -100 C12 -85 22 -40 0 0Z"/>`).join("")}<ellipse cx="0" cy="8" rx="120" ry="12" fill="rgba(30,20,10,.35)"/></g>`,
    lamp: `<path d="M330 220 Q400 270 470 220 Q400 235 330 220Z" fill="${ink}"/><path d="M400 130 C420 160 425 185 400 215 C375 185 380 160 400 130Z" fill="#ffd27a"/><circle cx="400" cy="185" r="70" fill="#ffd27a" opacity=".18"/>`,
    globe: `<g transform="translate(400 150)" fill="none" stroke="${ink}" stroke-width="5"><circle r="85"/><ellipse rx="40" ry="85"/><line x1="-85" y1="0" x2="85" y2="0"/><path d="M-75 -40 H75 M-75 40 H75"/></g>`,
    people: [250, 310, 370, 430, 490, 550].map((x, i) => `<circle cx="${x}" cy="${178 - (i % 2) * 6}" r="13" fill="${ink}"/><path d="M${x - 16} ${262} l6 -66 h20 l6 66z" fill="${ink}"/>`).join("") + `<line x1="235" y1="262" x2="250" y2="200" stroke="${ink}" stroke-width="5"/>`,
    sunrise: `<circle cx="400" cy="250" r="90" fill="#fff3c4" opacity=".95"/>${Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i + 1) * Math.PI / 10; return `<line x1="${(400 + 110 * Math.cos(a)).toFixed(0)}" y1="${(250 + 110 * Math.sin(a)).toFixed(0)}" x2="${(400 + 150 * Math.cos(a)).toFixed(0)}" y2="${(250 + 150 * Math.sin(a)).toFixed(0)}" stroke="#fff3c4" stroke-width="5" stroke-linecap="round"/>`; }).join("")}`
  };
  const art = (s, i) => `<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(s.title)}">
    <defs><linearGradient id="sky${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient></defs>
    <rect width="800" height="300" fill="url(#sky${i})"/>${s.art === "stars" ? "" : `<circle cx="660" cy="70" r="34" fill="#fff" opacity=".35"/>`}${motif[s.art] || ""}${hills}</svg>`;

  // ---------- Speech for verses ----------
  function say(id) {
    const v = VERSES.find(x => x.id === id); if (!v) return;
    const S = window.speechSynthesis; if (!S) { alertish("Your browser can't read aloud."); return; }
    S.cancel();
    const u = new SpeechSynthesisUtterance(v.orig.replace(/[।॥|]/g, ","));
    u.lang = v.voice; u.rate = 0.8;
    const voice = S.getVoices().find(vo => vo.lang && vo.lang.toLowerCase().startsWith(v.voice.slice(0, 2)));
    if (voice) u.voice = voice; else { u.text = v.tl; u.lang = "en-IN"; }
    S.speak(u);
  }
  let alertish = () => {};

  window.EXPLORE_INIT = function (api) {
    const $ = s => document.querySelector(s);
    alertish = api.toast;
    document.addEventListener("click", ev => { const b = ev.target.closest("[data-say]"); if (b) say(b.dataset.say); });

    // Section cards
    $("#debateCards").innerHTML = DEBATES.map(d => `<button class="card qcard" data-open="d-${d.id}"><b>${esc(d.q)}</b><span class="kid">${esc(d.kid)}</span><span class="more">India, the West and the Abrahamic faiths →</span></button>`).join("");
    $("#lifeCards").innerHTML = LIFE.map(l => `<button class="chip big-chip" data-open="l-${l.id}" style="--c:#c9822b">“${esc(l.q)}”</button>`).join("");
    $("#hiddenCards").innerHTML = HIDDEN.map(h => `<button class="card qcard" data-open="h-${h.id}"><span class="vlang">${esc(h.faith)}</span><b>${esc(h.title)}</b><small>${esc(h.src.split(" (")[0])}</small><span class="more">With an Indian parallel: ${esc(h.india[0])} →</span></button>`).join("");
    $("#verseCards").innerHTML = VERSES.map(v => `<button class="card vcard" data-open="v-${v.id}"><span class="vlang">${esc(v.lang)}</span><span class="vorig" lang="${esc(v.voice.split("-")[0])}">${esc(v.orig.split("\n")[0])}</span><b>${esc(v.title)}</b><small>${esc(v.src)}</small></button>`).join("");

    // Story mode
    const st = $("#storyMode"), stage = $("#stStage");
    $("#storyChapters").innerHTML = SCENES.map((s, i) => `<button class="chapter" data-scene="${i}"><span>${esc(s.y)}</span><b>${esc(s.title)}</b></button>`).join("");
    let at = 0, lastFocus = null;
    function show(i) {
      at = Math.max(0, Math.min(SCENES.length - 1, i));
      const s = SCENES[at];
      stage.innerHTML = `<div class="st-art">${art(s, at)}</div>
        <div class="st-text"><div class="st-year">${esc(s.y)} · Scene ${at + 1} of ${SCENES.length}</div>
          <h2>${esc(s.title)}</h2><p class="adult">${esc(s.text)}</p><p class="kid st-kid">${esc(s.kid)}</p>
          <div class="st-meanwhile"><div><b>Meanwhile in the West</b><p>${esc(s.west)}</p></div><div><b>In the Abrahamic world</b><p>${esc(s.abr)}</p></div></div>
          ${s.open === "map" ? `<a class="link" href="#map" data-story-close>Explore the bridge map →</a>` : `<button class="link" data-open="${esc(s.open)}">Read more about this →</button>`}</div>`;
      $("#stBar").style.width = ((at + 1) / SCENES.length * 100) + "%";
      $("#stPrev").disabled = at === 0; $("#stNext").textContent = at === SCENES.length - 1 ? "Finish ✓" : "Next ›";
      stage.scrollTop = 0;
      try { history.replaceState(null, "", "#s-" + (at + 1)); } catch (e) {}
    }
    function begin(i) { lastFocus = document.activeElement; st.hidden = false; document.documentElement.classList.add("noscroll"); show(i); $("#stNext").focus(); }
    function end() { st.hidden = true; if (document.getElementById("modal").hidden) document.documentElement.classList.remove("noscroll"); try { history.replaceState(null, "", location.pathname + location.search + "#story"); } catch (e) {} if (lastFocus && lastFocus.focus) lastFocus.focus(); }
    $("#storyStart").onclick = () => begin(0);
    document.addEventListener("click", ev => {
      const c = ev.target.closest("[data-scene]"); if (c) begin(+c.dataset.scene);
      if (ev.target.closest("[data-story-close]")) end();
    });
    $("#stPrev").onclick = () => show(at - 1);
    $("#stNext").onclick = () => at === SCENES.length - 1 ? end() : show(at + 1);
    $("#stClose").onclick = end;
    document.addEventListener("keydown", ev => {
      if (st.hidden || !document.getElementById("modal").hidden) return;
      if (ev.key === "ArrowRight") show(at + 1);
      if (ev.key === "ArrowLeft") show(at - 1);
      if (ev.key === "Escape") end();
    }, true);
    let tx = null;
    stage.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 60) show(at + (dx < 0 ? 1 : -1)); tx = null; });
    const m = location.hash.match(/^#s-(\d+)$/); if (m) begin(+m[1] - 1);
  };
})();
