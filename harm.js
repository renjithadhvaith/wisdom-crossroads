// Bridges of Thought: when faith is turned to violence.
// Every tradition on the site is held to the same standard. Figures are given as ranges and their sources named;
// where historians disagree or evidence is thin, the text says so. Non-graphic by design; Kids mode shows a gentle version.
// Loaded after explore.js and before app.js.

const HARM = [
  { id: "vedic", era: "c. 1500–500 BCE", title: "Conflict and hierarchy in the Vedic age", faith: "Early Vedic religion",
    kid: "Even in very old times people sometimes fought and treated others as lower. Later teachers in India said this was wrong.",
    what: "The Rigveda's hymns ask Indra for victory over enemies called Dasas and Dasyus, and a late hymn (the Purusha Sukta, 10.90) describes the four varnas coming from different parts of a cosmic being. Over many centuries, this grew into a birth-based hierarchy.",
    why: "Competition between pastoral tribes for cattle, land and water, given religious language; and a priestly and warrior elite justifying its rank as part of cosmic order.",
    debate: "Evidence is thin. The old idea of a violent 'Aryan invasion' that destroyed the Indus cities is rejected by most scholars today; the Dasas may be rival groups rather than a conquered race. Who the Vedic people were remains hotly debated.",
    resist: "The Upanishads put knowledge above ritual; the Buddha and Mahavira rejected animal sacrifice and said worth comes from conduct, not birth (for example the Vasettha Sutta).",
    src: "Romila Thapar, Early India (2002); Upinder Singh, Political Violence in Ancient India (2017)" },
  { id: "caste", era: "c. 300 BCE – today", title: "Caste and untouchability", faith: "Hindu society (and caste among other Indian communities)",
    kid: "For a long time some people were treated as 'untouchable' because of the family they were born into. Brave people fought to end this, and it's against India's law today.",
    what: "Law books such as the Manusmriti (c. 200 BCE–200 CE) set harsh rules and punishments by caste, and whole communities were treated as 'untouchable', barred from temples, wells and schools. Caste spread into Sikh, Muslim and Christian communities in India too. Violence against Dalits continues: official Indian crime data records around 50,000 crimes against Scheduled Castes a year in recent years.",
    why: "Religious ideas of purity and pollution joined to land, labour and power; those at the top gained from keeping the order fixed.",
    debate: "Scholars debate how rigid caste was in different periods, and how far British census-taking hardened it. Few dispute the harm.",
    resist: "The Buddha, Basava, Kabir, Ravidas and the bhakti saints; Jyotirao Phule; Narayana Guru; and B. R. Ambedkar, who publicly burned the Manusmriti in 1927 and wrote equality into India's constitution, which abolished untouchability (Article 17).",
    src: "B. R. Ambedkar, Annihilation of Caste (1936); Susan Bayly, Caste, Society and Politics in India (1999); National Crime Records Bureau, Crime in India" },
  { id: "early", era: "c. 200 BCE – 1200 CE", title: "Rivalry between Indian faiths", faith: "Hindu, Buddhist and Jain kings",
    kid: "Sometimes kings who followed one faith were unfair to people of another.",
    what: "Some texts tell of persecution: Buddhist texts say King Pushyamitra Shunga (2nd century BCE) attacked monasteries; the pilgrim Xuanzang says King Shashanka (7th century) cut down the Bodhi tree; a Tamil Shaiva legend tells of Jains being impaled at Madurai; the Kashmiri chronicle Rajatarangini says King Harsha (11th century) melted down temple images for their metal.",
    why: "Competition for royal patronage, land and temple wealth; religion often marked political rivals.",
    debate: "Many of these stories were written by rivals or long afterwards, and historians doubt several of them. Most Indian kings also funded several faiths at once.",
    resist: "Ashoka's edicts urged respect for all sects; many kings, like the Guptas and Harsha of Kanauj, supported Buddhists, Jains and Brahmins together.",
    src: "Upinder Singh, Political Violence in Ancient India (2017); Romila Thapar, Early India (2002)" },
  { id: "israel", era: "Biblical era", title: "Conquest stories in the Hebrew Bible", faith: "Ancient Israel",
    kid: "Some old stories in the Bible describe wars. Many historians think the stories were not literal history.",
    what: "The books of Deuteronomy and Joshua describe the Israelites conquering Canaan and 'devoting to destruction' (herem) whole towns.",
    why: "Ancient Near Eastern war language, also found on the Moabite Mesha Stele, used to explain a people's claim to its land.",
    debate: "Most archaeologists find little evidence for a sudden violent conquest; Israel seems to have emerged gradually inside Canaan. Jewish tradition has long read these passages as unrepeatable. Later Christians did use them to justify colonial wars.",
    resist: "The prophets (Micah 6:8: 'do justly, and to love mercy, and to walk humbly') and the rabbis, who taught that 'whoever destroys a single life destroys a whole world' (Mishnah Sanhedrin 4:5).",
    src: "Israel Finkelstein and Neil Asher Silberman, The Bible Unearthed (2001)" },
  { id: "rome", era: "64–415 CE", title: "When the persecuted became powerful", faith: "Roman religion and early Christianity",
    kid: "Christians were first treated badly by Rome. Later, when Christians ruled, some treated others badly too.",
    what: "Christians were persecuted by Roman emperors at times between 64 and 311. After Christianity became the empire's religion (380), temples were closed and some destroyed, 'heretics' were punished, and in 415 a Christian mob in Alexandria killed the philosopher Hypatia.",
    why: "For Rome, refusing the gods seemed disloyal to the state; for the later Christian empire, one faith meant one empire. City politics and power struggles fed the riots.",
    debate: "Numbers of martyrs were smaller than later legends claimed, probably in the low thousands. Hypatia's death mixed religion with a feud between the bishop and the governor.",
    resist: "Early Christian writers like Tertullian and Lactantius argued that religion cannot be forced.",
    src: "Candida Moss, The Myth of Persecution (2013); Edward Watts, Hypatia (2017)" },
  { id: "crusade", era: "1095–1291", title: "The Crusades", faith: "Latin Christianity and Islam",
    kid: "Long ago, armies fought over Jerusalem, a city holy to Jews, Christians and Muslims.",
    what: "Popes called armies to take Jerusalem and the Holy Land. On the way, crusaders massacred Jewish communities in the Rhineland (1096); the capture of Jerusalem (1099) ended in a massacre of Muslims and Jews; the Fourth Crusade sacked Christian Constantinople (1204). Muslim rulers fought back and in turn massacred captives at times.",
    why: "Religious promises of forgiveness, mixed with land, plunder, papal politics, and knights seeking glory.",
    debate: "Death tolls for Jerusalem in 1099 range from a few thousand to tens of thousands in medieval sources; historians favour the lower figures. Historians also debate how far the Crusades were a response to earlier Muslim conquests.",
    resist: "Francis of Assisi crossed the battle lines in 1219 to talk peacefully with Sultan al-Kamil; Bernard of Clairvaux condemned the attacks on Jews.",
    src: "Thomas Asbridge, The Crusades (2010); Jonathan Riley-Smith, The Crusades: A History" },
  { id: "conquest", era: "632 CE onward", title: "Empires under the banner of faith", faith: "Early Islamic and later Muslim states",
    kid: "Some kings built empires and said they were doing it for their religion.",
    what: "Arab armies conquered lands from Spain to Sindh within a century of the Prophet's death; later dynasties expanded further. Non-Muslims could keep their faith as 'protected people' (dhimmi) by paying a tax (jizya), but conquest brought killing, enslavement and, at times, forced conversion.",
    why: "State-building, tribute and booty as much as faith; religion gave unity and legitimacy to the new empire.",
    debate: "Historians disagree on how far religion drove the conquests, and conversion was mostly slow and social rather than forced.",
    resist: "The Qur'an's 'There is no compulsion in religion' (2:256) was often cited by Muslim jurists, and many Muslim rulers protected Jewish and Christian communities.",
    src: "Hugh Kennedy, The Great Arab Conquests (2007); Fred Donner, Muhammad and the Believers (2010)" },
  { id: "temples", era: "1000–1707", title: "Temple raids and religious policy in medieval India", faith: "Some Muslim sultans and emperors (and some Hindu kings)",
    kid: "Some rulers in India broke temples of other faiths. Others, like Akbar, protected all faiths.",
    what: "Mahmud of Ghazni raided northern Indian temples, including Somnath (1026), for their gold. Some later sultans destroyed temples in conquered capitals. Aurangzeb ordered the destruction of major temples, such as Kashi Vishwanath (1669), reimposed the jizya tax (1679), and executed the ninth Sikh Guru, Tegh Bahadur (1675).",
    why: "Plunder, and destroying the royal temples of defeated kings as a political statement; at times religious zeal and a ruler's wish to look orthodox.",
    debate: "The historian Richard Eaton documented about 80 cases of temple desecration between 1192 and 1760, mostly tied to war and politics; others argue the true number and the role of religion were much larger. Hindu kings also sometimes looted rivals' temples.",
    resist: "Akbar's policy of 'peace with all' (sulh-i kul) and his House of Worship; Dara Shikoh; the Sufi saints; and Guru Tegh Bahadur, who is remembered for giving his life to defend Kashmiri Hindus' right to their own faith.",
    src: "Richard M. Eaton, 'Temple Desecration and Muslim States in Medieval India' (2000); Audrey Truschke, Aurangzeb (2017)" },
  { id: "inquisition", era: "1478–1834", title: "Inquisitions, witch hunts and wars of religion", faith: "Catholic and Protestant Europe (and Portuguese Goa)",
    kid: "In Europe, people were punished for having different beliefs. Today most people see that freedom of belief matters.",
    what: "The Spanish Inquisition tried converted Jews and Muslims suspected of secretly keeping their faith; Spain expelled its Jews in 1492. The Goa Inquisition (1560–1812) persecuted Hindus, Muslims, Jews and new converts in India. Witch hunts killed women and men across Europe. Wars between Catholics and Protestants culminated in the Thirty Years' War (1618–48).",
    why: "Fear of heresy as a danger to society, princes using religion to build their states, and panic in times of plague, famine and war.",
    debate: "Historians estimate the Spanish Inquisition executed about 3,000–5,000 people over 350 years, fewer than legend says; witch-hunt executions were around 40,000–60,000; the Thirty Years' War killed perhaps 4–8 million, mostly through hunger and disease, and was as much about power as faith.",
    resist: "Erasmus, Sebastian Castellio ('To kill a man is not to defend a doctrine, it is to kill a man', 1554) and the Peace of Westphalia (1648), which began Europe's path to religious tolerance.",
    src: "Henry Kamen, The Spanish Inquisition (1997); Brian Levack, The Witch-Hunt in Early Modern Europe; Peter H. Wilson, Europe's Tragedy (2009)" },
  { id: "sikh", era: "1606–1799", title: "Sikh martyrdom and resistance", faith: "Sikhs and the Mughal and Afghan states",
    kid: "Sikh Gurus stood up for freedom of faith, and some gave their lives for it.",
    what: "Guru Arjan (1606) and Guru Tegh Bahadur (1675) were executed by Mughal emperors. Guru Gobind Singh's sons were killed. After his death, Banda Singh Bahadur's revolt (1709–16) captured Sirhind with much bloodshed before he was executed in Delhi. In 1762 an Afghan army killed thousands of Sikhs in one campaign, remembered as the Great Holocaust (Vadda Ghallughara).",
    why: "Empires fearing a growing, armed community; revenge cycles on both sides.",
    debate: "Numbers in the sources vary widely; historians debate how far these were religious or political wars.",
    resist: "Sikh teaching allows force only as a last resort to defend the innocent: Guru Gobind Singh's Zafarnama says it is right to take up the sword only when all other means have failed.",
    src: "J. S. Grewal, The Sikhs of the Punjab (1990)" },
  { id: "partition", era: "1946–1948", title: "The Partition of India", faith: "Hindus, Muslims and Sikhs",
    kid: "When India and Pakistan were created, many families had to leave their homes, and there was terrible fighting. Some neighbours protected each other.",
    what: "As British India was divided into India and Pakistan, riots and massacres swept Punjab, Bengal and beyond. Hindus, Sikhs and Muslims were all both victims and attackers. Women suffered terribly through abduction.",
    why: "Fear of becoming a minority in a new state, political leaders stoking fear, rumour, revenge for earlier killings, and the collapse of police and order.",
    debate: "Estimates of deaths range from about 200,000 to 2 million; between 10 and 20 million people were displaced, one of the largest migrations in history.",
    resist: "Gandhi walked village to village in Noakhali and fasted in Calcutta and Delhi to stop the killing; Khan Abdul Ghaffar Khan; and countless neighbours who hid families of the other faith.",
    src: "Yasmin Khan, The Great Partition (2007); Urvashi Butalia, The Other Side of Silence (1998)" },
  { id: "holocaust", era: "1933–1945", title: "The Holocaust", faith: "Nazi racial ideology, built on centuries of anti-Judaism",
    kid: "During the Second World War, millions of Jewish people were killed because of hatred. People around the world remember them so it never happens again.",
    what: "Nazi Germany murdered about six million Jews, along with Roma, disabled people and others.",
    why: "Nazism was a racial, not Christian, ideology, but it drew on centuries of Christian anti-Jewish teaching, on economic crisis, and on obedience to the state. Most perpetrators were ordinary people.",
    debate: "Historians debate how much the churches failed to resist; some leaders resisted, many stayed silent or collaborated.",
    resist: "Yad Vashem honours over 28,000 'Righteous Among the Nations' who saved Jews, among them Christians and Muslims, such as Albanian families who sheltered Jews under their code of honour, besa. Pastor Dietrich Bonhoeffer was executed for resisting.",
    src: "Christopher Browning, Ordinary Men (1992); Yad Vashem" },
  { id: "southasia", era: "1971 – today", title: "Riots and militancy in modern South Asia", faith: "Hindus, Muslims, Sikhs and Buddhists",
    kid: "Even today, some people hurt others because of religion. Many more people work for peace.",
    what: "Among many episodes: violence against Bengali Hindus and others in 1971; the exodus of Kashmiri Pandits in 1990 after targeted killings; the anti-Sikh massacres in Delhi in 1984 after Indira Gandhi's assassination; Khalistani militancy in Punjab; riots after the Babri Masjid was demolished in 1992; the Gujarat violence of 2002; and attacks on Ahmadis, Christians and Hindus under blasphemy accusations in Pakistan and Bangladesh. In Myanmar, Buddhist nationalist monks helped stir hatred before the army drove out over 700,000 Rohingya Muslims in 2017.",
    why: "Politicians winning votes through religious fear, revenge for earlier violence, rumours spread by media and social media, and police who stand by.",
    debate: "Figures are disputed and often political: for example, about 2,800 died in Delhi in 1984 by official count, and officially 1,044 died in Gujarat in 2002, with other estimates up to about 2,000.",
    resist: "Ashutosh Varshney found that Indian cities where Hindus and Muslims belonged to the same business groups, unions and clubs had far fewer riots. Ordinary people sheltered neighbours in every one of these episodes.",
    src: "Ashutosh Varshney, Ethnic Conflict and Civic Life (2002); Human Rights Watch; UN Independent Fact-Finding Mission on Myanmar (2018)" },
  { id: "jihad", era: "1979 – today", title: "Jihadist terrorism", faith: "Extremist movements claiming Islam",
    kid: "Some groups hurt people and say it is for Islam. Most Muslims, and Islam's scholars, say this is wrong.",
    what: "Groups such as al-Qaeda and ISIS carried out attacks worldwide, including 11 September 2001 (2,977 killed). ISIS (2014–19) committed genocide against the Yazidis, killing thousands and enslaving thousands of women and children, according to the UN.",
    why: "War and state collapse (Afghanistan, Iraq, Syria), humiliation and grievance, a narrow, literal reading of texts, and recruiters offering young people purpose, belonging and adventure.",
    debate: "Most victims of jihadist violence are themselves Muslims. Researchers find most recruits know little religion; social networks matter more than theology.",
    resist: "In 2014 over 120 Muslim scholars published an open letter to the leader of ISIS refuting its theology point by point. The Qur'an (5:32) says killing one innocent soul is like killing all humanity.",
    src: "Scott Atran, Talking to the Enemy (2010); UN Commission of Inquiry on Syria (2016); Open Letter to al-Baghdadi (2014)" },
  { id: "others", era: "1968 – today", title: "Sectarian violence elsewhere", faith: "Christians, Jews and others",
    kid: "In many countries, people of every religion have sometimes used it as an excuse to fight. Peace-makers have helped stop it.",
    what: "The Troubles in Northern Ireland, between mostly Catholic nationalists and mostly Protestant unionists, killed about 3,500 people (1968–98). In Bosnia, Bosnian Serb forces killed about 8,000 Muslim men and boys at Srebrenica (1995). In 1994 a Jewish extremist killed 29 Muslims at prayer in Hebron, and in 1995 a religious nationalist assassinated Israel's prime minister, Yitzhak Rabin. Christian militias, such as the Lord's Resistance Army in Uganda, committed atrocities.",
    why: "Ethnic and national conflicts in which religion marks the sides, plus fears about land, identity and history.",
    debate: "Historians often describe these as ethno-national rather than truly religious conflicts.",
    resist: "Church leaders and women's groups in Northern Ireland helped bring the Good Friday Agreement (1998); Jewish and Muslim leaders condemned the Hebron and other attacks.",
    src: "Marie-Therese Fay et al., Northern Ireland's Troubles; International Criminal Tribunal for the former Yugoslavia" },
  { id: "secular", era: "1793 – today", title: "For comparison: violence without religion", faith: "Secular and anti-religious regimes",
    kid: "People have also hurt others for reasons that have nothing to do with religion.",
    what: "The French Revolution's Terror, Stalin's purges and famines, Mao's Great Leap Forward famine (estimates from about 15 to 45 million dead) and the Khmer Rouge in Cambodia (about 1.5–2 million dead) were led by ideologies hostile to religion. Many of these regimes also persecuted believers.",
    why: "The same forces: an us-versus-them ideology, a promised perfect future, obedience to leaders and dehumanising enemies.",
    debate: "The Encyclopedia of Wars (Phillips and Axelrod, 2004) classes only about 7% of 1,763 recorded wars as primarily religious. Thinkers like Karen Armstrong and William Cavanaugh argue that 'religious violence' is often political violence wearing religious clothes; others, like Sam Harris, argue that beliefs themselves can drive violence.",
    resist: "Dissidents of faith and of none, such as Aleksandr Solzhenitsyn, documented and opposed these crimes.",
    src: "Karen Armstrong, Fields of Blood (2014); William Cavanaugh, The Myth of Religious Violence (2009); Frank Dikötter, Mao's Great Famine (2010)" }
];

const HARM_WHY = [
  ["Us and them", "Religion gives a strong group identity. When a group's 'sacred values' feel threatened, people may refuse any compromise. Anthropologist Scott Atran calls such people 'devoted actors'."],
  ["Leaders who use faith", "Politicians and warlords dress land, power and money in religious language, because it rallies people faster than economics. Karen Armstrong argues this is the most common pattern in history."],
  ["Grievance and humiliation", "Real or remembered injustice, such as a lost war, a massacre or discrimination, makes revenge feel holy."],
  ["Dehumanising words", "Calling others vermin, infidels or traitors makes harming them seem acceptable. Hate speech almost always comes before mass violence."],
  ["Obedience and the crowd", "Stanley Milgram's experiments (1961) showed ordinary people will hurt others when an authority tells them to. Historian Christopher Browning found the same among ordinary men in the Holocaust. In a mob, personal responsibility seems to disappear."],
  ["Belonging, meaning and adventure", "Many recruits are young men looking for purpose, friends and glory. Researcher Marc Sageman found groups of friends join together; theology often comes later."],
  ["Reading texts without context", "Every scripture has battle passages. Taken out of their setting and away from their tradition's interpretation, they can be used as orders."],
  ["Fear and hard times", "Plague, famine, unemployment and rapid change make people look for someone to blame. René Girard called this the scapegoat mechanism."]
];

const HARM_TEACH = [
  ["Hindu and Jain", "'When a person is established in non-violence, hostility falls away in their presence' (Yoga Sutra 2.35). Jainism makes ahimsa its first vow."],
  ["Buddhist", "'All tremble at violence; all fear death. Seeing others as yourself, do not kill or cause to kill' (Dhammapada 129)."],
  ["Sikh", "Take up the sword only when every other means has failed, and only to protect the innocent (Zafarnama of Guru Gobind Singh)."],
  ["Jewish", "'Whoever destroys a single life is as if they destroyed a whole world; whoever saves a single life, as if they saved a whole world' (Mishnah Sanhedrin 4:5)."],
  ["Christian", "'Put up again thy sword into his place: for all they that take the sword shall perish with the sword' (Matthew 26:52, KJV)."],
  ["Muslim", "'Whoever kills a soul, unless for murder or corruption in the land, it is as if he had slain all mankind; and whoever saves one, it is as if he had saved all mankind' (Qur'an 5:32, meaning). 'There is no compulsion in religion' (2:256)."]
];

const HARM_HELP = [
  ["Mixing in everyday life", "Varshney's research in India: shared clubs, unions and business groups between communities prevent riots. Psychologist Gordon Allport's 'contact hypothesis' (1954) found the same."],
  ["Leaders who refuse", "A single respected voice saying 'not in our name' can stop a mob, as Gandhi did in Calcutta in 1947."],
  ["Knowing your own tradition well", "Every faith has strong teaching against violence; people who know it deeply are harder to manipulate."],
  ["Remembering honestly", "Germany's remembrance of the Holocaust and South Africa's Truth and Reconciliation Commission show that facing the past helps prevent repetition."]
];

EXTRA.harm = { prefix: "x-", label: "When faith is turned to violence", items: HARM, title: x => x.title };
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  EXTRA.harm.render = x => `
    <div class="kind">When faith is turned to violence · ${esc(x.era)}</div><h2 id="mTitle">${esc(x.title)}</h2>
    <div class="src-line">${esc(x.faith)}</div>
    <p class="big kid">${esc(x.kid)}</p>
    <div class="adult">
      <h3>What happened</h3><p>${esc(x.what)}</p>
      <h3>Why it happened</h3><p>${esc(x.why)}</p>
      <div class="differ"><b>Where historians disagree, and the numbers:</b> ${esc(x.debate)}</div>
      <div class="alike"><b>Who resisted it:</b> ${esc(x.resist)}</div>
      <p class="src">Sources: ${esc(x.src)}</p>
    </div>`;
  EXTRA.harm.plain = x => [x.title, x.era + " · " + x.faith, "", "What happened: " + x.what, "Why: " + x.why, "Where historians disagree: " + x.debate, "Who resisted: " + x.resist, "Sources: " + x.src, ""].join("\n");

  const prev = window.EXPLORE_INIT;
  window.EXPLORE_INIT = function (api) {
    if (prev) prev(api);
    const $ = s => document.querySelector(s);
    $("#harmCards").innerHTML = HARM.map(h => `<button class="card qcard" data-open="x-${h.id}"><span class="vlang">${esc(h.era)}</span><b>${esc(h.title)}</b><small>${esc(h.faith)}</small></button>`).join("");
    const ul = rows => `<ul class="views">${rows.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>`;
    $("#harmWhy").innerHTML = ul(HARM_WHY);
    $("#harmTeach").innerHTML = ul(HARM_TEACH);
    $("#harmHelp").innerHTML = ul(HARM_HELP);
  };
})();
