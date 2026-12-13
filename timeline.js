// Timeline of Indian philosophies. Years are approximate; negative = BCE.
// Ancient dates are scholarly estimates and are often debated.
const TIMELINE_ERAS = [
  { name: "Vedic age", from: -1500, to: -500 },
  { name: "Age of the sutras and the Buddha", from: -500, to: 300 },
  { name: "Classical debates", from: 300, to: 1200 },
  { name: "Bhakti and later schools", from: 1200, to: 1800 },
  { name: "Modern", from: 1800, to: 2026 }
];

const TIMELINE = [
  {
    id: "vedic", name: "Vedic thought", color: "#c9822b", from: -1500, to: -500, ongoing: true,
    everyday: "The Vedic idea of rta, the order that holds nature together, fits today's thinking about ecology and climate: when we disturb that balance, it comes back to us. Saying thanks before a meal is a small ritual from the same spirit.",
    today: "Vedic chanting is still passed down in families of priests. Rare, multi-day Vedic rituals such as the Athirathram are still performed in Kerala. Arya Samaj members centre their practice on the Vedas.",
    people: [
      { n: "Rigveda hymns", y: -1400, t: "The oldest Indian text, with hymns to nature, fire, dawn and the gods." },
      { n: "Creation hymn (Nasadiya Sukta)", y: -1100, t: "It asks how the world began and ends 'perhaps even the one above does not know.' Doubt is allowed!" },
      { n: "Gargi & Yajnavalkya", y: -750, t: "A woman philosopher, Gargi, questions the sage Yajnavalkya in a public debate at King Janaka's court." }
    ]
  },
  {
    id: "upanishad", name: "Upanishads", color: "#b8562a", from: -800, to: -200, ongoing: true,
    everyday: "'You are That' (tat tvam asi) means you're connected to everything around you. On a bad day, that's a reminder that you're more than one mood or one mistake.",
    today: "Read in almost every Hindu tradition, studied in yoga teacher trainings worldwide, and admired by thinkers from Schopenhauer to Schrödinger.",
    people: [
      { n: "Uddalaka Aruni", y: -700, t: "Teaches his son Shvetaketu, using salt dissolved in water: you can't see it, but it's in every drop. 'You are That.'" },
      { n: "Nachiketa (Katha Upanishad)", y: -500, t: "A boy who asks Yama, the god of death, what happens after we die and won't accept riches instead of an answer." }
    ]
  },
  {
    id: "jain", name: "Jainism", color: "#5c8a3a", from: -600, to: 2026, ongoing: true,
    everyday: "Many-sided truth: before an argument, ask 'what part of the elephant is the other person touching?' Ahimsa today means kindness in food, words and how we treat animals and the planet.",
    today: "About 4.5 million Jains in India (2011 census), mainly in Gujarat, Rajasthan, Maharashtra and Karnataka, and a large diaspora. Jains are known for vegetarian and often vegan diets and strong community charity.",
    people: [
      { n: "Mahavira", y: -540, t: "The 24th Tirthankara. He taught ahimsa, truth, non-stealing, chastity and non-possession." },
      { n: "Umasvati", y: 200, t: "Wrote the Tattvartha Sutra, a summary of Jain philosophy accepted by all Jain sects." },
      { n: "Hemachandra", y: 1120, t: "A scholar and poet who wrote on grammar, logic and yoga for the king of Gujarat." },
      { n: "Shrimad Rajchandra", y: 1890, t: "A Jain thinker whom Gandhi called one of his greatest influences." }
    ]
  },
  {
    id: "buddhist", name: "Buddhism", color: "#d4a21c", from: -500, to: 2026, ongoing: true,
    everyday: "Everything changes. That bad feeling won't last, and neither will this good one, so enjoy it fully. Mindfulness apps on your phone grew from Buddhist meditation.",
    today: "About 500 million Buddhists worldwide, in Sri Lanka, Thailand, Myanmar, Tibet, Japan and beyond. In India, millions follow the Navayana Buddhism begun by Dr Ambedkar, especially in Maharashtra.",
    people: [
      { n: "The Buddha", y: -480, t: "Taught the Four Noble Truths and the Middle Way between too much indulgence and too much hardship." },
      { n: "Emperor Ashoka", y: -260, t: "After the bloody Kalinga war he turned to dhamma, carving messages of tolerance on rocks and pillars." },
      { n: "Nagarjuna", y: 150, t: "Founder of the Middle Way school (Madhyamaka): everything is 'empty' of independent existence." },
      { n: "Vasubandhu", y: 380, t: "A Yogachara thinker who studied how the mind builds the world we experience." },
      { n: "Dharmakirti", y: 620, t: "A brilliant logician, still studied in Tibetan monasteries." },
      { n: "Shantideva", y: 700, t: "Wrote 'The Way of the Bodhisattva', a guide to compassion, from the Nalanda university." },
      { n: "Dr B. R. Ambedkar", y: 1956, t: "The architect of India's constitution. He embraced Buddhism with hundreds of thousands of followers as a path of equality." }
    ]
  },
  {
    id: "charvaka", name: "Charvaka (materialism)", color: "#7d6b5d", from: -600, to: 1400, ongoing: false,
    everyday: "'Show me the evidence' is a healthy habit. Check claims, and don't believe something only because it's old or popular.",
    today: "There's no organised community today, but the questioning spirit lives on in India's rationalist and science-education movements.",
    people: [
      { n: "Ajita Kesakambali", y: -500, t: "A contemporary of the Buddha who taught that a person is only the four elements." },
      { n: "Jayarashi Bhatta", y: 800, t: "Wrote a sharp sceptical book arguing that no method of knowing is fully reliable." }
    ]
  },
  {
    id: "ajivika", name: "Ajivika (fate)", color: "#8f7aa8", from: -500, to: 1300, ongoing: false,
    everyday: "Ajivikas believed everything is fixed by fate (niyati). That's a great prompt for a family dinner debate: do we really choose, or is everything already decided?",
    today: "The tradition has died out. Its question about free will and determinism is still debated by neuroscientists and philosophers.",
    people: [
      { n: "Makkhali Gosala", y: -490, t: "A leader of the Ajivikas and a rival of both the Buddha and Mahavira." }
    ]
  },
  {
    id: "samkhya", name: "Samkhya", color: "#2f7f78", from: -500, to: 1600, ongoing: true,
    everyday: "You're the watcher of your thoughts, not the thoughts themselves. The three gunas give an easy daily check-in: am I calm (sattva), restless (rajas) or sluggish (tamas) right now?",
    today: "Samkhya has few followers as a separate school, but its ideas (the gunas, purusha and prakriti) live on in Ayurveda, yoga and the Gita.",
    people: [
      { n: "Kapila", y: -500, t: "The legendary founder. His dates are unknown." },
      { n: "Ishvarakrishna", y: 350, t: "Wrote the Samkhya Karika, the main surviving text of the school." }
    ]
  },
  {
    id: "yoga", name: "Yoga", color: "#3e9c8f", from: -200, to: 2026, ongoing: true,
    everyday: "Five slow breaths before you reply to an angry message is yoga too. Patanjali's first rules are ethical: don't harm, don't lie, don't steal.",
    today: "Practised by hundreds of millions of people worldwide. The UN marks International Day of Yoga on 21 June (since 2015).",
    people: [
      { n: "Patanjali", y: 200, t: "Compiled the Yoga Sutras: 'Yoga is the stilling of the movements of the mind.'" },
      { n: "Svatmarama", y: 1450, t: "Wrote the Hatha Yoga Pradipika, the classic guide to postures and breathing." },
      { n: "Swami Vivekananda", y: 1896, t: "His book 'Raja Yoga' introduced Patanjali to the West." },
      { n: "T. Krishnamacharya", y: 1930, t: "The 'father of modern yoga', who taught B.K.S. Iyengar and K. Pattabhi Jois." }
    ]
  },
  {
    id: "nyaya", name: "Nyaya (logic)", color: "#3a6ea5", from: -200, to: 1800, ongoing: true,
    everyday: "Before forwarding a WhatsApp message, ask the Nyaya question: how do I know this? Did I see it, reason it out, or just hear it, and is that source reliable?",
    today: "Still taught in traditional Sanskrit schools, and admired by logicians and computer scientists who study knowledge representation.",
    people: [
      { n: "Gautama (Akshapada)", y: 150, t: "Compiled the Nyaya Sutras, a handbook of reasoning and debate." },
      { n: "Udayana", y: 980, t: "Gave famous arguments for the existence of God using logic." },
      { n: "Gangesha", y: 1325, t: "Began 'New Logic' (Navya-Nyaya), a precise technical language for reasoning." },
      { n: "Raghunatha Shiromani", y: 1500, t: "A star of the Navadvipa school in Bengal who challenged old categories." }
    ]
  },
  {
    id: "vaisheshika", name: "Vaisheshika (atoms)", color: "#4a5fa8", from: -200, to: 1100, ongoing: false,
    everyday: "Big things are made of small things. Big habits are made of small daily actions, too.",
    today: "It merged with Nyaya around 1000 CE, and the combined Nyaya-Vaisheshika school is still studied. Kanada is often celebrated in India as an early thinker about atoms.",
    people: [
      { n: "Kanada", y: -150, t: "Proposed that the world is made of indivisible atoms (paramanu)." },
      { n: "Prashastapada", y: 550, t: "Wrote the main commentary that organised the school's ideas." }
    ]
  },
  {
    id: "mimamsa", name: "Mimamsa (interpretation)", color: "#6b5aa6", from: -200, to: 1800, ongoing: true,
    everyday: "Read instructions carefully and in context. Many family and office arguments are really arguments about what a rule or a message meant.",
    today: "Its rules of interpretation are still used in Hindu ritual and law, and Indian courts have cited Mimamsa principles when interpreting statutes.",
    people: [
      { n: "Jaimini", y: -150, t: "Compiled the Mimamsa Sutras on the meaning of Vedic duty (dharma)." },
      { n: "Shabara", y: 400, t: "Wrote the classic commentary on Jaimini." },
      { n: "Kumarila Bhatta", y: 680, t: "A great defender of the Vedas who debated the Buddhists." }
    ]
  },
  {
    id: "gita", name: "Epics and the Gita", color: "#d9771e", from: -400, to: 2026, ongoing: true,
    everyday: "Do your best and let go of the result. It works for exams, jobs, sport and parenting. When you feel stuck like Arjuna, talking it through with a wise friend is the first step.",
    today: "Read by Hindus worldwide and by millions of others. Gandhi called it his 'mother', and it's one of the world's most translated books.",
    people: [
      { n: "Mahabharata takes shape", y: -300, t: "The great epic grows over centuries, with the Gita at its heart." },
      { n: "Bhagavad Gita", y: -150, t: "Krishna's teaching to Arjuna on the battlefield (date estimates range widely)." },
      { n: "Bal Gangadhar Tilak", y: 1915, t: "In 'Gita Rahasya', written in prison, he read the Gita as a call to action." },
      { n: "Mahatma Gandhi", y: 1929, t: "Translated it as 'Anasakti Yoga', the yoga of non-attachment." }
    ]
  },
  {
    id: "advaita", name: "Advaita Vedanta", color: "#b5476b", from: 550, to: 2026, ongoing: true,
    everyday: "Many of our fears are 'ropes mistaken for snakes'. Turn on the light (check the facts) before you panic.",
    today: "Followed through the Shankara mathas (Sringeri, Dwarka, Puri, Jyotirmath, and Kanchi), the Ramakrishna Mission and the Chinmaya Mission, and by many spiritual seekers worldwide.",
    people: [
      { n: "Gaudapada", y: 600, t: "His verses on the Mandukya Upanishad laid the ground for Advaita." },
      { n: "Adi Shankara", y: 740, t: "Walked across India, debated widely and set up monastic centres. Brahman alone is real." },
      { n: "Vidyaranya", y: 1350, t: "A scholar who also helped found the Vijayanagara Empire." },
      { n: "Sri Ramakrishna", y: 1870, t: "A mystic of Dakshineswar who said all paths lead to the same truth." },
      { n: "Swami Vivekananda", y: 1893, t: "Opened his speech to the Parliament of Religions in Chicago with 'Sisters and brothers of America'." },
      { n: "Ramana Maharshi", y: 1930, t: "Taught a simple practice: keep asking 'Who am I?'" }
    ]
  },
  {
    id: "vishishta", name: "Vishishtadvaita", color: "#c0603f", from: 600, to: 2026, ongoing: true,
    everyday: "We're all different and all connected, like cells in one body. Real unity doesn't need everyone to be the same.",
    today: "Sri Vaishnavas, especially in Tamil Nadu and Karnataka, with major centres at Srirangam and Melkote.",
    people: [
      { n: "The Alvars", y: 750, t: "Tamil poet-saints whose songs of love for Vishnu fed into the school." },
      { n: "Ramanuja", y: 1080, t: "Taught that the world and souls are the 'body' of God, and opened temple doors to people of lower castes." },
      { n: "Vedanta Desika", y: 1300, t: "A poet and philosopher who defended and expanded Ramanuja's thought." }
    ]
  },
  {
    id: "dvaita", name: "Dvaita", color: "#9a4f86", from: 1238, to: 2026, ongoing: true,
    everyday: "It's fine to be humble and look up to something bigger than yourself. Gratitude makes people happier.",
    today: "Madhva communities, mainly in Karnataka, centred on the eight mathas of Udupi and the Krishna temple there.",
    people: [
      { n: "Madhvacharya", y: 1280, t: "God, souls and matter are forever distinct. Devotion is the way." },
      { n: "Vyasatirtha", y: 1500, t: "A great debater and adviser to the Vijayanagara kings." },
      { n: "Purandara Dasa", y: 1530, t: "A singer-saint, called the father of Carnatic music." }
    ]
  },
  {
    id: "shaiva", name: "Shaiva philosophies", color: "#6d6f2e", from: 500, to: 2026, ongoing: true,
    everyday: "Kashmir Shaivism says the world is a joyful play of consciousness. Wonder and creativity can be spiritual too.",
    today: "Shaiva Siddhanta lives on in Tamil temples and monasteries (adheenams); Lingayats, a large community in Karnataka, follow Basava; Kashmir Shaivism has revived through teachers like Swami Lakshman Joo.",
    people: [
      { n: "Tirumular", y: 700, t: "Wrote the Tirumantiram: 'Love is God.'" },
      { n: "Vasugupta", y: 850, t: "Received the Shiva Sutras, the foundation of Kashmir Shaivism." },
      { n: "Abhinavagupta", y: 1000, t: "A genius of philosophy and aesthetics who explained how art moves us (rasa)." },
      { n: "Basava", y: 1160, t: "A reformer who rejected caste and taught that 'work is worship' (kayakave kailasa)." },
      { n: "Meykandar", y: 1230, t: "Systematised Tamil Shaiva Siddhanta." }
    ]
  },
  {
    id: "bhakti", name: "Bhakti movements", color: "#d0612f", from: 600, to: 2026, ongoing: true,
    everyday: "Sing, dance and love wholeheartedly. Bhakti says devotion is open to everyone, whatever their caste, gender or learning.",
    today: "Pushtimarg (Gujarat, Rajasthan), Gaudiya Vaishnavas and ISKCON worldwide, Varkaris of Maharashtra (whose yearly Pandharpur pilgrimage draws hundreds of thousands), and the Kabir Panth.",
    people: [
      { n: "Nimbarka", y: 1200, t: "Taught difference-and-non-difference (bhedabheda), with devotion to Radha and Krishna." },
      { n: "Dnyaneshwar", y: 1290, t: "Wrote a Marathi commentary on the Gita so ordinary people could read it." },
      { n: "Kabir", y: 1480, t: "A weaver-poet who mocked empty ritual in both Hinduism and Islam." },
      { n: "Vallabha", y: 1500, t: "Founded the Pushtimarg path of grace (Shuddhadvaita)." },
      { n: "Chaitanya", y: 1510, t: "Spread joyful singing of God's names (kirtan) in Bengal and Odisha." },
      { n: "Mirabai", y: 1530, t: "A Rajput princess who chose devotion to Krishna over royal convention." },
      { n: "Tulsidas", y: 1574, t: "Wrote the Ramcharitmanas, the Ramayana in Awadhi." },
      { n: "ISKCON founded", y: 1966, t: "A. C. Bhaktivedanta Swami Prabhupada brings Krishna bhakti to New York." }
    ]
  },
  {
    id: "sikh", name: "Sikh thought", color: "#2c6aa0", from: 1469, to: 2026, ongoing: true,
    everyday: "Earn honestly, share with others and remember God (kirat karo, vand chhako, naam japo). Langar, the free community kitchen, feeds anyone who walks in.",
    today: "About 25–30 million Sikhs worldwide, centred in Punjab with large communities in Canada, the UK and the US.",
    people: [
      { n: "Guru Nanak", y: 1500, t: "'There is no Hindu, there is no Muslim': one God and equal humanity." },
      { n: "Adi Granth compiled", y: 1604, t: "Guru Arjan compiles the scripture, including hymns by Hindu and Muslim saints." },
      { n: "Khalsa founded", y: 1699, t: "Guru Gobind Singh creates the Khalsa and later names the scripture the eternal Guru." }
    ]
  },
  {
    id: "modern", name: "Modern Indian thinkers", color: "#3a4b8c", from: 1800, to: 2026, ongoing: true,
    everyday: "Old wisdom can be used to fight for fairness: Gandhi's non-violent protest, Ambedkar's equality, Tagore's open-minded education.",
    today: "These thinkers shape Indian civic life, education and the global non-violence and civil rights movements (Martin Luther King Jr. learned from Gandhi).",
    people: [
      { n: "Ram Mohan Roy", y: 1828, t: "Founded the Brahmo Samaj and campaigned against sati." },
      { n: "Dayananda Saraswati", y: 1875, t: "Founded the Arya Samaj: 'Back to the Vedas', against caste by birth." },
      { n: "Gandhi's satyagraha", y: 1906, t: "Truth-force: non-violent resistance, rooted in the Gita, Jainism and Tolstoy." },
      { n: "Rabindranath Tagore", y: 1913, t: "A poet-philosopher and the first Asian Nobel laureate. He founded Santiniketan." },
      { n: "Sri Aurobindo", y: 1926, t: "Integral yoga: human consciousness is still evolving." },
      { n: "J. Krishnamurti", y: 1929, t: "Dissolved the order built around him: 'Truth is a pathless land.'" },
      { n: "S. Radhakrishnan", y: 1923, t: "A philosopher who explained Indian thought to the world, later President of India." }
    ]
  }
];
