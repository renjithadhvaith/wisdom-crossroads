// Bridges of Thought: a quick-reference family tree of the Abrahamic prophets. Names only, no images.
// Sources: Genesis, Exodus, Ruth, 1 Chronicles, Matthew 1, Luke 1 and 3, the Qur'an, and the standard early Muslim
// genealogies (Ibn Ishaq / Ibn Hisham). Where traditions differ, the notes say so.

const LINEAGE = {
  trunk: [
    ["Adam", "Adam", "First human; Eve (Hawwa) his wife", "JCI"],
    ["Seth", "Shith", "Third son of Adam and Eve, after Cain and Abel", "JCI"],
    ["Enosh · Kenan · Mahalalel · Jared", "", "Four generations (Genesis 5)", ""],
    ["Enoch", "Idris (traditional identification)", "'Walked with God' (Genesis 5:24)", "JCI"],
    ["Methuselah · Lamech", "", "Methuselah, the longest-lived person in the Bible", ""],
    ["Noah", "Nuh", "Wife unnamed in the Bible; sons Shem, Ham and Japheth", "JCI"],
    ["Shem", "Sam", "Ancestor of the 'Semitic' peoples", ""],
    ["Arpachshad · Shelah · Eber · Peleg · Reu · Serug · Nahor", "", "Seven generations (Genesis 11). Some Muslim scholars identify Eber with the prophet Hud", ""],
    ["Terah", "Azar (Qur'an 6:74)", "Father of Abraham, Nahor and Haran; Haran's son was Lot (Lut)", ""],
    ["Abraham", "Ibrahim", "Wives: Sarah, Hagar (Hajar), and later Keturah. 'Friend of God'", "JCI"]
  ],
  isaac: [
    ["Isaac", "Ishaq", "Son of Abraham and Sarah. Wife: Rebecca", "JCI"],
    ["Jacob (Israel)", "Ya'qub", "Twin brother of Esau. Wives: Leah and Rachel, and Bilhah and Zilpah. Father of the twelve tribes", "JCI"],
    ["Twelve sons", "", "Reuben, Simeon, Levi, Judah, Dan, Naphtali, Gad, Asher, Issachar, Zebulun, Joseph (Yusuf, prophet in the Qur'an; wife Asenath) and Benjamin; daughter Dinah", ""],
    ["Line of Levi", "", "Levi → Kohath → Amram (Imran) and Jochebed → Miriam, Aaron (Harun, the first high priest) and Moses (Musa). Moses' wife: Zipporah, daughter of Jethro (some Muslim scholars identify Jethro with the prophet Shu'ayb). Moses' successor: Joshua (Yusha)", "JCI"],
    ["Line of Judah", "", "Judah → Perez → … → Boaz and Ruth → Obed → Jesse (Ruth 4; 1 Chronicles 2)", ""],
    ["David", "Dawud", "King and psalmist. Wives include Michal, Abigail and Bathsheba", "JCI"],
    ["Solomon", "Sulayman", "Son of David and Bathsheba, builder of the first Temple", "JCI"],
    ["… kings of Judah …", "", "Matthew 1 traces Jesus through Solomon to Jacob, father of Joseph; Luke 3 traces him through David's son Nathan to Heli. Both reach Joseph, husband of Mary", ""],
    ["Mary", "Maryam", "Mother of Jesus. Christian tradition names her parents Joachim and Anne (2nd-century Protoevangelium of James); the Qur'an calls her family that of Imran (3:35). The only woman named in the Qur'an, which has a chapter named after her (sura 19)", "CI"],
    ["Jesus", "Isa", "Born of Mary. Christians: Son of God, with Joseph as his legal father. Islam: a great prophet and Messiah, born of a virgin, not divine. Judaism does not regard him as a prophet. No wife in the Gospels. Brothers named in Mark 6:3: James, Joses, Judas and Simon (Catholics and Orthodox read 'brothers' as relatives)", "CI"]
  ],
  ishmael: [
    ["Ishmael", "Isma'il", "Son of Abraham and Hagar. In Muslim tradition, he and Abraham built the Kaaba in Mecca", "JCI"],
    ["… many generations …", "", "Muslim genealogists agree the line from Muhammad back to Adnan; the generations between Adnan and Ishmael were not agreed, and the Prophet is reported to have discouraged going beyond Adnan", ""],
    ["Adnan", "", "Ancestor of the northern Arabs", ""],
    ["Ma'add · Nizar · Mudar · Ilyas · Mudrika · Khuzayma · Kinana · al-Nadr · Malik", "", "Nine generations", ""],
    ["Fihr", "", "Also called Quraysh, giving his name to Muhammad's tribe", ""],
    ["Ghalib · Lu'ayy · Ka'b · Murra · Kilab", "", "Five generations", ""],
    ["Qusayy", "", "Took control of Mecca and the Kaaba", ""],
    ["Abd Manaf · Hashim", "", "Hashim gives his name to the Banu Hashim clan", ""],
    ["Abd al-Muttalib", "", "Grandfather who raised the orphan Muhammad. Sons include Abdullah, Abu Talib (father of Ali), Hamza, Abbas (ancestor of the Abbasid caliphs) and Abu Lahab", ""],
    ["Abdullah and Aminah", "", "Muhammad's parents; Abdullah died before his birth, Aminah when he was six", ""],
    ["Muhammad", "", "c. 570–632. The final prophet in Islam. Not recognised as a prophet in Judaism or Christianity", "I"]
  ]
};

const MUHAMMAD_FAMILY = {
  wives: [
    ["Khadija bint Khuwaylid", "His first wife, a merchant, the first believer; the only wife while she lived (d. 619). Mother of all his children except Ibrahim"],
    ["Sawda bint Zam'a", "Married after Khadija's death"],
    ["Aisha bint Abi Bakr", "Daughter of Abu Bakr; a leading narrator of hadith"],
    ["Hafsa bint Umar", "Daughter of Umar; kept an early written copy of the Qur'an"],
    ["Zaynab bint Khuzayma", "Called 'mother of the poor'; died soon after the marriage"],
    ["Umm Salama (Hind bint Abi Umayya)", "A widow of the battle of Uhud; known for wise counsel"],
    ["Zaynab bint Jahsh", "Muhammad's cousin"],
    ["Juwayriya bint al-Harith", "Daughter of a chief of the Banu Mustaliq"],
    ["Umm Habiba (Ramla bint Abi Sufyan)", "Daughter of Abu Sufyan, the Meccan leader"],
    ["Safiyya bint Huyayy", "From the Jewish tribe of Banu Nadir"],
    ["Maymuna bint al-Harith", "The last of his marriages"],
    ["Maria al-Qibtiyya", "An Egyptian Christian sent as a gift; mother of his son Ibrahim. Whether she was a wife is debated"]
  ],
  children: "With Khadija: Qasim and Abdullah (died young), and daughters Zaynab, Ruqayya, Umm Kulthum and Fatima. With Maria: Ibrahim (died as an infant). His line continues only through Fatima, who married Ali; their children were Hasan, Husayn, Zaynab and Umm Kulthum.",
  caliphs: [
    ["Abu Bakr", "632–634", "Father of Aisha"],
    ["Umar ibn al-Khattab", "634–644", "Father of Hafsa"],
    ["Uthman ibn Affan", "644–656", "Married two of Muhammad's daughters, Ruqayya and then Umm Kulthum"],
    ["Ali ibn Abi Talib", "656–661", "Cousin of Muhammad and husband of Fatima"],
    ["Then dynasties", "661–1924", "Hasan briefly (661); the Umayyads (from Mu'awiya, 661–750); the Abbasids (750–1258, then in Cairo to 1517); the Ottomans, who claimed the title until it was abolished in 1924"]
  ],
  imams: ["Ali", "Hasan", "Husayn", "Ali Zayn al-Abidin", "Muhammad al-Baqir", "Ja'far al-Sadiq", "Musa al-Kazim", "Ali al-Rida", "Muhammad al-Jawad", "Ali al-Hadi", "Hasan al-Askari", "Muhammad al-Mahdi (in hiding since 874; awaited)"],
  companions: "Among the best known: the 'ten promised paradise' in Sunni tradition (Abu Bakr, Umar, Uthman, Ali, Talha, al-Zubayr, Abd al-Rahman ibn Awf, Sa'd ibn Abi Waqqas, Sa'id ibn Zayd and Abu Ubayda ibn al-Jarrah); Bilal ibn Rabah, a freed African slave and the first muezzin; Salman the Persian; and Muhammad's uncle Hamza."
};

const JESUS_CIRCLE = {
  apostles: "The Twelve: Simon Peter, Andrew, James and John (sons of Zebedee), Philip, Bartholomew, Thomas, Matthew, James son of Alphaeus, Thaddaeus (Jude), Simon the Zealot, and Judas Iscariot, replaced by Matthias (Acts 1:26). The Qur'an calls Jesus' disciples al-Hawariyyun.",
  women: "Mary Magdalene, the first witness of the resurrection in the Gospels; Mary and Martha of Bethany; Joanna and Susanna (Luke 8:1–3).",
  after: "Leadership after Jesus: Catholics regard Peter as the first pope; James, 'the brother of the Lord', led the church in Jerusalem; Paul, who never met Jesus in life, carried the faith to the non-Jewish world.",
  john: "John the Baptist (Yahya), son of the priest Zechariah (Zakariya) and Elizabeth, a relative of Mary (Luke 1:36): a prophet in Christianity and Islam."
};

// Who counts as a prophet where. J = Hebrew Bible, C = Christianity, I = Qur'an
const PROPHETS = [
  ["Adam", "Adam", "JCI"], ["Enoch", "Idris*", "JCI"], ["Noah", "Nuh", "JCI"], ["—", "Hud", "I"], ["—", "Salih", "I"],
  ["Abraham", "Ibrahim", "JCI"], ["Lot", "Lut", "JCI"], ["Ishmael", "Isma'il", "JCI"], ["Isaac", "Ishaq", "JCI"], ["Jacob", "Ya'qub", "JCI"],
  ["Joseph", "Yusuf", "JCI"], ["Job", "Ayyub", "JCI"], ["Jethro*", "Shu'ayb", "I"], ["Moses", "Musa", "JCI"], ["Aaron", "Harun", "JCI"],
  ["Ezekiel*", "Dhul-Kifl", "JCI"], ["David", "Dawud", "JCI"], ["Solomon", "Sulayman", "JCI"], ["Elijah", "Ilyas", "JCI"], ["Elisha", "al-Yasa'", "JCI"],
  ["Jonah", "Yunus", "JCI"], ["Isaiah, Jeremiah, Daniel and others", "—", "JC"], ["Zechariah", "Zakariya", "CI"], ["John the Baptist", "Yahya", "CI"],
  ["Jesus", "Isa", "CI"], ["—", "Muhammad", "I"]
];

(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tag = f => f ? `<span class="faiths">${f.includes("J") ? '<i class="fj">Jewish</i>' : ""}${f.includes("C") ? '<i class="fc">Christian</i>' : ""}${f.includes("I") ? '<i class="fi">Muslim</i>' : ""}</span>` : "";
  const node = ([n, ar, note, f]) => `<li class="${f ? "prophet" : "gen"}"><div class="nd"><b>${esc(n)}</b>${ar ? `<span class="ar">${esc(ar)}</span>` : ""}${tag(f)}<small>${esc(note)}</small></div></li>`;
  const prev = window.EXPLORE_INIT;
  window.EXPLORE_INIT = function (api) {
    if (prev) prev(api);
    const el = document.getElementById("lineageBox"); if (!el) return;
    const M = MUHAMMAD_FAMILY, J = JESUS_CIRCLE;
    el.innerHTML = `
      <p class="key">${tag("J")} = honoured figure in Judaism's scriptures ${tag("C")} = in Christianity ${tag("I")} = in Islam. Arabic names are shown beside English ones.</p>
      <ol class="tree trunk">${LINEAGE.trunk.map(node).join("")}</ol>
      <div class="branches">
        <div><h3>Through Isaac and Sarah, to Moses, David and Jesus</h3><ol class="tree">${LINEAGE.isaac.map(node).join("")}</ol></div>
        <div><h3>Through Ishmael and Hagar, to Muhammad</h3><ol class="tree">${LINEAGE.ishmael.map(node).join("")}</ol></div>
      </div>
      <div class="lin-panels">
        <details class="sec" open><summary>Muhammad's wives and children</summary>
          <ul class="views">${M.wives.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul><p>${esc(M.children)}</p></details>
        <details class="sec" open><summary>Who led after Muhammad: Sunni caliphs and Shia Imams</summary>
          <p>Sunni Muslims accept the first four 'rightly guided' caliphs, chosen by the community. Shia Muslims hold that the Prophet named Ali, and follow a line of Imams from his family. (Ismaili Shia split after the sixth Imam, Zaydis after the fourth.)</p>
          <div class="two"><div><h4>Caliphs (Sunni)</h4><ol class="views num">${M.caliphs.map(([a, b, c]) => `<li><b>${esc(a)} <small>${esc(b)}</small></b><span>${esc(c)}</span></li>`).join("")}</ol></div>
          <div><h4>Twelve Imams (Twelver Shia)</h4><ol class="views num">${M.imams.map(a => `<li><b>${esc(a)}</b></li>`).join("")}</ol></div></div>
          <p>${esc(M.companions)}</p></details>
        <details class="sec" open><summary>Jesus' disciples and family</summary>
          <p>${esc(J.apostles)}</p><p>${esc(J.women)}</p><p>${esc(J.john)}</p><p>${esc(J.after)}</p></details>
        <details class="sec"><summary>Which scriptures honour each prophet</summary>
          <div class="table-scroll"><table class="ptable"><thead><tr><th>Bible name</th><th>Qur'an name</th><th>Judaism</th><th>Christianity</th><th>Islam</th></tr></thead>
          <tbody>${PROPHETS.map(([b, q, f]) => `<tr><td>${esc(b)}</td><td>${esc(q)}</td><td>${f.includes("J") ? "✓" : ""}</td><td>${f.includes("C") ? "✓" : ""}</td><td>${f.includes("I") ? "✓" : ""}</td></tr>`).join("")}</tbody></table></div>
          <p class="src">✓ means the figure appears and is honoured in that faith's scriptures. The Qur'an calls all of its figures here prophets and names 25 in all; the Bible presents many of them (Adam, Lot, Ishmael, Job) as patriarchs or righteous people rather than prophets, and Judaism regards David and Solomon mainly as kings. * Identification is traditional and debated.</p></details>
        <div class="differ"><b>Where the sources differ:</b> Matthew and Luke give different lists of Jesus' ancestors (Christians often explain that one follows Joseph's line and one Mary's, or legal and natural descent). The Bible says Abraham offered Isaac; most Muslim scholars say it was Ishmael (the Qur'an doesn't name the son). Ages and generation counts before Abraham are traditional, not historical records.</div>
      </div>`;
  };
})();
