// Bridges of Thought: old customs that don't fit today, across all the religions on the site.
// Each entry separates what historians can document from popular explanations without good evidence.
// Explaining why a custom arose is not a defence of it: each entry also says who it harmed and where it stands now.

const CUSTOMS = [
  { id: "untouch", name: "Untouchability", faith: "Hindu society (also in other Indian communities)",
    what: "Some communities were treated as 'polluting' by birth and barred from temples, wells, schools and shared meals.",
    why: "Religious ideas of ritual purity and pollution, written into law books like the Manusmriti, joined to a fixed division of labour that benefited landowning and priestly castes.",
    myth: "Popular claim: caste was 'originally only by profession, not birth', citing Gita 4.13. Some early texts do link varna to qualities and action, but by the time of the law books it was clearly by birth, and untouchability had no basis in merit at all.",
    harm: "Hundreds of millions of people over many centuries, denied dignity, education, land and safety.",
    today: "Abolished by India's constitution (Article 17, 1950) and punished under the SC/ST (Prevention of Atrocities) Act 1989, but discrimination and violence continue." },
  { id: "sati", name: "Sati (widow-burning)", faith: "Some Hindu communities",
    what: "A widow burning herself, or being burned, on her husband's funeral pyre.",
    why: "Documented as early as Greek accounts of the 4th century BCE and an inscription at Eran (510 CE). It was glorified among some warrior and elite groups as wifely devotion and family honour. Historians link its rise in early 19th-century Bengal to widows' property rights there, which gave relatives a motive.",
    myth: "Popular claim: 'it began to protect women from invaders.' The evidence doesn't support this: the practice is recorded well before the Islamic conquests. Rajput jauhar during sieges is a separate custom.",
    harm: "Women, often under pressure from family and priests; it was always a small minority of widows, but each case was a killing.",
    today: "Banned in Bengal in 1829, led by Ram Mohan Roy with Governor-General Bentinck; India's Commission of Sati (Prevention) Act 1987 also bans glorifying it." },
  { id: "widow", name: "Ban on widows remarrying; widows' isolation", faith: "Upper-caste Hindu society (similar customs elsewhere)",
    what: "Widows, even child widows, were forbidden to remarry, had their heads shaved, wore white and lived apart, often in Vrindavan or Varanasi.",
    why: "Ideas of a wife's lifelong bond to one husband, fear that a widow's property would leave the family, and control of women's sexuality.",
    myth: "It is sometimes presented as ancient Vedic law, but the Vedas and early texts allow widow remarriage (niyoga and remarriage appear in the Mahabharata and early law books).",
    harm: "Millions of women and girls, many widowed as children.",
    today: "The Hindu Widows' Remarriage Act 1856, campaigned for by Ishwar Chandra Vidyasagar, made it legal; stigma survives in places." },
  { id: "child", name: "Child marriage", faith: "Many societies worldwide, Hindu, Muslim, Christian and others",
    what: "Marrying girls (and sometimes boys) before adulthood, often before puberty.",
    why: "Guarding a girl's virginity and family honour, forming alliances, lower dowries for younger brides, short life expectancy, and religious law books in several traditions that set very young ages.",
    myth: "Popular claim: 'it protected girls from invaders.' Early marriage is recorded in Indian law books centuries before those invasions, and was common in medieval Europe and the Middle East too.",
    harm: "Girls' health, education and safety; early childbirth is dangerous.",
    today: "India's Child Marriage Restraint Act 1929 (the Sarda Act), now the Prohibition of Child Marriage Act 2006, sets 18 for women; UNICEF reports it is declining but still affects millions of girls worldwide." },
  { id: "dowry", name: "Dowry", faith: "South Asian society across faiths",
    what: "Gifts and money demanded from a bride's family by the groom's family.",
    why: "It grew from stridhana, a woman's own property given at marriage. Over time, as women lost property rights and status, it turned into a payment to the groom's family.",
    myth: "It is sometimes called a religious duty; neither Hindu scripture nor Islam requires it (in Islam the groom gives the bride mahr).",
    harm: "Brides and their families; India's crime statistics record around 6,000–7,000 dowry deaths a year in recent years.",
    today: "Illegal under the Dowry Prohibition Act 1961, but still widespread." },
  { id: "menstrual", name: "Menstrual taboos", faith: "Hinduism, Judaism, Islam, some Christian and many other traditions",
    what: "Women during their periods kept from temples, kitchens, prayer or touch; in Nepal's chhaupadi custom, sent to sleep in huts.",
    why: "Ancient ideas about blood and ritual purity found across many cultures, such as niddah in Judaism (Leviticus 15) and not praying or fasting during menstruation in Islam.",
    myth: "Popular modern claim: 'it was to give women rest.' This is a later, kind reinterpretation; ancient texts give purity, not rest, as the reason.",
    harm: "Women's dignity and sometimes their lives: deaths in chhaupadi huts have been reported in Nepal.",
    today: "Chhaupadi was criminalised in Nepal in 2017; India's Supreme Court allowed women of all ages into Sabarimala in 2018, a ruling still under review. Many believers now keep the custom only as a personal choice or not at all." },
  { id: "sacrifice", name: "Animal sacrifice", faith: "Vedic religion, ancient Judaism, Greek and Roman religion, Islam (Eid), some Hindu goddess temples",
    what: "Killing animals as offerings to God or the gods.",
    why: "Gift-exchange with the divine, sharing meat in a community feast, and marking great occasions.",
    myth: "Critics sometimes claim all Hindus once ate beef or that no Hindu ever sacrificed animals; the truth is that Vedic ritual included animal sacrifice, which the Buddha, Mahavira and later Hindu reformers rejected.",
    harm: "Animals; critics also object to cruel methods.",
    today: "Temple sacrifice in Judaism ended with the Temple's destruction in 70 CE. Many Hindus replaced it with offerings of coconuts or pumpkins; Nepal's Gadhimai festival has been urged to stop. Muslims sacrifice at Eid al-Adha and share the meat with the poor." },
  { id: "jizya", name: "Jizya tax on non-Muslims", faith: "Medieval Muslim states",
    what: "A poll tax paid by non-Muslim adult men in exchange for protection and exemption from military service.",
    why: "Qur'an 9:29 and early conquest treaties; it raised revenue and marked who belonged to the ruling community.",
    myth: "It is sometimes described as a simple 'protection fee' or, oppositely, as a ruinous punishment everywhere; in reality its weight varied greatly by ruler and period.",
    harm: "Non-Muslim subjects, who were second-class citizens in law.",
    today: "Akbar abolished it in 1564; Aurangzeb reimposed it in 1679; the Ottoman Empire abolished it in 1856. It has no place in modern states, though ISIS revived it." },
  { id: "blasphemy", name: "Death for blasphemy or leaving one's faith", faith: "Ancient Israel, medieval Christianity, classical Islamic law",
    what: "Execution for insulting God or abandoning the faith.",
    why: "When religion and the state were one, rejecting the faith looked like treason (Leviticus 24:16; medieval heresy laws; classical Islamic jurisprudence on apostasy).",
    myth: "Some say the Qur'an itself sets death for apostasy; it condemns apostasy but sets no worldly punishment, and many modern Muslim scholars argue the classical rule was political.",
    harm: "Thinkers, minorities and dissenters, from the heretics of medieval Europe to people accused today.",
    today: "Most countries have abolished blasphemy laws; Pakistan and some others still have severe ones, often misused against minorities." },
  { id: "excommunication", name: "Excommunication and shunning", faith: "Judaism (cherem), Christianity, caste councils in India",
    what: "Cutting a person off from their community.",
    why: "Protecting the group's beliefs and discipline.",
    myth: "",
    harm: "Free thinkers: Baruch Spinoza was expelled by Amsterdam's Jewish community in 1656 for his ideas; Gandhi was declared an outcaste by his Modh Bania caste in 1888 for sailing to England.",
    today: "Still used in some communities; in India, caste councils (khap panchayats) that punish couples have been condemned by the Supreme Court." },
  { id: "kalapani", name: "The taboo on crossing the sea (kala pani)", faith: "Orthodox Hinduism",
    what: "Travelling overseas meant losing caste.",
    why: "Fear of being unable to keep purity rules about food and contact abroad.",
    myth: "",
    harm: "Travellers, students and indentured workers, who were often shunned.",
    today: "Faded completely; today the Indian diaspora is one of the largest in the world." },
  { id: "devadasi", name: "The devadasi system", faith: "Some Hindu temples, especially in South India",
    what: "Girls 'married' to a temple deity, who served as dancers and musicians.",
    why: "Originally a respected role preserving classical dance and music (Bharatanatyam descends from it), but over time, with the decline of temple patronage, it became linked to sexual exploitation.",
    myth: "",
    harm: "Girls, usually from poor and Dalit families.",
    today: "Banned by the Madras Devadasis Act 1947 and later laws in Karnataka (1982) and Andhra Pradesh (1988); illegal dedications still occur in a few areas." },
  { id: "indulgence", name: "Selling indulgences", faith: "Medieval Catholic Church",
    what: "Payments that were said to shorten a soul's time in purgatory.",
    why: "Teaching about the 'treasury of merit', turned into fund-raising, notably for St Peter's Basilica in Rome.",
    myth: "",
    harm: "Ordinary believers who paid out of fear.",
    today: "Martin Luther's 95 Theses (1517) attacked the practice, triggering the Reformation; the Council of Trent banned their sale (1562). Indulgences still exist in Catholic teaching but cannot be bought." },
  { id: "polygamy", name: "Polygamy", faith: "Biblical patriarchs and kings, Islam, Hindu kings, others",
    what: "A man having several wives.",
    why: "The need for heirs, political alliances, and providing for widows after wars; the Qur'an (4:3) allows up to four wives on condition of treating them justly, and says that if you fear you can't, marry one.",
    myth: "",
    harm: "Often wives' equality and security.",
    today: "Banned for Hindus in India (Hindu Marriage Act 1955) and for Christians; allowed under Muslim personal law in India and many countries, but rare, and restricted by law in Tunisia, Turkey and elsewhere." },
  { id: "inherit", name: "Daughters inheriting less, or nothing", faith: "Hindu law, Islamic law, Biblical law, European law",
    what: "Sons inheriting family land and property, daughters little or none.",
    why: "Property stayed in the male line because daughters 'left' for their husband's family.",
    myth: "",
    harm: "Women's economic independence.",
    today: "India's Hindu Succession Act (1956), amended in 2005, gave daughters equal rights to ancestral property. The Qur'an (4:11) gave daughters a fixed half share, which was progressive in the 7th century; the Bible's daughters of Zelophehad (Numbers 27) won inheritance rights." },
  { id: "food", name: "Food rules whose original reasons are debated", faith: "Jewish kosher, Islamic halal, Hindu cow protection, Jain diet",
    what: "No pork in Judaism and Islam; no beef for most Hindus; Jains avoid root vegetables.",
    why: "Scriptures give them as divine commands or as non-violence (Jain), while scholars offer theories: the anthropologist Mary Douglas (1966) saw kosher rules as a way of sorting creation into clean categories; Marvin Harris argued the cow was more valuable alive for milk, ploughing and dung.",
    myth: "Popular modern claim: the pork ban was 'because of trichinosis'. This is a later health explanation; the texts don't give it.",
    harm: "Mostly none, though cow protection has been used as a pretext for mob violence in India.",
    today: "Still kept by many believers as a meaningful identity and discipline, whatever their origin." }
];

EXTRA.custom = { prefix: "c-", label: "Old custom explained", items: CUSTOMS, title: x => x.name };
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  EXTRA.custom.render = x => `
    <div class="kind">Old custom explained</div><h2 id="mTitle">${esc(x.name)}</h2>
    <div class="src-line">${esc(x.faith)}</div>
    <h3>What it was</h3><p>${esc(x.what)}</p>
    <h3>Why it arose (what historians can document)</h3><p>${esc(x.why)}</p>
    ${x.myth ? `<div class="differ"><b>Popular explanations and what the evidence says:</b> ${esc(x.myth)}</div>` : ""}
    <div class="differ"><b>Who it harmed:</b> ${esc(x.harm)}</div>
    <div class="alike"><b>Where it stands now:</b> ${esc(x.today)}</div>
    <p class="src">Explaining how a custom arose is not a defence of it.</p>`;
  EXTRA.custom.plain = x => [x.name, x.faith, "", "What it was: " + x.what, "Why it arose: " + x.why, x.myth ? "Popular explanations: " + x.myth : "", "Who it harmed: " + x.harm, "Where it stands now: " + x.today, ""].join("\n");
  const prev = window.EXPLORE_INIT;
  window.EXPLORE_INIT = function (api) {
    if (prev) prev(api);
    const el = document.getElementById("customCards"); if (!el) return;
    el.innerHTML = CUSTOMS.map(c => `<button class="card qcard" data-open="c-${c.id}"><b>${esc(c.name)}</b><small>${esc(c.faith)}</small><span class="more">Why it arose, who it harmed, where it stands →</span></button>`).join("");
  };
})();
