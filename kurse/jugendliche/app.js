const {
  useState,
  useEffect
} = React;

/* ============ Kursdaten: Jugendliche 10-16 ============ */

const MODULES = [{
  id: "j1",
  title: "Was ist Vibe wirklich?",
  emoji: "🤖",
  color: "#FF7A59",
  intro: "KI verstehen statt nur benutzen.",
  lessons: [{
    heading: "Ein Sprachmodell, kein Magier",
    icon: "🧠",
    body: ["Vibe ist ein Sprachmodell: eine Software, die aus riesigen Textmengen gelernt hat, wie Sprache funktioniert. Sie sagt statistisch, welches Wort als Nächstes wahrscheinlich passt.", "Das erklärt viel: Vibe 'weiß' oft erstaunlich viel, aber sie 'versteht' nicht wie ein Mensch. Es gibt kein Bewusstsein, keine Gefühle, kein echtes Erleben.", "Cool daran: Du nutzt gerade dieselbe Technologie, mit der Firmen, Wissenschaftler:innen und Entwickler:innen arbeiten."]
  }, {
    heading: "Wo Vibe stark ist",
    icon: "💪",
    body: ["Texte verstehen, zusammenfassen, übersetzen, umschreiben, erklären (Mathematik, Naturwissenschaften, Grammatik, Programmieren).", "Ideen entwickeln: Brainstorming, Gegenargumente finden, Texte auf Schwächen prüfen, Quizfragen zum Lernen erstellen.", "Bilder erfinden und beschriebene Ideen visualisieren."]
  }, {
    heading: "Wo Vibe Schwächen hat",
    icon: "⚠️",
    body: ["Aktuelle Ereignisse: Vibe weiß nur, was in ihren Trainingsdaten steckt oder was sie per Websuche findet. Ohne Quelle vorsichtig sein.", "Halluzinationen: Vibe kann falsche oder erfundene Fakten total überzeugend vortragen, inklusive erfundener Buchtitel, Zitate und Links.", "Rechnen und Logik: Bei mehrstufigen Aufgaben passieren Fehler. Ergebnisse prüfen!"]
  }, {
    heading: "Warum die KI manchmal danebenliegt",
    icon: "🔍",
    body: ["Das Modell hat aus Texten gelernt, die Menschen geschrieben haben, mit allen Fehlern, die drinstecken. Schlechte oder einseitige Beispiele im Training führen später zu seltsamen Antworten.", "Außerdem lernt das Modell einmal und bleibt dann stehen: Es hat kein Gedächtnis über Chats hinweg (außer du speicherst etwas extra) und weiß nicht, was gestern in der Welt passiert ist, außer es sucht im Web.", "Merksatz: Die KI ist wie ein sehr belesener Freund, der nie zugibt, wenn er etwas nicht weiß. Deshalb: wichtige Sachen nachprüfen."]
  }],
  funfact: "Vibe und andere KI-Modelle 'halluzinieren' manchmal: Sie erfinden Fakten, klingen dabei aber 100% sicher. Immer checken!",
  quiz: [{
    q: "Wie entsteht eine Antwort von Vibe?",
    options: ["Sie denkt wie ein Mensch nach", "Sie sagt statistisch wahrscheinlich passende Worte, basierend auf gelernten Texten", "Sie kopiert immer aus Wikipedia"],
    correct: 1,
    explain: "Genau. Sprachmodelle arbeiten mit Wahrscheinlichkeiten, deshalb können sie auch überzeugend falsch liegen."
  }, {
    q: "Was ist eine 'Halluzination' bei KI?",
    options: ["Ein technischer Absturz", "Ein frei erfundener, aber überzeugend klingender Inhalt", "Ein verschwommenes Bild"],
    correct: 1,
    explain: "KI kann Dinge erfinden, die es gar nicht gibt. Wichtige Fakten immer mit echter Quelle prüfen."
  }, {
    q: "Warum weiß Vibe nichts von gestern?",
    options: ["Weil es gestern keinen Strom gab", "Weil das Modell nach dem Training stehen bleibt und nur mit Websuche an Neues kommt", "Weil es nur für Erwachsene gedacht ist"],
    correct: 1,
    explain: "Trainiert wird einmal, Aktuelles kommt nur über die Suche dazu."
  }]
}, {
  id: "j2",
  title: "Profi-Prompts",
  emoji: "⌨️",
  color: "#4DA1FF",
  intro: "Wer gut fragt, bekommt bessere Antworten.",
  lessons: [{
    heading: "Die 4 Zutaten eines guten Prompts",
    icon: "🎯",
    body: ["1. Rolle: 'Du bist ein Mathe-Tutor für die 8. Klasse.' 2. Aufgabe: 'Erkläre den Satz des Pythagoras.' 3. Format: 'In 5 Schritten mit Beispielaufgabe.' 4. Niveau: 'So, dass jemand es versteht, der gerade erst davon hört.'", "Vage Prompts liefern Durchschnittsergebnisse. Präzise Prompts liefern genau das, was du brauchst."]
  }, {
    heading: "Nachbessern statt neu anfangen",
    icon: "🔁",
    body: ["Erste Antwort passt nicht? Sag konkret, was fehlt: 'Knapper!', 'Formeller!', 'Mit mehr Beispielen!', 'Erklär es wie für eine Person ohne Vorkenntnisse.'", "Du kannst auch um Alternativen bitten: 'Gib mir 3 verschiedene Varianten' und wählst die beste."]
  }, {
    heading: "Prompts fürs echte Leben",
    icon: "🧪",
    body: ["Lernen: 'Stell mir 10 Quizfragen zu Kapitel 3 und erkläre meine Fehler.'", "Texte: 'Gib mir ehrliches Feedback zu meinem Aufsatz: Struktur, Argumente, Sprache.'", "Kreativ: 'Schreib einen Songtext über einen stressigen Schultag, Stil: Rap.'"]
  }, {
    heading: "Beispiele machen den Unterschied",
    icon: "🧩",
    body: ["Profis geben der KI ein Beispiel von dem, was sie wollen: 'Hier ist mein Satz, und hier sind zwei Sätze, wie ich den Stil mag. Schreib im gleichen Stil.' Das funktioniert viel besser als lange Erklärungen.", "Auch praktisch: Zähle auf, was auf keinen Fall fehlen darf ('mindestens 3 Belege, eine Einleitung, ein Fazit'). Die KI hält sich erstaunlich gut an klare Listen.", "Und der wichtigste Trick überhaupt: Der beste Prompt nützt nichts, wenn du das Ergebnis ungeprüft abgibst. Profis lesen immer gegen und fragen nach."]
  }],
  funfact: "Profis nennen das 'Prompt-Engineering'. Manche Firmen zahlen extra für Leute, die KI extrem gut bedienen können.",
  quiz: [{
    q: "Welcher Prompt liefert das beste Ergebnis?",
    options: ["'Erklär Mathe'", "'Erklär mir den Satz des Pythagoras in 5 Schritten mit einer Beispielaufgabe, wie für die 8. Klasse'", "'Hilfe!'"],
    correct: 1,
    explain: "Rolle, Aufgabe, Format, Niveau: Mit klaren Angaben wird die Antwort deutlich besser."
  }, {
    q: "Die Antwort ist okay, aber zu lang. Was tun?",
    options: ["Neuen Chat starten und hoffen", "Im selben Chat sagen: 'Fass es in 3 Sätzen zusammen'", "Aufgeben"],
    correct: 1,
    explain: "Im selben Chat nachbessern ist der Profi-Move. Kontext bleibt erhalten."
  }, {
    q: "Du willst einen Text in deinem eigenen Stil. Was hilft am meisten?",
    options: ["Hoffen, dass die KI errät, wie du schreibst", "Ein Beispiel von deinem Text dazulegen und sagen: 'So ähnlich'", "Dreimal dasselbe fragen"],
    correct: 1,
    explain: "Beispiele sagen der KI mehr als Beschreibungen. Auch Profis arbeiten so."
  }]
}, {
  id: "j3",
  title: "Kreativ werden",
  emoji: "🎨",
  color: "#9B59D0",
  intro: "Bilder, Geschichten und Ideen erfinden.",
  lessons: [{
    heading: "Bilder erzeugen",
    icon: "🖼️",
    body: ["Beschreibe, was du sehen willst: Motiv, Stil, Stimmung, Farben. Beispiel: 'Ein Luchs in Neonfarben, Cyberpunk-Stil, nächtliche Stadt im Hintergrund.'", "Gefällt dir was nicht? Sag, was du ändern willst: 'Anderer Hintergrund', 'Realistischer', 'Mehr Kontrast.'"]
  }, {
    heading: "Geschichten und Ideen",
    icon: "📖",
    body: ["Vibe entwickelt Handlungen mit dir: 'Erfinde eine Kurzgeschichte über zwei Jugendliche, die ein Geheimnis in ihrer Schule entdecken. 500 Wörter, mit Cliffhanger.'", "Brainstorming: 'Gib mir 10 Ideen für ein Schulprojekt zum Thema Umweltschutz, je einen Satz.' Du wählst aus und vertiefst."]
  }, {
    heading: "Deine Idee zählt",
    icon: "💡",
    body: ["KI ist ein Werkzeug, wie ein Pinsel oder ein Musikprogramm. Die Idee, das Konzept und der Geschmack kommen von dir.", "Wer nur kopiert, was die KI ausspuckt, lernt nichts und macht nichts Eigenes. Wer KI für eigene Ideen nutzt, geht viel weiter."]
  }, {
    heading: "Ehrlich bleiben bei Kreativität",
    icon: "🤝",
    body: ["KI-Bilder und -Texte, die du irgendwo zeigst (Schulprojekt, Social Media), sind nicht komplett 'deine' Erfindung. Wenn gefragt wird: sag dazu, dass KI geholfen hat. Das ist kein Makel, das ist Ehrlichkeit.", "Nicht okay: KI Kopien im Stil von lebenden Künstlerinnen und Künstlern 'kopieren' und damit so tun, als wäre es eigenes Werk oder als wäre die Person beteiligt. Auch Styles von echten Menschen nachzubauen, um sie zu täuschen, ist unfair und kann Ärger geben.", "Für die Schule gilt: Kreativ-Aufgaben sollen zeigen, was DU drauf hast. Nutze KI als Ideen-Lieferant und Sparringspartner, aber die finale Arbeit machst du selbst."]
  }],
  funfact: "Bei Filmtrickstudios, Games-Firmen und Verlagen arbeiten heute Leute, die genau diese KI-Werkzeuge professionell beherrschen.",
  quiz: [{
    q: "Was führt zu besseren KI-Bildern?",
    options: ["Nur ein Wort eingeben", "Motiv, Stil, Stimmung und Farben genau beschreiben", "Lauter Capslock"],
    correct: 1,
    explain: "Je genauer die Beschreibung, desto näher kommt das Bild an deine Idee."
  }, {
    q: "Wer macht bei kreativer KI-Arbeit das Wesentliche?",
    options: ["Die KI hat die Idee", "Du: Idee, Geschmack und Entscheidungen kommen von dir, die KI ist das Werkzeug", "Zufall"],
    correct: 1,
    explain: "KI ist der Pinsel, du bist die Person dahinter."
  }, {
    q: "Du gibst ein KI-gestütztes Comicprojekt in Kunst ab. Was gehört dazu?",
    options: ["So tun, als wäre alles handgemacht", "Kurz dazusagen, wo und wie KI geholfen hat", "Gar nichts, das merkt doch keiner"],
    correct: 1,
    explain: "Kennzeichnen ist Ehrlichkeit, kein Makel. Und es schützt dich, falls gefragt wird."
  }]
}, {
  id: "j4",
  title: "Schule & Lernen",
  emoji: "📚",
  color: "#2E9E5B",
  intro: "KI als Tutor, nicht als Schummel-Tool.",
  lessons: [{
    heading: "Ehrlich lernen",
    icon: "🧭",
    body: ["Sinnvoll: Verständnisfragen ('Warum war der Dreißigjährige Krieg so lang?'), Übungsaufgaben, Feedback auf deine eigenen Texte, Vokabeltraining.", "Nicht okay: Hausaufgaben, Referate oder Prüfungen komplett von KI schreiben lassen und als deine Leistung ausgeben. Das ist Täuschung, bringt dir nichts beim Lernen und fliegt fast immer auf.", "Die goldene Mitte: KI hilft dir zu verstehen und zu üben. Deine Abgabe ist deine eigene Arbeit."]
  }, {
    heading: "Lern-Superkräfte",
    icon: "⚡",
    body: ["'Erklär mir das Thema X in einfachen Worten', dann 'Und jetzt ausführlicher' und 'Stell mir Quizfragen dazu'.", "Fremdsprachen: Rollenspiele führen ('Wir führen ein Gespräch auf Französisch in einem Café, korrigiere meine Fehler danach.'", "Prüfungsangst: 'Erstell mir aus meinen Notizen einen Lernplan für 2 Wochen.'"]
  }, {
    heading: "Regeln deiner Schule",
    icon: "📜",
    body: ["Viele Schulen haben eigene Regeln, was bei KI erlaubt ist. Frag nach, wenn du unsicher bist.", "Wenn du KI genutzt hast (z. B. für Recherche oder Feedback), sei ehrlich dazu. Transparenz schützt dich."]
  }, {
    heading: "Wirklich lernen: Die Erklär-Methode",
    icon: "🔬",
    body: ["Ein Trick von Profis (Feynman-Methode): Lass dir das Thema erklären, dann erklärst DU es der KI in eigenen Worten zurück. Die KI stellt Rückfragen und zeigt dir, wo du noch Lücken hast.", "Fürs Auswendiglernen: Lass dir aus deinen Notizen Karteikarten machen ('Vorderseite Begriff, Rückseite Definition, 20 Stück'). Dann abdecken, selbst testen, und die Fehler nochmal durchgehen.", "Kurz vor der Prüfung: 'Simulier eine mündliche Prüfung zu Thema X und stell mir 10 Fragen, eine nach der anderen.' Du antwortest, die KI bewertet. Das fühlt sich fast wie echt an und nimmt die Angst."]
  }],
  funfact: "Wichtig zu wissen: KI kann beim Verstehen und Üben helfen, aber lernen musst du selbst. Wer nur abschreibt, sitzt bei der Prüfung trotzdem vor leeren Blättern.",
  quiz: [{
    q: "Welche Nutzung ist okay?",
    options: ["Referat von KI schreiben lassen und als eigenes ausgeben", "KI erklären lassen, Feedback auf den eigenen Text holen und eigene Abgabe erstellen", "In der Klausur heimlich KI nutzen"],
    correct: 1,
    explain: "KI als Tutor und Feedback-Geber: super. Als Täuschung: nein."
  }, {
    q: "Du hast KI für die Recherche benutzt. Was ist die richtige Haltung?",
    options: ["Geheim halten", "Offen dazu sein, wenn danach gefragt wird oder es Regeln dazu gibt", "Behaupten, alles sei ohne KI entstanden"],
    correct: 1,
    explain: "Transparenz ist immer die sichere Wahl."
  }, {
    q: "Du willst ein Thema wirklich sitzen haben. Was lernt am effektivsten?",
    options: ["Die KI-Erklärung fünfmal durchlesen", "Der KI das Thema in eigenen Worten erklären und Rückfragen abwarten", "Abschreiben und hoffen"],
    correct: 1,
    explain: "Selbst Erklären zeigt Lücken sofort. Lesen fühlt sich nur schneller an."
  }]
}, {
  id: "j5",
  title: "Gefahren & Sicherheits-Check",
  emoji: "🛡️",
  color: "#E6483C",
  intro: "Deepfakes, Fake News, Datenschutz und coole Abwehr.",
  lessons: [{
    heading: "Deepfakes & Fake News",
    icon: "🎭",
    body: ["KI kann Bilder, Videos und Stimmen fast perfekt fälschen: Deepfakes. Nicht alles, was real aussieht, ist real.", "Erkennen: Nach der Originalquelle suchen, Veröffentlichungsdatum prüfen, mehrere unabhängige Quellen vergleichen, Details anschauen (Hände, Zähne, Schatten, Text im Bild sind oft verräterisch).", "Verdächtig? Nicht teilen, bevor du es geprüft hast. Gerade in Gruppenchats verbreiten sich Fakes schnell."]
  }, {
    heading: "Deine Daten",
    icon: "🔐",
    body: ["Gib nie ein: echten Namen, Adresse, Schule, Passwörter, Handy-Nummer, Fotos von dir oder anderen ohne deren Erlaubnis.", "Chats mit KI sind Daten, die irgendwo gespeichert werden können. Regel: Schreibe nichts in einen KI-Chat, das du nicht auf einem Zettel im Klassenzimmer liegen lassen würdest.", "Bei Apps generell: Checken, welche Berechtigungen sie wollen (Kamera, Kontakte, Standort). Warum sollte eine Taschenlampen-App deine Kontakte brauchen? Genau."]
  }, {
    heading: "Wenn etwas komisch wird",
    icon: "🆘",
    body: ["KI kann manchmal seltsame, gemeine oder unpassende Antworten geben. Nicht deine Schuld: Screenshot machen, Chat schließen, einer erwachsenen Person zeigen.", "Wenn jemand dich online mit KI-Bildern oder Fake-Profilen belästigt: dokumentieren (Screenshots), blockieren und einer Vertrauensperson oder Lehrkraft melden. In Deutschland ist das strafbar, und es gibt Hilfe."]
  }, {
    heading: "Accounts, Passwörter und Betrüger-Tricks",
    icon: "🗝️",
    body: ["KI macht Phishing gefährlicher: Betrüger schreiben heute fehlerfreie Mails auf perfekt Deutsch und bauen gefälschte Webseiten, die echten zum Verwechseln ähnlich sehen.", "Deshalb die Grundregeln: Passwörter lang und pro Account verschieden, am besten in einem Passwort-Manager. Links aus Mails nie anklicken, sondern die Adresse selbst eintippen oder über die offizielle App gehen.", "Wenn eine Nachricht Druck macht ('jetzt sofort', 'sonst passiert etwas Schlimmes'): Genau DAS ist ein Warnsignal. Echte Firmen und Behörden drohen nicht in Chats. Erst prüfen, im Zweifel eine erwachsene Person fragen."]
  }],
  funfact: "Fact-Checking ist eine echte Superkraft: Wer Quellen prüfen kann, lässt sich von keinem Fake mehr verrücken.",
  quiz: [{
    q: "Ein Video zeigt einen Politiker, der etwas Peinliches sagt. Was tun?",
    options: ["Sofort in allen Gruppen teilen", "Erst Originalquelle und Datum prüfen und weitere Quellen vergleichen, es könnte ein Deepfake sein", "Glauben, weil Video immer echt ist"],
    correct: 1,
    explain: "Deepfakes sehen heute extrem echt aus. Erst prüfen, dann bewerten, dann (vielleicht) teilen."
  }, {
    q: "Was gehört NIEMALS in einen KI-Chat?",
    options: ["Eine Frage über dein Lieblingsspiel", "Dein Passwort, Adresse oder persönliche Infos", "Eine Mathefrage"],
    correct: 1,
    explain: "Private Daten bleiben privat. Immer."
  }, {
    q: "Eine Mail fordert dich auf, 'JETZT SOFORT' dein Passwort zu bestätigen. Was ist das wahrscheinlichste Warnsignal?",
    options: ["Die Mail ist zu höflich", "Der Zeitdruck selbst: Echte Stellen drohen nicht in Nachrichten", "Das Firmenlogo fehlt"],
    correct: 1,
    explain: "Zeitdruck ist der klassische Betrüger-Hebel. Erst unabhängig prüfen, niemals Hektik-Panik folgen."
  }]
}, {
  id: "j6",
  title: "Chancen & deine Zukunft",
  emoji: "🚀",
  color: "#F5A623",
  intro: "Was KI für dich und deinen Traumberuf bedeutet.",
  lessons: [{
    heading: "Berufe im Wandel",
    icon: "💼",
    body: ["KI verändert Berufe: repetitive Aufgaben (Texte vorformatieren, einfache Bilder, Standard-Recherchen) übernehmen zunehmend Maschinen.", "Gleichzeitig entstehen neue Jobs: Prompt-Engineering, KI-Qualitätssicherung, Datenanalyse, KI-Ethik. Schon jetzt suchen Firmen Leute, die KI-Tools sicher und gut bedienen können.", "Was zählt bleibt: echtes Verständnis, Kreativität, Teamarbeit, kritisches Denken, soziale Kompetenz. KI ersetzt nicht dich, sondern deine Aufgaben."]
  }, {
    heading: "Deine Superkraft: Menschenkenntnis + Technik",
    icon: "🦸",
    body: ["Wer beides kann, Technik verstehen UND menschlich denken, ist zukunftssicher. Genau das lernst du hier.", "KI-Werkzeuge wie Vibe sind wie früher Office-Programme: bald gehören sie einfach dazu. Wer jetzt übt, hat später einen Vorsprung."]
  }, {
    heading: "Chancen, die KI heute schon bietet",
    icon: "🌍",
    body: ["Barrierefreiheit: Sprachmodelle übersetzen und erklären für Menschen mit unterschiedlichem Hintergrund und Vorwissen.", "Medizin und Wissenschaft: KI hilft bei der Entdeckung neuer Medikamente und werten riesige Datenmengen aus.", "Klima und Technik: KI optimiert Energieverbrauch und unterstützt Forschung.", "Aber: Die Technik ist nur so gut wie die Menschen, die sie einsetzen. Deswegen bist du gefragt."]
  }, {
    heading: "So bleibst du dran",
    icon: "🧭",
    body: ["KI-Tools ändern sich schnell: Was heute neu ist, ist nächsten Monat Standard. Genau deshalb zählt nicht jedes Einzeltool, sondern dass du verstehst, wie die Technik funktioniert und wie man mit ihr umgeht.", "Bleib neugierig: Probiere neue Funktionen einfach aus, frag nach, was andere nutzen, und trau dich, auch mal zu sagen, wenn etwas nicht funktioniert oder unfair ist.", "Und wenn dich ein Thema richtig packt (Roboter, Medizin-KI, Kreativ-Apps): Vertiefe es. Es gibt kaum einen Bereich, in dem KI-Kompetenz in ein paar Jahren kein Vorteil sein wird."]
  }],
  funfact: "Experten sind sich einig: Nicht 'KI gegen Menschen' ist die Zukunft, sondern 'Menschen mit KI gegen Menschen ohne KI-Wissen'.",
  quiz: [{
    q: "Was ist die realistische Sicht auf KI und Jobs?",
    options: ["KI nimmt allen Menschen den Job weg", "KI verändert Aufgaben; wer KI beherrscht und mitdenkt, ist im Vorteil", "Berufe bleiben komplett gleich"],
    correct: 1,
    explain: "Aufgaben werden automatisiert, aber Verständnis, Kreativität und Urteilsvermögen bleiben menschlich."
  }, {
    q: "Was ist für deine Zukunft am wichtigsten?",
    options: ["Nur KI bedienen können, ohne selbst zu denken", "Kritisches Denken + KI-Werkzeuge beherrschen", "Gar nichts mit Technik zu tun haben"],
    correct: 1,
    explain: "Die Kombination aus eigenem Denken und Tool-Kompetenz ist der Zukunftsvorsprung."
  }, {
    q: "Die Tools ändern sich ständig. Was zählt deshalb am meisten?",
    options: ["Nur ein einziges Tool auswendig lernen", "Verstehen, wie KI funktioniert, und neugierig bleiben", "Abwarten, bis sich alles beruhigt"],
    correct: 1,
    explain: "Grundverständnis und Neugier überdauern jeden Tool-Hype."
  }]
}];

/* ============ App ============ */

const STORAGE_KEY = "vibe-jugendkurs";
function App() {
  const [screen, setScreen] = useState("start"); // start | map | module
  const [current, setCurrent] = useState(0);
  const [badges, setBadges] = usePersisted(STORAGE_KEY + "-badges", []);
  const [quizResults, setQuizResults] = usePersisted(STORAGE_KEY + "-quiz", {});
  const mod = MODULES[current];
  const totalBadges = badges.length;
  const allDone = MODULES.every(m => badges.includes(m.id));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#141019",
      minHeight: "100vh",
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      color: "#F5F2F0"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      background: "linear-gradient(120deg, #1E1626 0%, #2B1B33 100%)",
      padding: "26px 24px",
      borderBottom: "1px solid #3A2C44"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 920,
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: 25,
      fontWeight: 800,
      letterSpacing: -0.5
    }
  }, "\uD83E\uDD16 Vibe ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#FA520F"
    }
  }, "Jugendkurs")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "5px 0 0",
      opacity: 1,
      fontSize: 13.5
    }
  }, "F\xFCr alle zwischen 10 und 16, die KI wirklich verstehen wollen")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(255,255,255,0.08)",
      borderRadius: 999,
      padding: "8px 18px",
      fontSize: 15,
      fontWeight: 700
    }
  }, "\uD83C\uDFC5 ", totalBadges, " / ", MODULES.length, " Badges"))), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 920,
      margin: "0 auto",
      padding: "30px 20px 60px"
    }
  }, screen === "start" ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "26px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 64
    }
  }, "\uD83D\uDE80"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 26,
      marginBottom: 10,
      fontWeight: 800
    }
  }, "Werde KI-Profi."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15.5,
      opacity: 1,
      maxWidth: 520,
      margin: "0 auto 30px",
      lineHeight: 1.7
    }
  }, MODULES.length, " Level: von \xABWie funktioniert KI eigentlich?\xBB bis zu Deepfakes, Datenschutz und deinem Zukunftsvorsprung. Mit Quiz und Badges. Dein Fortschritt wird gespeichert."), /*#__PURE__*/React.createElement("button", {
    onClick: () => setScreen("map"),
    style: {
      fontSize: 17,
      fontWeight: 800,
      padding: "14px 38px",
      borderRadius: 12,
      background: "#FA520F",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, "Starten \uD83C\uDFAE"), totalBadges > 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 20,
      fontSize: 14.5,
      opacity: 1
    }
  }, "Du hast schon ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "#FA520F"
    }
  }, totalBadges, " von ", MODULES.length, " Badges"), ". Mach weiter!")) : screen === "map" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontSize: 14.5,
      opacity: 1,
      marginBottom: 24
    }
  }, "W\xE4hle ein Level und sammle alle ", MODULES.length, " Badges \uD83C\uDFC5"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(265px, 1fr))",
      gap: 16
    }
  }, MODULES.map((m, i) => {
    const has = badges.includes(m.id);
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => {
        setCurrent(i);
        setScreen("module");
        window.scrollTo(0, 0);
      },
      style: {
        background: "linear-gradient(150deg, #241B2E 0%, #1C1526 100%)",
        borderRadius: 16,
        padding: "20px 22px",
        textAlign: "left",
        border: has ? "1px solid #2E9E5B" : "1px solid #3A2C44",
        cursor: "pointer",
        transition: "transform .15s, border-color .15s"
      },
      onMouseOver: e => e.currentTarget.style.transform = "translateY(-3px)",
      onMouseOut: e => e.currentTarget.style.transform = "none"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 28
      }
    }, m.emoji), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 800,
        color: has ? "#2E9E5B" : "#FA520F",
        background: "rgba(255,255,255,0.06)",
        padding: "3px 12px",
        borderRadius: 999
      }
    }, has ? "✓ Badge earned" : `Level ${i + 1}`)), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: "12px 0 5px",
        fontSize: 16.5,
        color: m.color
      }
    }, m.title), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 13.5,
        opacity: 1,
        lineHeight: 1.5
      }
    }, m.intro));
  })), allDone && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      textAlign: "center",
      background: "linear-gradient(120deg, #2E2153, #3A2C44)",
      border: "1px solid #FA520F",
      borderRadius: 16,
      padding: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 38
    }
  }, "\uD83C\uDFC6"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "8px 0 4px",
      fontSize: 20
    }
  }, "Alle ", MODULES.length, " Badges!"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 14.5,
      opacity: 1
    }
  }, "Du wei\xDFt jetzt, wie KI funktioniert, wo ihre Grenzen liegen und wie du sicher damit umgehst. Respekt."))) : /*#__PURE__*/React.createElement(ModuleView, {
    key: mod.id,
    mod: mod,
    index: current,
    total: MODULES.length,
    hasBadge: badges.includes(mod.id),
    onBadgeEarn: () => {
      setBadges(p => p.includes(mod.id) ? p : [...p, mod.id]);
      setQuizResults(p => ({
        ...p,
        [mod.id]: true
      }));
    },
    onBack: () => {
      setScreen("map");
      window.scrollTo(0, 0);
    },
    onNext: () => {
      if (current + 1 < MODULES.length) {
        setCurrent(current + 1);
        window.scrollTo(0, 0);
      } else {
        setScreen("map");
        window.scrollTo(0, 0);
      }
    }
  })), /*#__PURE__*/React.createElement("footer", {
    style: {
      textAlign: "center",
      padding: 18,
      fontSize: 12.5,
      opacity: 0.9
    }
  }, "F\xFCr Jugendliche von 10 bis 16 \xB7 Bei Problemen im Netz: rede mit einer Vertrauensperson"));
}
function usePersisted(key, initial) {
  const [v, setV] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [key, v]);
  return [v, setV];
}

// Deterministische Misch-Reihenfolge fuer Quiz-Optionen (stabil pro Frage)
function shuffledOrder(n, seedStr) {
  let h = 0;
  for (let i = 0; i < seedStr.length; i++) {
    h = h * 31 + seedStr.charCodeAt(i) >>> 0;
  }
  const idx = Array.from({
    length: n
  }, (_, i) => i);
  let s = h || 123456789;
  for (let i = n - 1; i > 0; i--) {
    s = s * 1103515245 + 12345 >>> 0;
    const j = s % (i + 1);
    const t = idx[i];
    idx[i] = idx[j];
    idx[j] = t;
  }
  return idx;
}
function ModuleView({
  mod,
  index,
  total,
  hasBadge,
  onBadgeEarn,
  onBack,
  onNext
}) {
  const [step, setStep] = useState(0); // letzte = Quiz
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const steps = [...mod.lessons.map((_, i) => `Lektion ${i + 1}`), "Quiz"];
  const isQuiz = step === mod.lessons.length;
  const allAnswered = mod.quiz.every((_, i) => answers[i] !== undefined);
  const correctCount = mod.quiz.filter((q, i) => answers[i] === q.correct).length;
  const allCorrect = correctCount === mod.quiz.length;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 20,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      background: "rgba(255,255,255,0.06)",
      border: "1px solid #3A2C44",
      borderRadius: 10,
      fontSize: 15,
      padding: "6px 14px",
      cursor: "pointer",
      color: "#F5F2F0"
    }
  }, "\u2190"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 21,
      fontWeight: 800,
      color: mod.color
    }
  }, mod.emoji, " ", mod.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      opacity: 1
    }
  }, "Level ", index + 1, " von ", total), hasBadge && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 17
    }
  }, "\uD83C\uDFC5")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginBottom: 22,
      flexWrap: "wrap"
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => {
      setStep(i);
      setChecked(false);
      window.scrollTo(0, 0);
    },
    style: {
      padding: "7px 15px",
      borderRadius: 999,
      fontSize: 12.5,
      fontWeight: 700,
      cursor: "pointer",
      background: i === step ? mod.color : "rgba(255,255,255,0.05)",
      color: i === step ? "#141019" : "#F5F2F0",
      border: i === step ? "none" : "1px solid #3A2C44"
    }
  }, i === steps.length - 1 ? "🎯 Quiz" : `${i + 1}`))), isQuiz ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#1E1728",
      borderRadius: 16,
      padding: "28px 28px",
      border: "1px solid #3A2C44"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 0,
      fontSize: 18
    }
  }, "\uD83C\uDFAF Quiz: ", mod.title), mod.quiz.map((q, qi) => /*#__PURE__*/React.createElement("div", {
    key: qi,
    style: {
      marginBottom: 22,
      paddingBottom: 16,
      borderBottom: "1px solid #2C2136"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontWeight: 700,
      fontSize: 14.5
    }
  }, qi + 1, ". ", q.q), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap",
      marginTop: 10
    }
  }, shuffledOrder(q.options.length, mod.id + "-" + qi).map(oi => {
    const opt = q.options[oi];
    const selected = answers[qi] === oi;
    let bg = "rgba(255,255,255,0.05)",
      border = "1px solid #3A2C44";
    if (checked && oi === q.correct) {
      bg = "rgba(46,158,91,0.18)";
      border = "1px solid #2E9E5B";
    } else if (checked && selected) {
      bg = "rgba(230,72,60,0.15)";
      border = "1px solid #E6483C";
    } else if (selected) {
      border = `1px solid ${mod.color}`;
      bg = "rgba(255,255,255,0.09)";
    }
    return /*#__PURE__*/React.createElement("button", {
      key: oi,
      onClick: () => {
        if (!checked) setAnswers(a => ({
          ...a,
          [qi]: oi
        }));
      },
      style: {
        padding: "9px 16px",
        borderRadius: 10,
        fontSize: 13.5,
        fontWeight: 500,
        cursor: checked ? "default" : "pointer",
        background: bg,
        border,
        color: "#F5F2F0",
        textAlign: "left"
      }
    }, opt);
  })), checked && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 10,
      fontSize: 13,
      opacity: 1,
      fontStyle: "italic"
    }
  }, answers[qi] === q.correct ? "✅ " : "❌ ", q.explain))), !checked ? /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setChecked(true);
      if (allAnswered && mod.quiz.every((q, i) => answers[i] === q.correct)) onBadgeEarn();
    },
    disabled: !allAnswered,
    style: {
      padding: "11px 24px",
      borderRadius: 10,
      fontWeight: 800,
      fontSize: 14,
      cursor: allAnswered ? "pointer" : "not-allowed",
      background: allAnswered ? mod.color : "rgba(255,255,255,0.08)",
      color: allAnswered ? "#141019" : "#F5F2F0",
      border: "none"
    }
  }, "Antworten pr\xFCfen") : /*#__PURE__*/React.createElement("div", {
    style: {
      background: allCorrect ? "rgba(46,158,91,0.12)" : "rgba(245,166,35,0.1)",
      border: `1px solid ${allCorrect ? "#2E9E5B" : "#F5A623"}`,
      borderRadius: 12,
      padding: "14px 18px",
      fontSize: 14
    }
  }, allCorrect ? /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFC5 ", /*#__PURE__*/React.createElement("b", null, "Alles richtig!"), " ", mod.quiz.length, "/", mod.quiz.length, " \u2013 Badge verdient!") : /*#__PURE__*/React.createElement("span", null, "Ergebnis: ", /*#__PURE__*/React.createElement("b", null, correctCount, "/", mod.quiz.length), " \u2013 Antworten \xE4ndern und nochmal pr\xFCfen."), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setChecked(false);
    },
    style: {
      marginLeft: 14,
      background: "none",
      border: "1px solid #3A2C44",
      borderRadius: 8,
      padding: "5px 12px",
      fontSize: 12.5,
      cursor: "pointer",
      color: "#F5F2F0"
    }
  }, "Nochmal"))) : /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#1E1728",
      borderRadius: 16,
      padding: "28px 28px",
      border: "1px solid #3A2C44"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 0,
      fontSize: 18
    }
  }, mod.lessons[step].icon, " ", mod.lessons[step].heading), mod.lessons[step].body.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontSize: 14.5,
      lineHeight: 1.75,
      opacity: 1
    }
  }, p)), step === mod.lessons.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(245,166,35,0.08)",
      border: "1px solid rgba(245,166,35,0.4)",
      borderRadius: 12,
      padding: "12px 16px",
      fontSize: 13.5
    }
  }, "\uD83D\uDCA1 ", /*#__PURE__*/React.createElement("b", null, "Fakt:"), " ", mod.funfact)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 24,
      flexWrap: "wrap",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setStep(Math.max(0, step - 1));
      setChecked(false);
      window.scrollTo(0, 0);
    },
    disabled: step === 0,
    style: {
      padding: "10px 18px",
      borderRadius: 10,
      fontSize: 13.5,
      fontWeight: 700,
      border: "1px solid #3A2C44",
      background: "rgba(255,255,255,0.05)",
      color: "#F5F2F0",
      cursor: step === 0 ? "default" : "pointer",
      opacity: step === 0 ? 0.35 : 1
    }
  }, "\u2190 Zur\xFCck"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setStep(Math.min(steps.length - 1, step + 1));
      setChecked(false);
      window.scrollTo(0, 0);
    },
    disabled: step === steps.length - 1,
    style: {
      padding: "10px 20px",
      borderRadius: 10,
      fontSize: 13.5,
      fontWeight: 800,
      background: step === steps.length - 1 ? "rgba(255,255,255,0.08)" : mod.color,
      color: step === steps.length - 1 ? "#F5F2F0" : "#141019",
      border: "none",
      cursor: step === steps.length - 1 ? "default" : "pointer"
    }
  }, "Weiter \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onNext,
    style: {
      padding: "11px 24px",
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 800,
      background: "#FA520F",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, index + 1 === total ? "Zur Übersicht 🗺️" : "Nächstes Level 🚀")));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
