// Bridges of Thought: family lines of major Indian figures. Each line says whether it comes from epics and Puranas
// (sacred story, not datable history) or from historical sources, and notes where versions differ.

const INDIAN_LINES = [
  { id: "solar", title: "Rama and the Solar dynasty (Suryavamsha)", kind: "From the epics and Puranas",
    note: "Names and order differ between Valmiki's Ramayana (Bala Kanda 70), Kalidasa's Raghuvamsha and the Puranas. The Buddha's Shakya clan also claimed descent from Ikshvaku.",
    nodes: [
      ["Vaivasvata Manu", "Son of the sun god Surya; the first king of this age"],
      ["Ikshvaku", "Founder of the line, ruling from Ayodhya"],
      ["… Harishchandra …", "The king famed for never telling a lie"],
      ["… Sagara · Bhagiratha …", "Bhagiratha brought the Ganga down to earth to free his ancestors"],
      ["Raghu · Aja", "Raghu gives the line its other name, Raghuvamsha"],
      ["Dasharatha", "King of Ayodhya. Queens: Kausalya, Kaikeyi and Sumitra"],
      ["Rama", "Son of Kausalya. Wife: Sita, daughter of King Janaka of Mithila. Sons: the twins Lava and Kusha"],
      ["Rama's brothers", "Bharata (son of Kaikeyi; wife Mandavi); Lakshmana (wife Urmila) and Shatrughna (wife Shrutakirti), twin sons of Sumitra. The four wives were sisters and cousins from Janaka's family"]
    ] },
  { id: "kuru", title: "The Kurus: Pandavas and Kauravas (Lunar dynasty)", kind: "From the Mahabharata and Puranas",
    note: "The Lunar dynasty (Chandravamsha) begins with the Moon. Versions differ on the generations between Bharata and Kuru, and between Kuru and Shantanu.",
    nodes: [
      ["Soma (the Moon) · Budha and Ila", "The line's divine beginning"],
      ["Pururavas", "Married the celestial nymph Urvashi"],
      ["Ayu · Nahusha · Yayati", "Yayati's sons Yadu and Puru founded the Yadava and Paurava lines"],
      ["… Dushyanta and Shakuntala", "Their son Bharata gave India its name, Bharat"],
      ["… Kuru …", "The Kuru kingdom and the field of Kurukshetra are named after him"],
      ["Shantanu", "With the goddess Ganga: Bhishma, who vowed never to marry. With Satyavati: Chitrangada and Vichitravirya. (Before marriage, Satyavati was mother of the sage Vyasa)"],
      ["Vyasa's sons", "When Vichitravirya died childless, Vyasa fathered Dhritarashtra (with Ambika), Pandu (with Ambalika) and the wise Vidura (with a maidservant)"],
      ["Kauravas", "Dhritarashtra and Gandhari had 100 sons, led by Duryodhana and Duhshasana, and a daughter, Duhshala"],
      ["Pandavas", "Pandu's wives were Kunti and Madri. Kunti's sons by the gods: Yudhishthira (Dharma), Bhima (Vayu) and Arjuna (Indra); Madri's twins Nakula and Sahadeva (the Ashvins). Before marriage Kunti had Karna (by Surya), who fought for the Kauravas"],
      ["Their wives and children", "Draupadi married all five brothers. Arjuna also married Subhadra (Krishna's sister) and Ulupi and Chitrangada; Bhima married Hidimbi (son Ghatotkacha)"],
      ["Abhimanyu → Parikshit → Janamejaya", "Arjuna and Subhadra's son Abhimanyu died in the war; his son Parikshit inherited the throne; the Mahabharata was first recited at Janamejaya's snake sacrifice"]
    ] },
  { id: "yadava", title: "Krishna and the Yadavas", kind: "From the Mahabharata, Harivamsha and Bhagavata Purana",
    note: "Radha, central in later devotion (for example Jayadeva's Gita Govinda, 12th century), is not named in the Mahabharata or the Bhagavata Purana. Lists of Krishna's queens differ.",
    nodes: [
      ["Yadu", "Son of Yayati; ancestor of the Yadavas"],
      ["… Shura", "Father of Vasudeva and of Pritha (Kunti), so Krishna was the Pandavas' cousin"],
      ["Vasudeva and Devaki", "Devaki's brother, King Kamsa of Mathura, imprisoned them and killed their children for fear of a prophecy"],
      ["Krishna", "Eighth son of Devaki, smuggled to Gokul and raised by the cowherds Nanda and Yashoda. His elder brother Balarama was born of Vasudeva's wife Rohini; his sister is Subhadra"],
      ["Krishna's queens", "Eight principal queens (ashtabharya), led by Rukmini, with Satyabhama and Jambavati among them"],
      ["Pradyumna → Aniruddha", "Son and grandson by Rukmini. After the war, the Yadavas destroyed themselves in a drunken quarrel and Dvaraka sank into the sea"]
    ] },
  { id: "buddha", title: "The Buddha's family", kind: "Historical figure; details from early Pali and Sanskrit texts",
    note: "Dates are debated (c. 563–483 or c. 480–400 BCE). Some details, such as the miraculous birth, are later legend.",
    nodes: [
      ["Suddhodana and Maya", "Chief of the Shakya clan at Kapilavastu, and his wife, who died a week after the birth"],
      ["Mahapajapati Gotami", "Maya's sister, who raised him and later became the first Buddhist nun"],
      ["Siddhartha Gautama, the Buddha", "Wife: Yasodhara. Son: Rahula, who became a monk"],
      ["Cousins", "Ananda, his devoted attendant, and Devadatta, his rival in the community"]
    ] },
  { id: "mahavira", title: "Mahavira's family", kind: "Historical figure; details from Jain scripture",
    note: "The two great Jain traditions differ: Shvetambaras say Mahavira married Yashoda and had a daughter, Priyadarshana; Digambaras say he never married.",
    nodes: [
      ["Siddhartha and Trishala", "Chief of the Jnatrika clan near Vaishali, and his wife"],
      ["Vardhamana, called Mahavira", "Renounced at 30; the 24th Tirthankara (c. 599–527 BCE in Jain tradition; many historians date him later)"],
      ["First disciple: Indrabhuti Gautama", "A Brahmin scholar who became his chief disciple (ganadhara)"]
    ] },
  { id: "gurus", title: "The ten Sikh Gurus", kind: "Historical (1469–1708)",
    note: "The succession went by spiritual merit at first, then mostly within the family of Guru Ram Das (the Sodhi family).",
    nodes: [
      ["1 · Guru Nanak (1469–1539)", "Wife: Mata Sulakhni; sons Sri Chand (founder of the Udasi order) and Lakhmi Das. Chose his disciple Lehna as successor"],
      ["2 · Guru Angad (1539–1552)", "Developed the Gurmukhi script; chose his disciple Amar Das"],
      ["3 · Guru Amar Das (1552–1574)", "Strengthened the langar; his daughter Bibi Bhani married Jetha, the next Guru"],
      ["4 · Guru Ram Das (1574–1581)", "Son-in-law of Guru Amar Das; founded the city of Amritsar"],
      ["5 · Guru Arjan (1581–1606)", "Son of Guru Ram Das; compiled the Adi Granth and built the Golden Temple (Harmandir Sahib); executed under Jahangir"],
      ["6 · Guru Hargobind (1606–1644)", "Son of Guru Arjan; wore two swords, for spiritual and worldly power (miri and piri)"],
      ["7 · Guru Har Rai (1644–1661)", "Grandson of Guru Hargobind"],
      ["8 · Guru Har Krishan (1661–1664)", "Son of Guru Har Rai, Guru at five; died of smallpox caring for the sick in Delhi"],
      ["9 · Guru Tegh Bahadur (1665–1675)", "Son of Guru Hargobind (great-uncle of Har Krishan); executed under Aurangzeb"],
      ["10 · Guru Gobind Singh (1675–1708)", "Son of Guru Tegh Bahadur; founded the Khalsa (1699). Wives: Mata Jito, Mata Sundari and Mata Sahib Kaur ('mother of the Khalsa'). Four sons, the Sahibzade: Ajit Singh and Jujhar Singh (killed in battle) and Zorawar Singh and Fateh Singh (killed as children at Sirhind)"],
      ["The Guru Granth Sahib (1708 onward)", "Guru Gobind Singh declared the scripture itself the eternal Guru"]
    ] }
];

(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const prev = window.EXPLORE_INIT;
  window.EXPLORE_INIT = function (api) {
    if (prev) prev(api);
    const el = document.getElementById("indianLines"); if (!el) return;
    el.innerHTML = `<div class="lines-grid">${INDIAN_LINES.map(L => `
      <details class="sec line-card" open><summary>${esc(L.title)}</summary>
        <div class="src-line"><span class="srcbadge ${L.kind.startsWith("Historical") ? "hist" : "epic"}">${esc(L.kind)}</span></div>
        <ol class="tree">${L.nodes.map(([n, t]) => `<li class="prophet"><div class="nd"><b>${esc(n)}</b><small>${esc(t)}</small></div></li>`).join("")}</ol>
        <p class="src">${esc(L.note)}</p></details>`).join("")}</div>`;
  };
})();
