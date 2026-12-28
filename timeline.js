// Timeline of Indian philosophies. Years are approximate; negative = BCE.
// Ancient dates are scholarly estimates and are often debated. Stories marked "tradition says"
// are traditional accounts, not checked history.
const TIMELINE_ERAS = [
  { name: "Vedic age", from: -1500, to: -500 },
  { name: "Age of the Buddha and the sutras", from: -500, to: 300 },
  { name: "Classical debates", from: 300, to: 1200 },
  { name: "Bhakti and later schools", from: 1200, to: 1800 },
  { name: "Modern", from: 1800, to: 2026 }
];

// The big story, shown when the reader taps "Why did new schools keep arising?"
const STORY = [
  { h: "1. Hymns for a living universe (c. 1500–1000 BCE)",
    p: "The earliest layer is the Rigveda: over a thousand hymns, composed by poet-families in the north-west and memorised word for word. Its world is full of powers (fire, dawn, storm, rain) held together by rta, a cosmic order. People kept that order going through yajna, offerings into fire. Philosophy here is mostly wonder: hymns ask who made the world and even admit nobody may know." },
  { h: "2. Turning inward (c. 800–500 BCE)",
    p: "As settled kingdoms grew along the Ganga, some thinkers felt that elaborate rituals missed the point. In forest retreats and royal courts, the Upanishads asked: who is the one doing the ritual? Their answer, that the self within (Atman) is the same as the reality behind everything (Brahman), moved the sacred from the fire altar to the human heart. Kings like Janaka sometimes taught the priests." },
  { h: "3. The wanderers' revolution (c. 600–400 BCE)",
    p: "Cities, trade and money spread quickly in north India, and with them new questions and new freedoms. Wandering ascetics called shramanas left home to seek truth by their own effort, rejecting the priests' monopoly. Out of this ferment came the Buddha, Mahavira, the fatalist Ajivikas and the materialist Charvakas. All of them questioned the Vedas, caste privilege and animal sacrifice, in very different ways." },
  { h: "4. Answering back: the classical schools (c. 200 BCE – 800 CE)",
    p: "The Vedic side had to respond with arguments, not just authority. Each school wrote a short, memorable text of sutras (aphorisms), then centuries of commentary. Nyaya sharpened logic, Vaisheshika explained the physical world, Samkhya mapped mind and matter, Yoga gave a meditation method, Mimamsa defended the Vedas as eternal, and Vedanta interpreted the Upanishads. Buddhists and Jains built equally sophisticated systems, and they all argued with each other in public debates. That competition is why Indian philosophy became so precise." },
  { h: "5. One reality, three readings (c. 700–1300 CE)",
    p: "Vedanta split into rival schools over a single question: how is the self related to God and the world? Shankara said they're not-two (Advaita), and the world of many things is appearance. Ramanuja said the world and souls are real, like God's body (Vishishtadvaita). Madhva said God, souls and matter are forever distinct (Dvaita). Each was partly a reply to the one before." },
  { h: "6. Philosophy in song (c. 600–1700 CE)",
    p: "Starting with Tamil poet-saints and spreading across India, the bhakti movements put love of God above rank, learning and ritual, and they did it in local languages that ordinary people spoke. Weavers, cobblers, women and kings sang side by side. Kabir and Guru Nanak went further and questioned the walls between Hindu and Muslim. Sikhism grew from this soil into a distinct faith." },
  { h: "7. Meeting the modern world (1800 – today)",
    p: "Under British rule, with printing presses, Western schools and missionaries' criticism, Indians re-examined their own traditions. Reformers like Ram Mohan Roy, Dayananda and Narayana Guru fought caste and superstition; Vivekananda and Aurobindo presented Vedanta to the world; Gandhi turned the Gita and Jain non-violence into a method of political struggle; Ambedkar returned to Buddhism as a path of equality. Old ideas became tools for freedom and justice." }
];

// Schools at a glance: why they differ.
const GLANCE = {
  cols: ["School", "Accepts the Vedas?", "Is there a God?", "What is the self?", "Is the world real?", "How do we know?", "The way to freedom"],
  rows: [
    ["Charvaka", "No", "No", "Just the living body", "Yes, only matter", "Perception only", "No afterlife: live well and wisely now"],
    ["Ajivika", "No", "No", "Souls exist", "Yes, but fixed by fate", "—", "Fate runs its course over many lives"],
    ["Jainism", "No", "No creator; perfected souls are guides", "Countless eternal souls (jiva)", "Yes, but many-sided", "Perception, inference, scripture", "Right faith, knowledge and conduct; strict non-violence"],
    ["Buddhism", "No", "No creator needed", "No permanent self", "A flowing process of causes", "Perception and inference", "The Eightfold Path to nirvana"],
    ["Nyaya–Vaisheshika", "Yes", "Yes, a designer God (in later Nyaya)", "Many real selves", "Yes, built from atoms", "Perception, inference, comparison, testimony", "Correct knowledge of reality"],
    ["Samkhya", "Yes", "Not needed", "Many pure witnesses (purusha)", "Yes, nature (prakriti)", "Perception, inference, testimony", "Seeing the witness as separate from nature"],
    ["Yoga", "Yes", "Ishvara, a special guiding soul", "Many pure witnesses", "Yes", "Same as Samkhya", "Eight limbs of practice; stilling the mind"],
    ["Mimamsa", "Yes, above all", "Not needed (early Mimamsa)", "Many eternal selves", "Yes", "Six means, scripture central", "Doing Vedic duty correctly"],
    ["Advaita Vedanta", "Yes", "Brahman; a personal God at the everyday level", "One self, identical with Brahman", "Appearance (maya)", "Six means; the Upanishads are decisive", "Knowledge that you are Brahman"],
    ["Vishishtadvaita", "Yes", "Vishnu, loving and personal", "Many real souls, parts of God", "Yes, God's body", "Perception, inference, scripture", "Devotion and surrender"],
    ["Dvaita", "Yes", "Vishnu, wholly distinct", "Many souls, forever distinct", "Yes", "Perception, inference, scripture", "Devotion and God's grace"]
  ]
};

const TIMELINE = [
  {
    id: "vedic", name: "Vedic thought", color: "#c9822b", from: -1500, to: -500, ongoing: true,
    simple: "The Vedas are India's oldest sacred texts: hymns, ritual instructions and poems composed over about a thousand years. Their big idea is that the universe has an order (rta) and that humans help keep it going by offering, truth-telling and gratitude. Gods like Agni (fire), Indra (storm) and Varuna (cosmic law) are powers of nature and morality. Alongside the prayers, some hymns ask bold questions about how the world began.",
    rise: "The hymns were composed by families of poets living around the rivers of the north-west (the land the Rigveda calls 'Sapta Sindhu', seven rivers). They lived by herding and farming, and fire rituals were the heart of their religion. The hymns were not written down for perhaps 2,000 years; they were preserved purely by memory.",
    story: "To make sure no syllable ever changed, students learned the Rigveda in several recitation patterns, saying words forwards, backwards and in interlocking pairs, like a memory puzzle. The method worked so well that UNESCO lists Vedic chanting as part of humanity's living heritage. Scholars say the hymns have been passed down almost unchanged for about 3,000 years.",
    everyday: "The Vedic idea of rta, the order that holds nature together, fits today's thinking about ecology and climate: disturb the balance and it comes back to us. Saying thanks before a meal is a small ritual from the same spirit.",
    today: "Vedic chanting is still passed down in families of priests. Rare, multi-day Vedic rituals such as the Athirathram are still performed in Kerala. Arya Samaj members centre their practice on the Vedas.",
    people: [
      { n: "Rigveda hymns", y: -1400, t: "The oldest Indian text: hymns to nature, fire, dawn and the gods.", m: "1,028 hymns in ten books. Many praise Agni, the fire that carries offerings to the gods, and Indra, who releases the waters. The most famous verse, the Gayatri mantra (3.62.10), is a prayer that the sun's light inspire our minds, and it's still recited daily by millions." },
      { n: "Creation hymn (Nasadiya Sukta)", y: -1100, t: "It asks how the world began and ends 'perhaps even the one above does not know.'", m: "Rigveda 10.129 imagines a time before being and non-being, darkness wrapped in darkness. It suggests desire was the first seed of mind, then turns its doubt on itself. Carl Sagan quoted it in his TV series Cosmos." },
      { n: "Gargi & Yajnavalkya", y: -750, t: "A woman philosopher, Gargi, questions the sage Yajnavalkya in a public debate at King Janaka's court.", m: "In the Brihadaranyaka Upanishad, King Janaka offers a thousand cows to the wisest scholar. Gargi Vachaknavi presses Yajnavalkya with question after question: what is the world woven on? And that? And that? He finally warns her not to ask beyond the limit, and later she declares him unbeatable. It's one of the oldest records of a woman in a philosophical debate." }
    ]
  },
  {
    id: "upanishad", name: "Upanishads", color: "#b8562a", from: -800, to: -200, ongoing: true,
    simple: "The Upanishads are dialogues and teachings that close each Veda (that's why they're called Vedanta, 'the end of the Veda'). They shift the focus from outer ritual to inner knowledge. Their central claim: deep inside you is a self (Atman) that is the same as the reality behind the whole universe (Brahman). Knowing this frees you from fear and from the cycle of birth and death.",
    rise: "As towns and kingdoms grew in the Ganga plain, some thinkers felt the costly fire rituals had become mechanical. Teachers in forests and at royal courts started asking what the ritual really meant. Kings such as Janaka of Videha and Ajatashatru of Kashi appear as teachers, sometimes instructing priests.",
    story: "In the Chandogya Upanishad, a boy named Satyakama asks his mother who his father is, so that he can tell the teacher his family. She says she doesn't know; she worked as a servant in her youth. Satyakama tells the teacher exactly that. The teacher says, 'Only a true Brahmin would speak such an honest truth', and accepts him. In the Upanishad, honesty counts for more than birth.",
    everyday: "'You are That' (tat tvam asi) means you're connected to everything around you. On a bad day, it's a reminder that you're more than one mood or one mistake.",
    today: "Read in almost every Hindu tradition, studied in yoga teacher trainings worldwide, and admired by thinkers from Schopenhauer to Schrödinger.",
    people: [
      { n: "Uddalaka Aruni", y: -700, t: "Teaches his son Shvetaketu, using salt dissolved in water: 'You are That.'", m: "Shvetaketu comes home proud after twelve years of study. His father asks him to drop salt in water overnight, then taste the water from the top, the middle and the bottom. It's salty everywhere, though the salt can't be seen. That hidden essence, the father explains, is the self of everything, and 'you are That, Shvetaketu.'" },
      { n: "Nachiketa (Katha Upanishad)", y: -500, t: "A boy who asks Yama, the god of death, what happens after we die and won't accept riches instead of an answer.", m: "Angry at his father's stingy offerings, the boy Nachiketa is 'given to Death'. Yama keeps him waiting three days and offers three wishes to make up for it. For the third, Nachiketa asks what happens after death. Yama offers long life, gold, kingdoms and music instead, but the boy refuses them all. Pleased, Yama teaches him about the deathless self." }
    ]
  },
  {
    id: "jain", name: "Jainism", color: "#5c8a3a", from: -600, to: 2026, ongoing: true,
    simple: "Jainism teaches that every living thing, from humans to insects to plants, has a soul (jiva) that is pure and all-knowing by nature but is weighed down by karma, which Jains see as fine particles stuck to the soul. Harmful actions attract more of them. By living with non-violence, truthfulness, non-stealing, self-control and non-possessiveness, the soul sheds karma and rises to perfect freedom. Because truth is many-sided, Jains practise humility in argument.",
    rise: "In the 6th–5th centuries BCE, wandering ascetics (shramanas) challenged priestly religion and animal sacrifice. Jains see Mahavira not as a founder but as the 24th and last Tirthankara ('ford-maker') of the current age, following Parshvanatha, who probably lived about 250 years earlier.",
    story: "Jain tradition tells of Chandanbala, a princess sold into slavery whose head was shaved and feet chained by a jealous mistress. Mahavira had vowed to accept food only under a very particular set of conditions and had gone without it for months. When he passed, Chandanbala, in chains, offered him plain lentils, and every condition was met. He accepted. She later became the leader of Mahavira's community of nuns. The story shows that no one is too low for the highest path.",
    everyday: "Many-sided truth: before an argument, ask 'what part of the elephant is the other person touching?' Ahimsa today means kindness in food, words and how we treat animals and the planet.",
    today: "About 4.5 million Jains in India (2011 census), mainly in Gujarat, Rajasthan, Maharashtra and Karnataka, with a large diaspora. Jains are known for vegetarian and often vegan diets and strong community charity, including animal hospitals.",
    people: [
      { n: "Mahavira", y: -540, t: "The 24th Tirthankara. He taught non-violence, truth, non-stealing, chastity and non-possession.", m: "Born Vardhamana, a prince near Vaishali in today's Bihar, he left home at about 30 and spent over twelve years in silence, fasting and meditation before reaching kevala (perfect knowledge). He taught for some thirty years and died at Pavapuri, where Jains still celebrate his liberation at Diwali." },
      { n: "Umasvati", y: 200, t: "Wrote the Tattvartha Sutra, a summary of Jain philosophy accepted by all Jain sects.", m: "It was the first major Jain text in Sanskrit and is accepted by both main traditions. It opens by saying that right faith, right knowledge and right conduct together are the path to liberation: the 'three jewels' of Jainism." },
      { n: "Hemachandra", y: 1120, t: "A scholar and poet who wrote on grammar, logic and yoga for the king of Gujarat.", m: "A monk-scholar so wide-ranging he was called 'the omniscient of the Kali age'. His influence on King Kumarapala of Gujarat led to restrictions on animal slaughter in the kingdom." },
      { n: "Shrimad Rajchandra", y: 1890, t: "A Jain thinker whom Gandhi called one of his greatest influences.", m: "A jeweller-poet from Gujarat with a famously powerful memory. From South Africa, the young Gandhi wrote him letters full of questions about religion; Rajchandra's calm answers helped Gandhi stay rooted in Indian thought. Gandhi named him, Tolstoy and Ruskin as the three moderns who shaped him most." }
    ]
  },
  {
    id: "buddhist", name: "Buddhism", color: "#d4a21c", from: -500, to: 2026, ongoing: true,
    simple: "The Buddha taught like a doctor. The illness: life is full of dissatisfaction (dukkha). The cause: craving, our constant grasping for things to be different. The cure exists: craving can end, and that ending is nirvana. The medicine: the Eightfold Path of right view, intention, speech, action, livelihood, effort, mindfulness and concentration. He also taught that there's no fixed, permanent 'me' inside, only a changing stream, and that letting go of that illusion is freeing.",
    rise: "Same ferment as Jainism: new cities, trade, kingdoms and wandering seekers. Siddhartha, a prince of the Shakya clan, left home after seeing old age, sickness and death. Six years of extreme fasting nearly killed him, so he chose a Middle Way, ate a bowl of rice-milk offered by a village woman, Sujata, and meditated under a tree at Bodh Gaya until he awoke.",
    story: "Kisa Gotami's baby died, and in grief she carried the body to the Buddha, begging for medicine. He said: bring me a mustard seed from a house where no one has died. She went door to door. Every family had lost someone. By evening she understood that death touches everyone, buried her child, and became a nun. The Buddha didn't argue with her; he let experience teach.",
    everyday: "Everything changes. That bad feeling won't last, and neither will this good one, so enjoy it fully. The mindfulness apps on your phone grew from Buddhist meditation.",
    today: "About 500 million Buddhists worldwide, in Sri Lanka, Thailand, Myanmar, Tibet, Japan and beyond. In India, millions follow the Navayana Buddhism begun by Dr Ambedkar, especially in Maharashtra.",
    people: [
      { n: "The Buddha", y: -480, t: "Taught the Four Noble Truths and the Middle Way between too much indulgence and too much hardship.", m: "After his awakening at Bodh Gaya he gave his first teaching in the deer park at Sarnath, near Varanasi, to five former companions. He taught for 45 years across the Ganga plain, accepting people of every caste and, after some hesitation, founding an order of nuns. He died at Kushinagar; his last words urged followers to keep striving." },
      { n: "Emperor Ashoka", y: -260, t: "After the bloody Kalinga war he turned to dhamma, carving messages of tolerance on rocks and pillars.", m: "His own inscriptions say about 100,000 people were killed in Kalinga and that he felt deep remorse. He then promoted non-violence, care for animals, wells and hospitals, and respect for all sects. His lion capital at Sarnath is India's national emblem, and the wheel on its base is on India's flag." },
      { n: "Nagarjuna", y: 150, t: "Founder of the Middle Way school (Madhyamaka): everything is 'empty' of independent existence.", m: "Probably from South India. He argued that nothing exists on its own, without depending on causes, parts and labels. A chariot is 'empty' of chariot-ness apart from its wheels, axle and name. Even emptiness is empty, so don't cling to it either." },
      { n: "Vasubandhu", y: 380, t: "A Yogachara thinker who studied how the mind builds the world we experience.", m: "From Gandhara in today's Pakistan. Tradition says his half-brother Asanga persuaded him to move from an earlier school to Mahayana. His short 'Twenty Verses' asks how we know the world isn't like a dream shared by many minds." },
      { n: "Dharmakirti", y: 620, t: "A brilliant logician, still studied in Tibetan monasteries.", m: "He refined Buddhist theories of perception and inference. Tibetan monks still debate his ideas in the courtyard style you may have seen, with a loud clap marking each point." },
      { n: "Shantideva", y: 700, t: "Wrote 'The Way of the Bodhisattva', a guide to compassion, at Nalanda.", m: "Tradition says fellow monks at Nalanda thought him lazy and asked him to recite in public, hoping to embarrass him. He recited a new, deeply moving poem on compassion, the Bodhicharyavatara. The Dalai Lama often teaches from it." },
      { n: "Dr B. R. Ambedkar", y: 1956, t: "The chief architect of India's constitution. He embraced Buddhism with hundreds of thousands of followers as a path of equality.", m: "Born into a caste treated as 'untouchable', he earned doctorates from Columbia and London. On 14 October 1956 in Nagpur he took Buddhist vows with a huge crowd of followers, rejecting caste. He died less than two months later; his 'Navayana' Buddhism stresses social justice." }
    ]
  },
  {
    id: "charvaka", name: "Charvaka (materialism)", color: "#7d6b5d", from: -600, to: 1400, ongoing: false,
    simple: "Charvakas believed only what they could perceive. No soul apart from the body, no rebirth, no heaven or hell, no karma beyond this life. Consciousness arises from the body's elements, the way intoxicating power arises from mixing ingredients. So enjoy life, but sensibly; pain and pleasure come together like fish and its bones, and you don't throw away the fish because of the bones.",
    rise: "A sceptical counter-voice probably as old as the Upanishads. It grew as a protest against costly rituals and priestly claims nobody could check.",
    story: "Almost all Charvaka books are lost. We know them mostly because their opponents quoted them in order to refute them. A 14th-century survey of philosophies, Madhava's Sarvadarshanasangraha, begins with the Charvakas, quoting their famous line: 'While life is yours, live joyfully; once the body turns to ashes, how can it ever return?'",
    everyday: "'Show me the evidence' is a healthy habit. Check claims, and don't believe something only because it's old or popular.",
    today: "There's no organised community today, but the questioning spirit lives on in India's rationalist and science-education movements.",
    people: [
      { n: "Ajita Kesakambali", y: -500, t: "A contemporary of the Buddha who taught that a person is only the four elements.", m: "His name means 'Ajita of the hair-blanket', for the rough garment he wore. Buddhist texts record his view: when a person dies, earth returns to earth, water to water, fire to fire and air to air." },
      { n: "Jayarashi Bhatta", y: 800, t: "Wrote a sharp sceptical book arguing that no method of knowing is fully reliable.", m: "His 'Lion that Devours all Categories' (Tattvopaplavasimha) takes each school's theory of knowledge and shows its weak points, ending in radical doubt." }
    ]
  },
  {
    id: "ajivika", name: "Ajivika (fate)", color: "#8f7aa8", from: -500, to: 1300, ongoing: false,
    simple: "Ajivikas believed everything is fixed by fate (niyati). Every soul passes through a set number of lives, like a ball of thread unwinding to its end, and nothing you do speeds it up or slows it down. They still lived as strict ascetics, which raises the puzzle: why try, if everything is fixed?",
    rise: "One of the shramana movements of the Buddha's time. Its leader, Makkhali Gosala, was for a time a companion of Mahavira.",
    story: "Emperor Ashoka and his grandson Dasharatha had caves carved into solid granite in the Barabar hills of Bihar and dedicated them to Ajivika monks. Their walls are polished like mirrors and they echo when you speak. They are India's oldest surviving rock-cut caves, and almost the only physical trace of the Ajivikas.",
    everyday: "Is everything already decided? It makes a great family dinner debate, and it's still argued about by neuroscientists studying free will.",
    today: "The tradition has died out. Its question about free will and determinism is still alive.",
    people: [
      { n: "Makkhali Gosala", y: -490, t: "A leader of the Ajivikas and a rival of both the Buddha and Mahavira.", m: "Jain texts say he and Mahavira wandered together for about six years before a bitter split. Buddhist texts call his fatalism one of the most dangerous views, because it seemed to make effort pointless." }
    ]
  },
  {
    id: "samkhya", name: "Samkhya", color: "#2f7f78", from: -500, to: 1600, ongoing: true,
    simple: "Samkhya ('counting') sorts all of reality into two kinds. Purusha is pure awareness: it only watches. Prakriti is nature: everything else, including your body, thoughts, emotions and even your sense of 'I'. Nature is made of three qualities (gunas). We suffer because we confuse the watcher with the show. When we see the difference clearly, suffering stops.",
    rise: "One of the oldest systematic schools, growing from Upanishadic analysis of the self and from ascetic meditation. Its ideas run through the Mahabharata, the Gita, Yoga and Ayurveda.",
    story: "The Samkhya Karika (verse 21) explains how awareness and nature work together with a story. A blind man and a lame man are lost in a forest. Alone, neither can get out. So the lame man climbs onto the blind man's shoulders: one sees, the other walks. Awareness sees but can't act; nature acts but can't see. Together they make the world, and understanding them sets you free.",
    everyday: "You're the watcher of your thoughts, not the thoughts themselves. The three gunas give an easy daily check-in: am I calm (sattva), restless (rajas) or sluggish (tamas) right now?",
    today: "There are few followers of Samkhya as a separate school, but its ideas (the gunas, purusha and prakriti) live on in Ayurveda, yoga and the Gita.",
    people: [
      { n: "Kapila", y: -500, t: "The legendary founder. His dates are unknown.", m: "In the epics, the sage Kapila is meditating when King Sagara's 60,000 sons accuse him of stealing their horse. His fiery glance burns them to ashes, and their descendant Bhagiratha must bring the river Ganga down from heaven to purify them. That's why the Ganga is also called Bhagirathi." },
      { n: "Ishvarakrishna", y: 350, t: "Wrote the Samkhya Karika, the main surviving text of the school.", m: "About seventy compact verses that lay out the whole system, from why we seek knowledge to how liberation ends the 'dance' of nature, like a dancer who stops once the audience has seen." }
    ]
  },
  {
    id: "yoga", name: "Yoga", color: "#3e9c8f", from: -200, to: 2026, ongoing: true,
    simple: "Classical yoga is about the mind, not just the body. Patanjali defines it as 'stilling the movements of the mind'. When the mind is calm, like a lake without waves, you see your true self clearly. The path has eight steps: ethics toward others, self-discipline, a steady posture, breath control, drawing the senses inward, concentration, meditation and finally complete absorption.",
    rise: "Meditation practices among Upanishadic seekers and shramanas (the Katha Upanishad already defines yoga as firm control of the senses) were gathered by Patanjali into a short system built on Samkhya's map of mind and matter.",
    story: "In 1952 the violinist Yehudi Menuhin, then one of the world's most famous musicians, met the yoga teacher B.K.S. Iyengar in Mumbai. Exhausted, Menuhin asked for a short session; Iyengar put him into deep relaxation and Menuhin woke refreshed. He invited Iyengar to Europe, and that friendship helped carry Indian yoga to the West.",
    everyday: "Five slow breaths before you reply to an angry message is yoga too. Patanjali's first rules are ethical: don't harm, don't lie, don't steal.",
    today: "Practised by hundreds of millions of people worldwide. The UN marks International Day of Yoga on 21 June (since 2015).",
    people: [
      { n: "Patanjali", y: 200, t: "Compiled the Yoga Sutras: 'Yoga is the stilling of the movements of the mind.'", m: "His 196 sutras are tiny: 1.2 is just four Sanskrit words. Almost nothing is known about his life, and his dates range from the 2nd century BCE to the 5th century CE. Tradition sometimes identifies him with the grammarian of the same name." },
      { n: "Svatmarama", y: 1450, t: "Wrote the Hatha Yoga Pradipika, the classic guide to postures and breathing.", m: "Hatha yoga added body practices (postures, breath, cleansing) as a ladder to Patanjali's meditation. Most of today's studio yoga descends from this branch." },
      { n: "Swami Vivekananda", y: 1896, t: "His book 'Raja Yoga' introduced Patanjali to the West.", m: "Based on talks in New York, it presented yoga as a practical science of the mind for people of any religion." },
      { n: "T. Krishnamacharya", y: 1930, t: "The 'father of modern yoga', who taught B.K.S. Iyengar and K. Pattabhi Jois.", m: "Teaching at the Mysore palace, he blended traditional postures with athletic sequences for young students. Through his pupils, his style spread across the globe." }
    ]
  },
  {
    id: "nyaya", name: "Nyaya (logic)", color: "#3a6ea5", from: -200, to: 1800, ongoing: true,
    simple: "Nyaya is India's school of logic and debate. It asks: how do we actually know things? It accepts four ways: seeing for yourself (perception), reasoning from signs (inference: smoke means fire), comparison (recognising a wild ox because someone told you it looks like a cow) and trustworthy testimony. It also catalogues bad arguments and debating tricks. Clear knowledge, Nyaya says, is the path out of suffering.",
    rise: "India had a lively culture of public debate, with kings sponsoring contests between schools. To win, and to defend the Vedas against sharp Buddhist critics, thinkers needed clear rules for arguing. The Nyaya Sutras supplied them.",
    story: "Tradition says the famous logic schools of Mithila guarded the master text of New Logic so closely that students weren't allowed to copy it. A Bengali scholar, Vasudeva Sarvabhauma, is said to have memorised the whole book and carried it home in his head, so that Navadvipa in Bengal became the new capital of Indian logic.",
    everyday: "Before forwarding a WhatsApp message, ask the Nyaya question: how do I know this? Did I see it, reason it out, or just hear it, and is that source reliable?",
    today: "Still taught in traditional Sanskrit schools, and admired by logicians and computer scientists who study knowledge representation.",
    people: [
      { n: "Gautama (Akshapada)", y: 150, t: "Compiled the Nyaya Sutras, a handbook of reasoning and debate.", m: "His nickname 'Akshapada' means 'eyes in his feet'. Legend says he was so lost in thought that he fell into a well, so God gave him eyes in his feet!" },
      { n: "Udayana", y: 980, t: "Gave famous arguments for the existence of God using logic.", m: "In 'A Handful of Flowers' (Nyayakusumanjali) he argues, among other things, that a world made of atoms needs an intelligent arranger, much like the 'design argument' in Europe centuries later." },
      { n: "Gangesha", y: 1325, t: "Began 'New Logic' (Navya-Nyaya), a precise technical language for reasoning.", m: "His 'Jewel of Thought on Reality' (Tattvachintamani) introduced a precise vocabulary for describing relations and absences that later shaped Indian law, grammar and philosophy." },
      { n: "Raghunatha Shiromani", y: 1500, t: "A star of the Navadvipa school in Bengal who challenged old categories.", m: "A one-eyed scholar who, tradition says, out-argued the masters of Mithila. He boldly questioned long-accepted Nyaya categories, showing that even 'settled' logic could be rethought." }
    ]
  },
  {
    id: "vaisheshika", name: "Vaisheshika (atoms)", color: "#4a5fa8", from: -200, to: 1100, ongoing: false,
    simple: "Vaisheshika is ancient India's physics. Everything is made of tiny eternal atoms (paramanu) of earth, water, fire and air, which join in pairs and threes to build the visible world. It sorts everything into basic categories, such as substances, qualities and actions, so that we can understand the world clearly. Understanding the world correctly helps free the soul.",
    rise: "Curiosity about nature and the need to classify reality for debate. Its name comes from 'vishesha', the particular quality that makes each atom distinct.",
    story: "Tradition says Kanada got his name ('grain-eater') because he lived on grains left in harvested fields. Picking up the smallest grains, he wondered: can you keep dividing forever? He decided there must be a smallest unit that can't be split, the atom.",
    everyday: "Big things are made of small things. Big habits are made of small daily actions, too.",
    today: "It merged with Nyaya around 1000 CE, and the combined Nyaya-Vaisheshika is still studied. Kanada is often celebrated in India as an early thinker about atoms.",
    people: [
      { n: "Kanada", y: -150, t: "Proposed that the world is made of indivisible atoms (paramanu).", m: "His Vaisheshika Sutras open with a promise to explain dharma, then dive into substances, qualities and motion, showing how closely Indian thinkers linked physics with ethics." },
      { n: "Prashastapada", y: 550, t: "Wrote the main commentary that organised the school's ideas.", m: "He turned short sutras into a full system and set out the theory of how atoms combine and break apart in cycles of creation and dissolution." }
    ]
  },
  {
    id: "mimamsa", name: "Mimamsa (interpretation)", color: "#6b5aa6", from: -200, to: 1800, ongoing: true,
    simple: "Mimamsa ('investigation') is the school of interpretation. It asks: what exactly do the Vedas command, and how should we read them? It holds that the Vedas are eternal and authorless, that words have fixed meanings, and that doing your duty (dharma) correctly produces unseen good results. Along the way it invented clever rules for reading any text: main rule versus side rule, the general versus the specific, what context implies.",
    rise: "By the late Vedic period, rituals had become so complex that people needed a manual for interpreting the instructions. When Buddhists and Jains denied the Vedas' authority, Mimamsa also became their chief defender.",
    story: "Tradition says the great Mimamsa thinker Kumarila Bhatta once studied in disguise under Buddhist teachers to learn their arguments. Feeling he had wronged his teacher, he later chose to end his life on a slow-burning fire of rice husks at Prayag. The young Shankara is said to have found him there and been sent on to debate his famous disciple Mandana Mishra.",
    everyday: "Read instructions carefully and in context. Many family and office arguments are really arguments about what a rule or a message meant.",
    today: "Its rules of interpretation are still used in Hindu ritual and law, and Indian courts have cited Mimamsa principles when interpreting statutes.",
    people: [
      { n: "Jaimini", y: -150, t: "Compiled the Mimamsa Sutras on the meaning of Vedic duty (dharma).", m: "Over 2,700 sutras, the longest of the darshana texts, opening with 'Now, therefore, the inquiry into dharma.'" },
      { n: "Shabara", y: 400, t: "Wrote the classic commentary on Jaimini.", m: "His commentary is the foundation for everything later, and it holds some of the earliest Indian arguments against the Buddhist idea that the world is only mind." },
      { n: "Kumarila Bhatta", y: 680, t: "A great defender of the Vedas who debated the Buddhists.", m: "His 'Verse Commentary' (Shlokavarttika) argues that knowledge is valid by default unless proven wrong, a surprisingly modern stance." }
    ]
  },
  {
    id: "gita", name: "Bhagavad Gita & the epics", color: "#d9771e", from: -400, to: 2026, ongoing: true,
    simple: "The Mahabharata is a vast epic about a family war, and the Bhagavad Gita is its philosophical heart: Krishna's advice to the warrior Arjuna, who freezes before battle. The Gita brings earlier ideas together. Act without craving results (karma yoga), know your true self (jnana yoga), meditate (dhyana) and love God (bhakti). Its message: you don't have to run away from the world to be spiritual.",
    rise: "The shramana movements made renunciation look like the only route to freedom. The Gita answers: a householder, a ruler or a warrior can also reach the highest by acting selflessly. It blends the Upanishads, Samkhya, Yoga and devotion into a practical path for everyone.",
    story: "On 16 July 1945, watching the first atomic bomb test in New Mexico, the physicist J. Robert Oppenheimer later said a line from the Gita (11.32) came into his mind: 'Now I am become Death, the destroyer of worlds.' He had learned Sanskrit to read the Gita in the original. The moment shows how the Gita's questions about duty and consequences keep finding new battlefields.",
    everyday: "Do your best and let go of the result: it works for exams, jobs, sport and parenting. When you feel stuck like Arjuna, talking it through with a wise friend is the first step.",
    today: "Read by Hindus worldwide and by millions of others. Gandhi called it his 'mother', and it's one of the world's most translated books.",
    people: [
      { n: "Mahabharata takes shape", y: -300, t: "The great epic grows over centuries, with the Gita at its heart.", m: "At around 100,000 verses it's often called the longest poem in the world. Tradition credits the sage Vyasa, who also appears inside the story. The epic boasts of itself that whatever is found here may be found elsewhere, but what isn't here is found nowhere." },
      { n: "Bhagavad Gita", y: -150, t: "Krishna's teaching to Arjuna on the battlefield (date estimates range widely).", m: "Seven hundred verses in 18 chapters. It's told by the minister Sanjaya, who has been given divine sight, to the blind king Dhritarashtra: a war report that becomes a philosophy." },
      { n: "Bal Gangadhar Tilak", y: 1915, t: "In 'Gita Rahasya', written in prison, he read the Gita as a call to action.", m: "Written in pencil during six years' imprisonment in Mandalay, Burma, it argued that the Gita teaches energetic action for the world's good (karma yoga), not withdrawal. The idea fired India's freedom movement." },
      { n: "Mahatma Gandhi", y: 1929, t: "Translated it as 'Anasakti Yoga', the yoga of non-attachment.", m: "Gandhi first read the Gita in English as a law student in London. He said that when disappointment stared him in the face, he would turn to it and find a verse to comfort him. He read the whole battle as an allegory of the inner war between good and evil." }
    ]
  },
  {
    id: "advaita", name: "Advaita Vedanta", color: "#b5476b", from: 550, to: 2026, ongoing: true,
    simple: "Advaita means 'not-two'. There's only one reality, Brahman: pure being, awareness and bliss. Your deepest self is that same reality. The world of separate things isn't false the way a lie is false; it's like a rope seen as a snake in dim light. The snake seems real until the light comes. Knowledge (not ritual, not effort alone) is the light that ends the confusion.",
    rise: "By the 8th century, Buddhism was intellectually powerful, and Vedantins needed a rigorous answer. Building on Gaudapada, Shankara wrote commentaries on the Upanishads, the Gita and the Brahma Sutras, using sharp logic to show they teach one non-dual reality.",
    story: "Tradition says that in Kashi, Shankara and his students met an outcaste (chandala) on a narrow path, and Shankara told him to move aside. The man asked whether Shankara meant that one body made of food should move away from another, or that awareness should move away from awareness, which is the same in both. Shankara bowed to him and composed the 'Five Verses on Wisdom' (Manisha Panchakam), each ending: whoever sees this truth, outcaste or Brahmin, is my teacher.",
    everyday: "Many of our fears are 'ropes mistaken for snakes'. Turn on the light (check the facts) before you panic.",
    today: "Followed through the Shankara mathas (Sringeri, Dwarka, Puri, Jyotirmath and Kanchi), the Ramakrishna Mission and the Chinmaya Mission, and by many spiritual seekers worldwide.",
    people: [
      { n: "Gaudapada", y: 600, t: "His verses on the Mandukya Upanishad laid the ground for Advaita.", m: "He taught 'non-origination' (ajativada): from the highest view nothing was ever truly born, just as nothing in a dream is truly born. Tradition makes him the teacher of Shankara's teacher." },
      { n: "Adi Shankara", y: 740, t: "Walked across India, debated widely and set up monastic centres: Brahman alone is real.", m: "Born at Kaladi in Kerala and, by tradition, dying at only 32, he is said to have walked the length of India. Tradition says his famous debate with Mandana Mishra was judged by Mandana's learned wife, Ubhaya Bharati, who hung a garland on each man; whoever's garland wilted first had lost. Shankara won, and Mandana became his disciple." },
      { n: "Vidyaranya", y: 1350, t: "A scholar who also helped found the Vijayanagara Empire.", m: "Head of the Sringeri monastery, he wrote the Panchadashi, a much-loved introduction to Advaita. Tradition says he guided the brothers Harihara and Bukka in founding the Vijayanagara kingdom (1336)." },
      { n: "Sri Ramakrishna", y: 1870, t: "A mystic of Dakshineswar who said all paths lead to the same truth.", m: "A temple priest near Kolkata who, by his own account, practised paths from Kali worship to Advaita, and even Islam and Christianity, and found the same God at the end of each. 'As many faiths, so many paths,' he said." },
      { n: "Swami Vivekananda", y: 1893, t: "Opened his speech to the Parliament of Religions in Chicago with 'Sisters and brothers of America'.", m: "The audience gave him a standing ovation before he'd said anything more. He quoted Indian scriptures on tolerance and went on to found the Ramakrishna Mission, combining Vedanta with service to the poor." },
      { n: "Ramana Maharshi", y: 1930, t: "Taught a simple practice: keep asking 'Who am I?'", m: "At 16, he lay down and acted out his own death and found that awareness remained untouched. He left home for the sacred hill Arunachala at Tiruvannamalai and stayed there for the rest of his life, teaching mostly through silence." }
    ]
  },
  {
    id: "vishishta", name: "Vishishtadvaita", color: "#c0603f", from: 600, to: 2026, ongoing: true,
    simple: "'Qualified non-dualism'. Reality is one, like one person, but that one includes real differences: souls and the world are real and form God's 'body', and God is their inner self. The world isn't illusion; it's God's own living body. So love and devotion are real relationships, and in liberation the soul joyfully serves God rather than dissolving.",
    rise: "The Tamil Alvars' songs of passionate love for Vishnu (6th–9th centuries) needed a philosophy that took devotion seriously. Ramanuja argued that Shankara's 'the world is appearance' would make devotion pointless, and offered a Vedanta where both God and devotee are real.",
    story: "Tradition says Ramanuja walked to his teacher Tirukoshtiyur Nambi eighteen times before he was taught a secret mantra, on the condition that he tell no one. Ramanuja climbed straight onto the temple tower and shouted it to the crowd. When the teacher scolded him that he'd go to hell for breaking his word, Ramanuja replied that it was worth it if all these people were saved. The teacher embraced him.",
    everyday: "We're all different and all connected, like cells in one body. Real unity doesn't need everyone to be the same.",
    today: "Sri Vaishnavas, especially in Tamil Nadu and Karnataka, with major centres at Srirangam and Melkote.",
    people: [
      { n: "The Alvars", y: 750, t: "Tamil poet-saints whose songs of love for Vishnu fed into the school.", m: "Twelve poet-saints, including Andal, a young woman who wrote of Vishnu as her beloved. Their 4,000 verses (the Divya Prabandham) are sung in temples as a 'Tamil Veda'." },
      { n: "Ramanuja", y: 1080, t: "Taught that the world and souls are the 'body' of God, and opened temple roles to people of many castes.", m: "From Sriperumbudur near Chennai. Tradition gives him an extraordinary 120 years (1017–1137). Fleeing a hostile Chola king, he spent years at Melkote in Karnataka. His 'Sri Bhashya' commentary on the Brahma Sutras is the school's foundation." },
      { n: "Vedanta Desika", y: 1300, t: "A poet and philosopher who defended and expanded Ramanuja's thought.", m: "Tradition says that when Srirangam was sacked in the 1320s, he hid with precious manuscripts to save them. He wrote over a hundred works in Sanskrit and Tamil." }
    ]
  },
  {
    id: "dvaita", name: "Dvaita", color: "#9a4f86", from: 1238, to: 2026, ongoing: true,
    simple: "'Dualism'. God (Vishnu), souls and matter are forever distinct. Souls are like reflections: they depend completely on God and are never God. Every soul is unique. Liberation isn't merging into God but joyful nearness to God, reached through devotion, knowledge and God's grace.",
    rise: "Madhva, trained in Advaita, disagreed with his teacher: experience shows real differences everywhere, and scripture praises God as greater than us. He founded a rival school in coastal Karnataka.",
    story: "Tradition says a ship caught in a storm off the coast near Udupi was saved when Madhva waved his cloth from the shore. In gratitude, the captain offered him any cargo; Madhva chose a lump of sacred clay (gopichandana). Inside was an image of the child Krishna, which he installed at Udupi, where it's worshipped to this day.",
    everyday: "It's fine to be humble and look up to something bigger than yourself. Gratitude makes people happier.",
    today: "Madhva communities, mainly in Karnataka, centred on the eight mathas of Udupi. The Udupi temple's free meals feed thousands daily.",
    people: [
      { n: "Madhvacharya", y: 1280, t: "God, souls and matter are forever distinct; devotion is the way.", m: "Born near Udupi. Tradition remembers him as physically powerful as well as brilliant, the third incarnation of the wind god Vayu, after Hanuman and Bhima. He wrote 37 works." },
      { n: "Vyasatirtha", y: 1500, t: "A great debater and adviser to the Vijayanagara kings.", m: "Guru to Emperor Krishnadevaraya. His 'Nectar of Logic' (Nyayamrita) attacked Advaita so sharply that Advaitins wrote replies, then replies to the replies, for generations." },
      { n: "Purandara Dasa", y: 1530, t: "A singer-saint, called the father of Carnatic music.", m: "Once a miserly rich pawnbroker. Tradition says his kind wife gave her nose-ring to a poor Brahmin; the same nose-ring then turned up in his shop, and the shock turned his life around. He gave away his wealth and composed thousands of songs, and his graded lessons still start every Carnatic music student." }
    ]
  },
  {
    id: "shaiva", name: "Shaiva philosophies", color: "#6d6f2e", from: 500, to: 2026, ongoing: true,
    simple: "Shaiva schools see Shiva as the ultimate reality. Kashmir Shaivism says the world is not illusion but the joyful self-expression of one consciousness, which hides itself and then rediscovers itself, like an actor playing every role. Shaiva Siddhanta in Tamil Nadu teaches that God, souls and bondage are real, and that God's grace, often through a guru, frees the soul. Lingayats (Virashaivas) carry a personal linga and reject caste and temple ritual.",
    rise: "Shiva worship is ancient (Rudra in the Vedas, the Shvetashvatara Upanishad). From the 6th century, the 63 Tamil Nayanar saints sang devotion to Shiva, and in Kashmir, tantric traditions were given a deep philosophical form.",
    story: "Kannappa was an unlettered hunter who found a Shiva linga in the forest at Kalahasti and worshipped it his way: water carried in his mouth and an offering of meat. One day he saw blood flowing from an eye of the image, so he cut out his own eye and placed it there. When the other eye began to bleed, he put his foot on the spot to keep his place and started to cut out his second eye. Shiva stopped him. The story says love counts more than correct ritual.",
    everyday: "Kashmir Shaivism says the world is a joyful play of consciousness. Wonder and creativity can be spiritual too. Basava's 'work is worship' fits any job.",
    today: "Shaiva Siddhanta lives on in Tamil temples and monasteries (adheenams); Lingayats, a large community in Karnataka, follow Basava; Kashmir Shaivism has revived through teachers like Swami Lakshman Joo.",
    people: [
      { n: "Tirumular", y: 700, t: "Wrote the Tirumantiram: 'Love is God.'", m: "Tradition says a yogi from the north saw a cowherd lying dead and his cows grieving. He entered the cowherd's body to comfort them, couldn't find his own body afterwards, and stayed as Tirumular, writing 3,000 verses." },
      { n: "Vasugupta", y: 850, t: "Received the Shiva Sutras, the foundation of Kashmir Shaivism.", m: "Tradition says Shiva told him in a dream to look under a certain rock on Mahadeva mountain near Srinagar, where he found the sutras inscribed. Their first line: 'Consciousness is the self.'" },
      { n: "Abhinavagupta", y: 1000, t: "A genius of philosophy and aesthetics who explained how art moves us (rasa).", m: "He wrote the huge 'Light on the Tantras' (Tantraloka) and a famous commentary on drama. He explained that when we're moved by a tragedy on stage, we taste emotion in a pure, shared way, and that taste is a glimpse of the bliss of consciousness. Legend says he walked into a cave with his disciples and was never seen again." },
      { n: "Basava", y: 1160, t: "A reformer who rejected caste and taught that 'work is worship' (kayakave kailasa).", m: "A minister at the court of Kalyana in Karnataka, he founded the Anubhava Mantapa, an assembly where men and women of all castes discussed spiritual life. His short vachanas in plain Kannada still circulate. One famous vachana says the rich may build temples, but the poor devotee's own body is the temple, with legs for pillars and head for a golden dome." },
      { n: "Meykandar", y: 1230, t: "Systematised Tamil Shaiva Siddhanta.", m: "His Shivajnana Bodham, just 12 sutras, became the core text of the school." }
    ]
  },
  {
    id: "bhakti", name: "Bhakti movements", color: "#d0612f", from: 600, to: 2026, ongoing: true,
    simple: "Bhakti means loving devotion. Its message is simple and radical: God loves the devotee, not the rank, the learning or the ritual. Anyone can reach God through love, song and remembering God's name. Poet-saints wrote in everyday languages (Tamil, Marathi, Kannada, Hindi, Bengali), so ordinary people could join in.",
    rise: "It began with the Tamil Alvars and Nayanars (6th–9th centuries), a protest against rigid ritual and caste, and spread north over centuries. In the north it also met Sufi Islam, which sang of divine love in a similar way.",
    story: "At Udupi, the poet Kanaka Dasa, from a shepherd community, was refused entry to the Krishna temple. He stood outside the back wall and sang. Tradition says the image of Krishna turned around to face him, and a crack opened in the wall so he could see. The small window, Kanakana Kindi, is still there, and devotees still look through it.",
    everyday: "Sing, dance and love wholeheartedly. Bhakti says devotion is open to everyone, whatever their caste, gender or learning.",
    today: "Pushtimarg (Gujarat, Rajasthan), Gaudiya Vaishnavas and ISKCON worldwide, the Varkaris of Maharashtra (whose yearly walk to Pandharpur draws hundreds of thousands), and the Kabir Panth.",
    people: [
      { n: "Nimbarka", y: 1200, t: "Taught difference-and-non-difference (bhedabheda), with devotion to Radha and Krishna.", m: "He held that souls are both different from and one with God, as a wave is with the ocean." },
      { n: "Dnyaneshwar", y: 1290, t: "Wrote a Marathi commentary on the Gita so ordinary people could read it.", m: "Tradition says he wrote the Dnyaneshwari when he was about 16. He and his siblings were outcast because their father had returned from monastic life, yet they became the most beloved saints of Maharashtra." },
      { n: "Kabir", y: 1480, t: "A weaver-poet who mocked empty ritual in both Hinduism and Islam.", m: "A Muslim weaver in Varanasi. Legend says that when he died, Hindus wanted to cremate him and Muslims wanted to bury him; lifting the shroud, they found only flowers, and each side took half." },
      { n: "Vallabha", y: 1500, t: "Founded the Pushtimarg path of grace (Shuddhadvaita).", m: "'Pushti' means nourishment: God's grace nourishes the soul. Worship centres on the child Krishna, as at Shrinathji in Nathdwara, Rajasthan." },
      { n: "Chaitanya", y: 1510, t: "Spread joyful singing of God's names (kirtan) in Bengal and Odisha.", m: "A brilliant young scholar from Navadvipa who gave it all up for ecstatic devotion. He led street processions of chanting, which inspired the Gaudiya tradition and, much later, ISKCON." },
      { n: "Mirabai", y: 1530, t: "A Rajput princess who chose devotion to Krishna over royal convention.", m: "Her in-laws are said to have tried to poison her, but she drank the cup as Krishna's offering and survived. Her songs are still sung all over India." },
      { n: "Tulsidas", y: 1574, t: "Wrote the Ramcharitmanas, the Ramayana in Awadhi.", m: "Writing in the people's language instead of Sanskrit, he made the Rama story part of daily life in north India; Ramlila performances still follow his text." },
      { n: "ISKCON founded", y: 1966, t: "A. C. Bhaktivedanta Swami Prabhupada brings Krishna bhakti to New York.", m: "At almost 70, he crossed to America on a cargo ship with very little money and a trunk of books, and began chanting in a New York park. Within a decade, Hare Krishna temples had opened around the world." }
    ]
  },
  {
    id: "sikh", name: "Sikh thought", color: "#2c6aa0", from: 1469, to: 2026, ongoing: true,
    simple: "Sikhism teaches one formless God (Ik Onkar), present in all creation. The aim is to overcome ego (haumai) and live in God's will through remembering God's name, honest work and sharing. There's no need to renounce the world: the ideal is the householder who works, serves and stays devoted. All people are equal, and the community kitchen (langar) puts that into practice.",
    rise: "In 15th-century Punjab, where Hindu and Muslim cultures met, and in the wake of the Sant poets like Kabir, Guru Nanak taught a direct path to God beyond the divisions of religion and caste.",
    story: "Tradition says that when the Mughal emperor Akbar came to see the third Guru, Amar Das, he was told he must first eat in the langar, seated on the floor among ordinary people, like everyone else. Akbar did. Even an emperor sat as an equal.",
    everyday: "Earn honestly, share with others and remember God (kirat karo, vand chhako, naam japo). Langar, the free community kitchen, feeds anyone who walks in.",
    today: "About 25–30 million Sikhs worldwide, centred in Punjab with large communities in Canada, the UK and the US. The Golden Temple's langar serves tens of thousands of free meals a day.",
    people: [
      { n: "Guru Nanak", y: 1500, t: "'There is no Hindu, there is no Muslim': one God and equal humanity.", m: "Tradition says he disappeared into the river Bein for three days, returning with this message. He travelled widely across India and beyond, perhaps as far as Mecca and Baghdad. When told off for sleeping with his feet toward the Kaaba, he is said to have replied: then turn my feet to where God is not." },
      { n: "Adi Granth compiled", y: 1604, t: "Guru Arjan compiles the scripture, including hymns by Hindu and Muslim saints.", m: "He included verses by Kabir, Namdev, Ravidas and the Sufi Sheikh Farid alongside the Gurus. He also built the Harmandir Sahib (Golden Temple) with doors on all four sides, open to all. He was executed by the Mughal authorities in 1606." },
      { n: "Khalsa founded", y: 1699, t: "Guru Gobind Singh creates the Khalsa and later names the scripture the eternal Guru.", m: "At the Vaisakhi gathering in Anandpur, the Guru asked who would give their head. Five men stepped forward, from different castes and regions, and became the first Khalsa, the 'Five Beloved'. In 1708 he declared the scripture itself, the Guru Granth Sahib, the eternal Guru." }
    ]
  },
  {
    id: "modern", name: "Modern Indian thinkers", color: "#3a4b8c", from: 1800, to: 2026, ongoing: true,
    simple: "Modern Indian thinkers used old wisdom to answer new problems: colonial rule, caste injustice, superstition and the meeting with Western science. Some reformed religion, some reinterpreted Vedanta for the whole world, and some turned spiritual ideas like non-violence into political tools.",
    rise: "British rule, English education, printing presses and Christian missionaries' criticism forced a fresh look at Indian traditions. The answer was a wave of reform, revival and, eventually, the freedom struggle.",
    story: "In 1893 a young lawyer named Gandhi was thrown off a first-class train compartment at Pietermaritzburg in South Africa because of his skin colour. Shivering all night in the station waiting room, he decided to stay and fight injustice rather than go home. Years later he said that night set the course of his life.",
    everyday: "Old wisdom can be used to fight for fairness: Gandhi's non-violent protest, Ambedkar's equality, Tagore's open-minded education.",
    today: "These thinkers shape Indian civic life and education and the global non-violence and civil rights movements (Martin Luther King Jr. learned from Gandhi).",
    people: [
      { n: "Ram Mohan Roy", y: 1828, t: "Founded the Brahmo Samaj and campaigned against sati.", m: "Moved, it's often said, by the burning of a relative on her husband's funeral pyre, he campaigned until sati was banned in 1829. He's often called the father of the Indian Renaissance." },
      { n: "Dayananda Saraswati", y: 1875, t: "Founded the Arya Samaj: 'Back to the Vedas', against caste by birth.", m: "Tradition says that as a boy he watched a mouse run over a Shiva image and eat the offerings, and began questioning idol worship. He promoted education, women's learning and the Vedas as the sole authority." },
      { n: "Narayana Guru", y: 1888, t: "Kerala's great reformer: 'One caste, one religion, one God for humanity.'", m: "At Aruvippuram in 1888 he consecrated a Shiva image himself, though caste rules said only Brahmins could. When challenged, he is remembered as saying it was 'our Shiva', the Shiva of people like him. His temples and schools, and the self-respect he spread, transformed Kerala." },
      { n: "Gandhi's satyagraha", y: 1906, t: "Truth-force: non-violent resistance rooted in the Gita, Jainism and Tolstoy.", m: "At a mass meeting in Johannesburg in 1906, Indians vowed to resist an unjust registration law and accept punishment rather than obey. He later used the method in India's freedom struggle: the Salt March (1930) and Quit India (1942)." },
      { n: "Rabindranath Tagore", y: 1913, t: "A poet-philosopher and the first Asian Nobel laureate. He founded Santiniketan.", m: "His Gitanjali won the Nobel Prize in 1913. At Santiniketan, classes were held under trees so that learning stayed in touch with nature. He wrote the national anthems of both India and Bangladesh." },
      { n: "S. Radhakrishnan", y: 1923, t: "A philosopher who explained Indian thought to the world, later President of India.", m: "His 'Indian Philosophy' (1923) was a landmark. When students wanted to celebrate his birthday, he asked them to make it a day for all teachers instead, which is why 5 September is Teachers' Day in India." },
      { n: "Sri Aurobindo", y: 1926, t: "Integral yoga: human consciousness is still evolving.", m: "A revolutionary jailed in Alipore, he said he had a vision of the divine everywhere in the prison: in the bars, the trees and the prisoners. He withdrew to Pondicherry and taught that spirit evolves through matter toward a higher consciousness." },
      { n: "J. Krishnamurti", y: 1929, t: "Dissolved the order built around him: 'Truth is a pathless land.'", m: "Raised by the Theosophists as a coming 'World Teacher', he dissolved their organisation at Ommen in 1929, saying no guru, organisation or method could lead anyone to truth. He spent his life asking people to look at their own minds." }
    ]
  }
];
