const {
  useState,
  useEffect
} = React;
const GAENGE = [{
  id: "ava",
  name: "Ausbildungsvorbereitung (AVB / BVB)",
  emoji: "🌱",
  examples: ["Orientierung: Vibe hilft, Berufe zu vergleichen ('Was macht ein Anlagenmechaniker SHK täglich?'), Ausbildungswege zu verstehen und passende Stärken zu entdecken.", "Bewerbungen Schritt für Schritt: Von der Liste deiner Stärken über das Anschreiben bis zum Übungsinterview ('Stell mir Fragen, wie ein Ausbildungsbetrieb sie stellt').", "Basics für den Start: Deutsch und Mathe auffrischen ('Erklär mir Bruchrechnen mit Beispielen'), Formulare und offizielle Briefe verstehen, sicher am Computer werden.", "Alltagstraining für den Ernstfall: Vibe simuliert schwierige Situationen, z. B. ein Vorstellungsgespräch mit kritischen Fragen oder ein Telefonat mit einem Betrieb. Du übst so oft, wie du willst, ohne Angst vor Fehlern."],
  tip: "Vibe kennt die Welt der Ausbildung wirklich gut: Stell ihm alle Fragen, die du dich bei Betrieben nicht zu fragen traust. Übung macht den Meister."
}, {
  id: "berufsschule",
  name: "Berufsschule / Ausbildung",
  emoji: "🔧",
  examples: ["Berichtsheft: Vibe hilft, deine Ausbildungsnachweise verständlich zu formulieren. Dein Inhalt, deine Erfahrungen, nur der Feinschliff kommt von KI.", "Im Betrieb: Arbeitsanweisungen zusammenfassen, technische Handbücher erklären lassen, E-Mails an Kundinnen und Kunden professionell formulieren.", "Prüfungsvorbereitung (Teil 1 und Teil 2): Vibe erstellt aus deinen Notizen Übungsaufgaben und prüft deine Antworten.", "Fachrechnen verstehen: Vibe zeigt dir Rechenwege Schritt für Schritt ('Rechne mir diese Leistungsberechnung vor und erkläre jeden Schritt'), damit du in der Prüfung selbst rechnen kannst."],
  tip: "Viele Betriebe nutzen bereits KI-Tools. Wer im Ausbildungsbetrieb souverän damit umgeht, macht sich einen Namen."
}, {
  id: "bfs1",
  name: "Berufsfachschule BFS1 (1-jährig)",
  emoji: "🔍",
  examples: ["Berufsorientierung: Vibe erklärt dir Berufe verständlich ('Was macht eine Pflegefachkraft täglich?') und hilft, Berufe zu vergleichen, die zu deinen Stärken passen.", "Abschluss stärken: Grundlagen in Deutsch und Mathe auffrischen ('Erklär mir Textaufgaben Schritt für Schritt'), Vorbereitung auf die Abschlussprüfungen zum Hauptschulabschluss.", "Praktikum und Bewerbung: Praktikumsberichte gliedern und formulieren, Bewerbungsschreiben für deinen Wunschberuf Schritt für Schritt aufbauen und üben.", "Lernpläne, die zu dir passen: Vibe erstellt aus deinen Notizen und deiner verfügbaren Zeit einen Wochenplan ('3 Lernstunden pro Woche, Schwerpunkt Mathe') und baut dir Karteikarten zum Selbsttesten."],
  tip: "BFS1 ist dein Sprungbrett: Nutze Vibe, um Berufe zu erkunden und die Grundlagen sicher zu machen. Wer hier durchstartet, hat später die besten Karten."
}, {
  id: "bfs2",
  name: "Berufsfachschule BFS2 (1-jährig)",
  emoji: "🧰",
  examples: ["Fachliches Vertiefen: Vibe erklärt dir den Wortschatz und die Zusammenhänge deines Berufsfelds (z. B. Technik, Wirtschaft, Gesundheit) mit klaren Beispielen und Übungsaufgaben.", "Prüfungen und Abschluss: Vorbereitung auf die Prüfungen und den angestrebten Abschluss ('Stell mir Prüfungsfragen zu diesem Thema') sowie Planung des nächsten Schritts: Ausbildung oder weiterführende Schule.", "Projekte und Präsentationen: Gliederungen entwickeln, Referate strukturieren und deine Folien vorab prüfen lassen, bevor du vor der Klasse stehst.", "Entscheidungshilfe für danach: Vibe vergleicht deine Möglichkeiten ('Fachkraft werden, BFS plus angeschlossen oder direkt in Ausbildung?'), listet Vor- und Nachteile und bereitet dich auf Beratungsgespräche vor."],
  tip: "Nutze den Vorbereitungskopf von Vibe: Was du in BFS2 an Grundlagen und Präsentationsstärke aufbaust, zahlt sich in Ausbildung und Bewerbung doppelt aus."
}, {
  id: "fos",
  name: "Fachoberschule (FOS)",
  emoji: "📐",
  examples: ["Facharbeit: Recherche strukturieren, Quellen bewerten, Gliederungen entwickeln. Wichtig: KI-Nutzung mit deiner Lehrkraft klären und kenntlich machen.", "Mathematik und Naturwissenschaften: Rechenschritte erklären lassen, Übungsaufgaben generieren, Fehler analysieren.", "Praktikumsbericht: Struktur und Feedback, nicht das Schreiben selbst.", "Englisch auf Prüfungsniveau: Vibe korrigiert deine Texte und erklärt jede Änderung ('Warum ist dieser Satz grammatikalisch falsch?'), statt nur die richtige Version zu zeigen. So bleibt der Lerneffekt bei dir."],
  tip: "In der FOS zählt selbständiges Arbeiten. KI als Sparringspartner nutzen, nicht als Ghostwriter."
}, {
  id: "hbfs",
  name: "Höhere Berufsfachschule",
  emoji: "💼",
  examples: ["Projektarbeiten: Brainstorming, Projektstrukturen, Präsentationen auf Fehler prüfen lassen.", "Fremdsprachen im Beruf: E-Mails, Bewerbungen und Geschäftskorrespondenz üben und korrigieren lassen.", "Praxisanforderungen: Checklisten und Ablaufpläne erstellen lassen, dann selbst prüfen und anpassen.", "Wirtschaftskommunikation trainieren: Vibe simuliert Verhandlungen, Kundengespräche und Beschwerdemanagement ('Spiel einen verärgerten Kunden, der die Reklamation nicht annimmt') und wertet danach dein Verhalten aus."],
  tip: "Im kaufmännischen und sozialen Bereich ist KI bereits Alltag: Rechnungstexte, Pflege-Dokumentation, Kommunikation."
}, {
  id: "gymnasium",
  name: "Berufliches Gymnasium",
  emoji: "🎓",
  examples: ["Klausurvorbereitung: Vibe stellt dir Fragen zu Unterrichtsthemen, erklärt Lücken und prüft deine Antworten (Abi und Qualifikationsphase).", "Facharbeiten und Fachreferate: Gliederungsideen, Feedback auf deinen Text, Gegenargumente finden. KI-Nutzung kennzeichnen, Regeln der Schule gelten.", "Abiturthemen wie KI selbst: Wer Vibe versteht, hat in vielen Fächern (Informatik, PW, Deutsch, Ethik) einen echten Vorteil.", "Mündliche Abiturvorbereitung: Vibe simuliert eine mündliche Prüfung zu deinem Schwerpunktthema, stellt Rückfragen wie ein Prüfer und gibt dir Feedback zu Fachsprache und Struktur."],
  tip: "Textaufgaben aus Abiturprüfungen: Erst selbst lösen, dann von Vibe prüfen und erklären lassen. So lernst du wirklich."
}];

/* ============ Module ============ */

const MODULES = [{
  id: "b1",
  title: "Wie funktioniert KI?",
  emoji: "🧠",
  color: "#4DA1FF",
  intro: "Sprachmodelle verstehen statt nur nutzen.",
  lessons: [{
    heading: "Sprachmodelle im Überblick",
    icon: "🤖",
    body: ["Tools wie Vibe (Mistral AI), ChatGPT (OpenAI) oder Gemini (Google) sind Sprachmodelle (Large Language Models). Sie haben aus riesigen Textmengen gelernt, welche Wörter in welchem Kontext wahrscheinlich folgen.", "Es gibt kein echtes Verstehen, kein Bewusstsein, keine Gefühle. Und trotzdem sind die Ergebnisse oft verblüffend gut: Zusammenfassen, Übersetzen, Erklären, Programmieren, Ideengeben.", "Vibe kann zusätzlich das Web durchsuchen, Dateien lesen, Tabellen, Präsentationen und kleine Apps erstellen."]
  }, {
    heading: "Warum KI nicht immer recht hat",
    icon: "⚠️",
    body: ["Halluzination: Der Erfindung von Fakten mit maximaler Sicherheit. Frei erfundene Quellen, falsche Zahlen, nicht existierende Gesetze klingen völlig plausibel.", "Trainingsdaten: Das Modell weiß nur, was in seinen Daten steht. Aktuelles, Regionales (z. B. zu deinem Bildungsgang am BK Erkelenz) kennt es nur über die Websuche.", "Bias: Aus Menschendaten kommen Menschenirrtümer und Vorurteile. KI kann unfair oder einseitig antworten."]
  }, {
    heading: "KI als Thema in der Schule",
    icon: "📚",
    body: ["KI ist längst Unterrichtsthema: Informatik (wie funktioniert ein neuronales Netz?), Politik/Wirtschaft (Regulierung, EU AI Act), Deutsch (Texte und Autorschaft), Ethik (Verantwortung), Naturwissenschaften (Medikamentenforschung).", "Wer hier mitreden kann, punktet in Klausuren, Referaten und Vorstellungsgesprächen."]
  }, {
    heading: "Vom Text zum Modell",
    icon: "🏭",
    body: ["Training: Das Modell bekommt riesige Textmengen (Bücher, Artikel, Webseiten) und lernt daraus Muster. Nicht Auswendiglernen, sondern Wahrscheinlichkeiten: Wie geht ein Satz typischerweise weiter?", "Das Training kostet viel Rechenleistung und Energie und dauert Monate. Danach ist das Modell 'fertig': Es lernt nicht mehr weiter, wenn du mit ihm chattest.", "Warum das für dich zählt: Weil das Modell Muster statt Fakten lernt, kann es brilliant formulieren und gleichzeitig falsch liegen. Genau deshalb ist Prüfen (nicht Vertrauen) die Kernkompetenz im Umgang mit KI."]
  }],
  fact: "Die EU hat mit dem AI Act das erste umfassende KI-Gesetz der Welt. Riskante Anwendungen (z. B. Social Scoring) sind verboten, Bildung gilt als sensibler Bereich.",
  quiz: [{
    q: "Warum 'halluzinieren' Sprachmodelle?",
    options: ["Weil sie bewusst lügen wollen", "Weil sie wahrscheinliche Worte ergänzen, auch wenn keine echte Information dahintersteht", "Weil der Server überlastet ist"],
    correct: 1,
    explain: "Das Modell optimiert auf wahrscheinliche Formulierungen, nicht auf Wahrheit. Deshalb: Fakten immer prüfen."
  }, {
    q: "Was kennt ein Sprachmodell ohne Websuche?",
    options: ["Alles Aktuelle aus diesem Monat", "Nur Inhalte seiner Trainingsdaten", "Deine Schulunterlagen"],
    correct: 1,
    explain: "Ohne Suche ist das Modell auf seinen Trainingsstand begrenzt. Aktuelles braucht Quellen."
  }, {
    q: "Was passiert beim Training eines Sprachmodells?",
    options: ["Es speichert alle Texte wortwörtlich ab", "Es lernt Wahrscheinlichkeiten: welche Wörter in welchem Kontext typischerweise folgen", "Es chat live mit Menschen und lernt so"],
    correct: 1,
    explain: "Gelernt werden Muster und Wahrscheinlichkeiten, kein Auswendiglernen. Deshalb kann es Formulieren, muss aber bei Fakten danebenliegen."
  }]
}, {
  id: "b2",
  title: "Prompting für Schule und Beruf",
  emoji: "⌨️",
  color: "#FA520F",
  intro: "Gute Eingaben, gute Ergebnisse.",
  lessons: [{
    heading: "Die 4 Bausteine",
    icon: "🎯",
    body: ["1. Rolle: 'Du bist ein Ausbilder im Kfz-Handwerk.' 2. Aufgabe: 'Erstelle einen Lernplan für die Prüfung Teil 1.' 3. Format: 'Tabelle, 4 Wochen, mit Wochenzielen.' 4. Niveau: 'Für Azubis im 2. Lehrjahr.'", "Je konkreter, desto brauchbarer. Vage Prompts ('Schreib was über...') führen zu Langweilig-Ergebnissen."]
  }, {
    heading: "Feedback einholen statt abgeben",
    icon: "🔁",
    body: ["Der Profi-Move: eigene Arbeit einreichen und prüfen lassen. 'Hier ist mein Anschreiben: Gib mir 3 konkrete Verbesserungen mit Begründung.'", "Iterieren: 'Knapper', 'Formeller', 'Mit Beispielen', 'Als Tabelle'. Im selben Chat bleibt der Kontext erhalten."]
  }, {
    heading: "Was Vibe an der Schule kann",
    icon: "🎒",
    body: ["Lernen: 'Erklär mir [Thema] in 3 Stufen: kurz, ausführlich, mit Beispiel.' 'Stell mir 10 Prüfungsfragen zu meinen Notizen.'", "Struktur: Gliederungen, Mindmap-Ideen, Vortragsaufbau, Zeitpläne für Facharbeiten.", "Sprachen: Korrektur und Stil-Feedback für Englisch, Niederländisch, Spanisch, für Bewerbungen und E-Mails im Beruf."]
  }, {
    heading: "Drei Prompts im Vergleich",
    icon: "📊",
    body: ["Schwach: 'Schreib was über Bewerbungen.' Ergebnis: belangloser Durchschnittstext.", "Besser: 'Formuliere ein Anschreiben für eine Ausbildung als Kaufmann im Einzelhandel.' Ergebnis: passabel, aber generisch, ohne dich.", "Stark: 'Du bist Karriereberater. Ich bin 17, bewerbe mich bei [Branche] und habe diese Stärken: [Liste]. Schreibe ein Anschreiben in 3 Absätzen, ohne Floskeln, und erkläre mir hinterher, warum jeder Absatz so aufgebaut ist.' Ergebnis: brauchbar UND du lernst etwas dabei."]
  }],
  fact: "Prompt-Engineering ist eine gefragte Zusatzqualifikation. Manche Firmen schulen inzwischen alle Mitarbeitenden im KI-Prompting.",
  quiz: [{
    q: "Was macht einen Prompt stark?",
    options: ["Möglichst kurz halten", "Rolle, Aufgabe, Format und Niveau konkret angeben", "In Großbuchstaben schreiben"],
    correct: 1,
    explain: "Die 4 Bausteine geben dem Modell klare Richtung und Format vor."
  }, {
    q: "Du hast einen eigenen Text geschrieben. Was ist der beste KI-Einsatz?",
    options: ["Vibe einen komplett neuen Text schreiben lassen", "Deinen Text einreichen und konstruktives Feedback erbitten", "Nichts machen"],
    correct: 1,
    explain: "KI als Feedback-Geber: Du lernst, der Text bleibt deiner."
  }, {
    q: "Welcher Prompt liefert das beste Anschreiben?",
    options: ["'Schreib was über Bewerbungen'", "'Schreib ein Anschreiben'", "'Du bist Karriereberater: Anschreiben für [Branche] mit meinen Stärken [Liste], 3 Absätze, danach Erklärung dazu'"],
    correct: 2,
    explain: "Rolle, Kontext, Format und Lern-Erklärung machen den Unterschied zwischen Durchschnitt und brauchbar."
  }]
}, {
  id: "b3",
  title: "KI in deinem Bildungsgang",
  emoji: "🧭",
  color: "#2E9E5B",
  intro: "Konkrete Einsatzorte für alle Bildungsgänge.",
  gangSpecific: true,
  lessons: [{
    heading: "Berufliche Praxis",
    icon: "🔧",
    body: ["Hier zeigt dir der Kurs passende Einsatzorte für deinen Bildungsgang (siehe Karten unten). Wenn du noch keinen Bildungsgang gewählt hast, kannst du das in der Übersicht jederzeit nachholen.", "Gemeinsamer Nenner aller Bildungsgänge: KI hilft beim Strukturieren, Erklären, Üben und Formulieren. Die fachliche Substanz und die Verantwortung bleiben bei dir."]
  }, {
    heading: "Ehrlich arbeiten",
    icon: "⚖️",
    body: ["Die Grenze: KI-Ergebnisse als eigene Leistung ausgeben, ist Täuschung (bei Arbeiten, Klausuren, Berichtsheften). Konsequenzen reichen von der Nacharbeit bis zur ungenügenden Note oder einem vollständigen Neuanfertigen der Arbeit.", "Erlaubt und sinnvoll: Recherche strukturieren, Feedback einholen, Verständnisfragen stellen, Übungsmaterial erstellen lassen.", "Glaubwürdig bleiben: KI-Nutzung offen machen, wenn danach gefragt wird oder die Schule sie kennzeichnen verlangt. Kläre die Regeln pro Fach mit deinen Lehrkräften."]
  }, {
    heading: "Vorbereitung auf den Berufsalltag",
    icon: "🚀",
    body: ["In fast jedem Beruf, ob Handwerk, Pflege, Büro, IT, Handel, kommt KI an. Wer heute übt, hat morgen einen Vorsprung bei Bewerbung und Einstellung.", "Arbeitgeber wollen Leute, die KI kritisch und sicher nutzen: Ergebnisse prüfen, Datenschutz beachten, Grenzen kennen."]
  }, {
    heading: "KI-Nutzung dokumentieren",
    icon: "📝",
    body: ["Wenn KI erlaubt war, zeig es: eine kurze Zeile reicht. Beispiel für eine Facharbeit: 'Gliederungsideen und Feedback mit Vibe (Mistral AI), alle Texte selbst verfasst.' Beispiel für ein Referat: 'Folienbilder mit KI erstellt, Inhalte eigenständig.'", "Wichtig ist Ehrlichkeit, keine Perfektion: Tool, wofür, wann. Damit schützt du dich vor Missverständnissen und zeigst Professionalität. Viele Arbeitgeber und Hochschulen sehen korrekt dokumentierte KI-Nutzung heute als Stärke, nicht als Schwäche.", "Für dich bedeutet das: Dokumentiere von Anfang an, am besten direkt im Chatverlauf oder einer kleinen Notizdatei. Hinterher rekonstruieren ist mühsam und oft unmöglich."]
  }],
  fact: "Viele Ausbildungsbetriebe freuen sich, wenn Azubis KI-Tools kennen und sie verantwortungsvoll vorschlagen.",
  quiz: [{
    q: "Was ist Täuschung und kann Konsequenzen haben?",
    options: ["KI zum Üben von Prüfungsfragen nutzen", "Eine Facharbeit von KI schreiben lassen und als eigene ausgeben", "Sich ein Thema von KI erklären lassen"],
    correct: 1,
    explain: "Fremde Leistung als eigene ausgeben ist Täuschung. Üben, Erklären und Feedback sind okay."
  }, {
    q: "Du bist unsicher, ob KI in einer Aufgabe erlaubt ist. Was tun?",
    options: ["Einfach machen, wird schon gutgehen", "Vorher bei der Lehrkraft nachfragen und die Regeln des Bildungsgangs klären", "KI benutzen und es geheim halten"],
    correct: 1,
    explain: "Transparenz und Nachfrage schützen dich immer."
  }, {
    q: "Wie dokumentierst du KI-Nutzung in einer Facharbeit korrekt?",
    options: ["Gar nicht erwähnen, wenn es niemand fragt", "Kurz und ehrlich: Tool, Verwendungszweck und Umfang angeben", "Behaupten, alles sei komplett ohne KI entstanden"],
    correct: 1,
    explain: "Eine ehrliche Zeile (Tool, wofür, wann) genügt und schützt dich. Heimliche Nutzung fliegt dagegen auf."
  }]
}, {
  id: "b4",
  title: "Daten, Recht und Verantwortung",
  emoji: "🛡️",
  color: "#9B59D0",
  intro: "DSGVO, Urheberrecht und der sichere Umgang.",
  lessons: [{
    heading: "Datenschutz in der Praxis",
    icon: "🔐",
    body: ["Alles, was du in einen Chat tippst, verlässt dein Gerät und wird von einem Anbieter verarbeitet. Regel: nichts Persönliches, nichts Vertrauliches.", "Verboten in normale Chats: Namen und Daten von Kundinnen, Patienten, Auszubildenden, Kolleginnen; Adresse, Passwörter, Gesundheitsdaten, private Fotos von anderen.", "Für Berufsdokumentation (Pflege, Arztpraxis, Kanzlei, Steuerbüro) gilt besonders: Schweigepflicht und DSGVO gehen vor. KI-Nutzung nur nach den Regeln des Betriebs."]
  }, {
    heading: "Urheberrecht und Kennzeichnung",
    icon: "©️",
    body: ["KI-generierte Texte und Bilder können ungewollt gegen fremde Rechte verstoßen (Urheberrecht, Persönlichkeitsrechte), ohne dass du es merkst. Für Veröffentlichungen (Schülerzeitung, Website, Portfolio) gilt: Vor dem Veröffentlichen prüfen und Herkunft klären.", "Kennzeichnung: Wenn deine Schule KI-Nutzung verlangt (z. B. in Facharbeiten), gib Tool, Datum und Verwendungszweck an, z. B. 'Gliederungsideen mit Vibe (Mistral AI) entwickelt, Text selbst verfasst.'", "Fälschungen: Hausarbeiten und Klausuren werden zunehmend auf KI-Nutzung geprüft. Ehrlichkeit zahlt sich aus."]
  }, {
    heading: "Deepfakes und Fake News",
    icon: "🎭",
    body: ["KI kann Gesichter, Stimmen und Videos täuschend echt fälschen. Nicht alles, was echt aussieht, ist echt.", "Check: Originalquelle? Datum? Mehrere unabhängige Quellen? Wer profitiert von der Verbreitung? Im Zweifel: nicht teilen.", "Auch du kannst Ziel sein: Fake-Profile, gefälschte Bilder. Dokumentieren (Screenshots), blockieren, einer Vertrauensperson oder Lehrkraft melden."]
  }, {
    heading: "Schweigepflicht und Betriebsregeln",
    icon: "🤐",
    body: ["Berufliche Geheimnisträger (Pflege, Medizin, Rechtsanwalts- und Steuerkanzleien, Sozialarbeit) unterliegen der Schweigepflicht nach § 203 StGB. Wer Patientendaten oder Mandantendaten in einen öffentlichen KI-Chat kopiert, kann sich sogar strafbar machen. Das gilt auch für Auszubildende.", "Der sichere Weg: erst die Betriebsregeln klären. Viele Betriebe und Praxen haben eigene, datenschutzgeprüfte KI-Lösungen oder verbieten KI für personenbezogene Daten komplett. Ohne Freigabe: keine echten Daten.", "Praktischer Test, bevor du etwas eintippst: 'Würde ich diese Information an eine fremde Person per Postkarte schicken?' Wenn nein, gehört sie nicht in den Chat. Anonymisieren hilft: 'Eine Patientin, Alter 70, nach OP...' statt echten Namen und Daten."]
  }],
  fact: "Die DSGVO gilt europaweit, auch für KI-Anbieter. Deine Daten haben Rechte: Auskunft, Löschung, Widerspruch.",
  quiz: [{
    q: "Du sollst für den Betrieb eine Mail an einen Kunden formulieren. Was ist okay?",
    options: ["Komplette Kundendaten in den KI-Chat einfügen", "Anliegen abstrakt beschreiben, ohne Namen und sensible Daten, und den Entwurf selbst prüfen", "Nichts tun, KI ist im Beruf verboten"],
    correct: 1,
    explain: "Anliegen ja, personenbezogene Daten nein. Immer: Ergebnis prüfen und Betriebsregeln beachten."
  }, {
    q: "Wie erkennst du einen möglichen Deepfake?",
    options: ["Gar nicht, unmöglich", "Originalquelle und Datum prüfen, mehrere Quellen vergleichen, im Zweifel nicht teilen", "Video ist Video, immer echt"],
    correct: 1,
    explain: "Quellenprüfung ist die wichtigste Verteidigung gegen Deepfakes und Fake News."
  }, {
    q: "Du arbeitest im Pflegepraktikum und willst einen Dokumentationstext formulieren. Was ist richtig?",
    options: ["Echte Patientendaten in den KI-Chat kopieren, es geht ja nur ums Formulieren", "Gar keine KI nutzen, Pflege ist von Technik ausgeschlossen", "Vorher Betriebsregeln klären; ohne Freigabe nur anonymisiert arbeiten (keine Namen, keine Daten)"],
    correct: 2,
    explain: "Schweigepflicht (§ 203 StGB) und DSGVO gehen vor. Ohne betriebliche Freigabe nur anonymisiert, am besten auf betrieblich geprüften Wegen."
  }]
}, {
  id: "b5",
  title: "Chancen & Risiken",
  emoji: "⚖️",
  color: "#E6483C",
  intro: "Die ehrliche Bilanz für Beruf und Gesellschaft.",
  lessons: [{
    heading: "Die Chancen",
    icon: "🌈",
    body: ["Zeit: Routine (Entwürfe, Formate, Recherche-Sichtung) geht in Minuten statt Stunden. Mehr Zeit für das Wesentliche.", "Lernen: Jeder bekommt einen persönlichen Tutor, rund um die Uhr, für jedes Niveau. Bildung wird gerechter, wenn alle Zugang haben.", "Beruf: Neue Tätigkeitsfelder (KI-Koordination, Datenqualität, Prompting), bessere Werkzeuge in Pflege, Handwerk, IT und Verwaltung."]
  }, {
    heading: "Die Risiken",
    icon: "⚡",
    body: ["Fehler: Halluzinationen überzeugen. Ohne Prüfung landen falsche Zahlen in Referaten, Bewerbungen und Kundendokumenten.", "Abhängigkeit: Wer denken und formulieren komplett delegiert, verlernt es. Deine Kompetenz ist dein Kapital, gerade mit Abitur, Fachhochschulreife oder Abschluss vor dir.", "Ungleichheit und Bias: KI kann Vorurteile verstärken und Menschen unfair bewerten (etwa bei Bewerbungen). Sensible Entscheidungen brauchen Menschen.", "Umwelt und Macht: Große Modelle brauchen viel Energie, und wenige Firmen kontrollieren die stärksten Systeme. Gesellschaftliche Debatten, die dich betreffen."]
  }, {
    heading: "Deine Haltung zählt",
    icon: "🧭",
    body: ["Faustregel: KI für Entwurf, Übung und Verständnis. Mensch für Verantwortung, Entscheidung und Abgabe.", "Prüfen, kennzeichnen, nachfragen: Diese drei Wörter machen dich zum sichersten KI-Nutzer im Raum."]
  }, {
    heading: "Dein KI-Kompass",
    icon: "🧭",
    body: ["Fünf Fragen, die du dir vor jedem KI-Einsatz stellst: 1. Ist das hier erlaubt (Schule, Betrieb, Prüfung)? 2. Enthält meine Eingabe private oder vertrauliche Daten? 3. Kann ich das Ergebnis prüfen, oder muss ich der KI blind vertrauen? 4. Bleibt die Leistung am Ende meine eigene? 5. Würde ich offen dazu stehen, wenn jemand fragt?", "Bei viermal Ja und einem Nein: genau an diesem Punkt genauer hinschauen. Meist verrät dir das eine Nein, wo das Risiko liegt.", "Diese fünf Fragen funktionieren in der Schule genauso wie später im Beruf. Wer sie zur Gewohnheit macht, nutzt KI sicherer als die meisten Erwachsenen."]
  }],
  fact: "Fachleute sagen: Nicht 'KI ersetzt Menschen', sondern 'Menschen mit KI-Kompetenz ersetzen Menschen ohne'.",
  quiz: [{
    q: "Was ist die größte Gefahr bei ungeprüften KI-Antworten?",
    options: ["Der Chat wird langsam", "Falsche Inhalte klingen plausibel und werden übernommen", "Der Akku läuft leer"],
    correct: 1,
    explain: "Halluzinationen sind überzeugend. Prüfen ist Pflicht, besonders bei Zahlen, Quellen und Fachfakten."
  }, {
    q: "Wer trägt die Verantwortung für ein KI-gestütztes Ergebnis?",
    options: ["Der KI-Anbieter", "Der Algorithmus", "Du als Mensch, der das Ergebnis verwendet"],
    correct: 2,
    explain: "Verantwortung bleibt immer beim Menschen. Das ist der Kern der KI-Kompetenz."
  }, {
    q: "Bevor du eine KI-Aufgabe startest, fragst du dich...?",
    options: ["Nichts, Hauptsache schnell", "Erlaubt? Private Daten drin? Prüfbar? Meine eigene Leistung? Würde ich dazu stehen?", "Ob die KI auch ohne mich klarkommt"],
    correct: 1,
    explain: "Diese fünf Fragen sind dein KI-Kompass: Sie zeigen dir Risiken, bevor sie entstehen."
  }]
}];

/* ============ Bildungsgang-spezifische Lektionstexte ============ */
/* Struktur: GANG_TEXTS[gangId][modulId][lektionsIndex] = [Absatz, Absatz, ...]
   Fehlt ein Bildungsgang oder Modul, zeigt der Kurs die Basistexte. */

const GANG_TEXTS = {
  ava: {
    b1: [["Vibe, ChatGPT und Gemini sind Programme, die mit Sprache umgehen können. Sie haben aus vielen Texten gelernt, wie Menschen sprechen und schreiben. Deshalb können sie dich verstehen und dir antworten, fast wie ein Chat mit einem sehr belesenen Menschen.", "Aber: Die Programme verstehen nicht wirklich etwas. Sie raten, was gut passt. Das klappt oft erstaunlich gut, manchmal steht aber auch Unsinn dabei. Deshalb: Wichtige Sachen immer nachprüfen."], ["Manchmal erfindet die KI Sachen, die gar nicht stimmen, z. B. falsche Infos zu Berufen oder Ausbildungen. Das nennt man Halluzination. Sie klingen aber total überzeugend.", "Tipp für dich: Was die KI über einen Beruf oder eine Ausbildung sagt, nicht einfach glauben. Frag Betriebe, Ausbilder oder deine Lehrkräfte, die es wirklich wissen."], ["In der Schule wird über KI geredet, ob du willst oder nicht. Deine Lehrkräften kennen die Regeln: Was darf KI, was nicht? Frag nach, wenn du unsicher bist.", "Auch bei Bewerbungsgesprächen kommt KI manchmal vor. Wer schon mal damit gearbeitet hat, macht einen guten Eindruck."], ["Wie hat die KI das gelernt? Stell dir vor, jemand liest Millionen von Texten und merkt sich, welche Wörter oft zusammen vorkommen. So lernt das Programm, Sätze zu bauen. Es lernt also Muster, keine Fakten.", "Deshalb kann die KI gut formulieren, aber trotzdem falsch liegen. Wer das weiß, nutzt KI klüger als andere."]],
    b2: [["Damit die KI gut hilft, muss sie wissen, was du willst. Sag ihr einfach: Wer sie sein soll ('Du bist ein Ausbilder'), was sie machen soll ('Hilf mir bei meinem Anschreiben'), wie das Ergebnis aussehen soll ('kurz und ehrlich') und für wen ('ich bin 16 und suche eine Ausbildung').", "Je genauer du das sagst, desto besser hilft sie. Probiere es aus und vergleiche!"], ["Schreib erst selbst, dann lass prüfen. Zum Beispiel: Du hast ein Anschreiben geschrieben. Gib es der KI und frag: 'Was kann ich besser machen?' Dann lernst du etwas und es bleibt DEIN Text.", "Die KI ist wie ein Trainingspartner. Du gibst dein Bestes, sie gibt dir Tipps. Einfach kopieren ohne zu lernen bringt dich bei der Bewerbung nicht weiter."], ["Vibe kann dir beim Lernen helfen: 'Erklär mir Bruchrechnen mit Beispielen aus dem Alltag' oder 'Stell mir Fragen, wie ein Vorstellungsgespräch läuft'.", "Du kannst auch üben: 'Spiel den Ausbilder von einem Kfz-Betrieb und stell mir Einstellungsfragen.' Danach bekommst du Feedback. So oft üben, wie du willst, ganz ohne Angst."], ["Beispiel: 'Schreib was über Bewerbungen.' Ergebnis: langweiliger Text, der dir nicht hilft.", "Besser: 'Ich bin 17 und möchte eine Ausbildung als Anlagenmechaniker. Ich bin gut im Handwerk und mag Teamarbeit. Schreib mir einen kurzen Einstieg für ein Anschreiben und erklär mir, warum er gut ist.' Ergebnis: passt zu dir UND du lernst, wie so was geht."]],
    b3: [["Auf den Karten unten siehst du, wie Vibe dir genau in deiner Situation hilft: Berufe entdecken, Bewerbungen üben, Grundlagen auffrischen.", "Das Wichtigste bleibt bei dir: Du entscheidest, was stimmt und was zu dir passt."], ["Ehrlich ist wichtig: Was die KI schreibt, nicht als deine eigene Leistung ausgeben. Das gilt für Arbeiten, Tests und alles, was benotet wird.", "Erlaubt und klug: Sich Sachen erklären lassen, üben, Feedback auf eigene Texte holen. Wenn du unsicher bist, frag deine Lehrkraft. Immer."], ["In fast jedem Job kommt heute KI vor, im Handwerk, im Laden, im Büro. Wer das jetzt lernt, hat bei der Ausbildungsplatzsuche einen Vorsprung.", "Ausbilder mögen Leute, die wissen, was KI kann und wo die Grenzen sind. Genau das lernst du hier."], ["Wenn dir KI geholfen hat, sag es einfach dazu. Ein Satz reicht: 'Mit Vibe geübt, selbst geschrieben.' Das ist ehrlich und wirkt professionell.", "Am einfachsten: Notiere dir direkt, wofür du KI benutzt hast. Dann kannst du es später immer sagen."]],
    b4: [["Alles, was du in den Chat tippst, wird gespeichert. Deshalb: keine Namen, Adressen oder Geheimnisse von anderen Menschen eingeben. Auch nicht von Freunden oder Familie.", "Deine eigenen Sachen, wie deine Stärken oder Übungs-Anschreiben, kannst du ruhig eingeben."], ["Bilder und Texte aus der KI gehören nicht einfach dir, wenn sie fremde Ideen enthalten. Wenn du etwas veröffentlichen willst (z. B. für ein Projekt), frag vorher eine Lehrkraft.", "Und: Mach klar, wenn KI geholfen hat. Ehrlichkeit schützt dich."], ["Mit KI kann man Fotos und Videos fälschen, so echt, dass man es kaum merkt. Vielleicht siehst du ein Video von einem Promi, das gar nicht echt ist.", "Bevor du etwas weiterzeigst oder glaubst: Frag dich, woher es kommt. Im Zweifel: nicht teilen. Wenn dir jemand Falsches über dich schickt: Screenshot machen und einer Vertrauensperson zeigen."], ["In manchen Jobs, z. B. in der Pflege oder beim Arzt, gilt: Man darf über Kunden und Patienten nichts weitererzählen. Das nennt man Schweigepflicht. Wenn du im Praktikum bist, gilt das auch für dich!", "Deshalb: niemals echte Namen oder Daten aus dem Praktikum in den Chat eingeben. Immer erst fragen, was erlaubt ist."]],
    b5: [["KI kann dir viel Zeit sparen und beim Lernen helfen. Jeder bekommt quasi einen Tutor, der alles erklärt, so oft du willst.", "Für dich heißt das: schneller rausfinden, welcher Beruf zu dir passt, und besser vorbereitet zu Bewerbungsgesprächen."], ["Aber Vorsicht: Die KI klingt sicher, auch wenn sie falsch liegt. Wer nur kopiert und nichts selbst macht, lernt nichts dazu.", "Und nicht jeder hat die gleichen Chancen, KI zu nutzen. Das ist unfair und ein Thema, über das geredet wird."], ["Die einfache Regel: KI hilft beim Üben und Verstehen. Du entscheidest und bist für das Ergebnis verantwortlich.", "Prüfen, ehrlich sein, nachfragen: Diese drei Worte merken. Dann machst du viel richtig."], ["Fünf Fragen vor jeder KI-Nutzung: Ist das erlaubt? Sind private Daten drin? Kann ich das prüfen? Bleibt es meine eigene Leistung? Würde ich dazu stehen?", "Wenn du bei einer Frage Nein sagst: genau da aufpassen. Diese Fragen helfen dir auch später im Job."]]
  },
  berufsschule: {
    b1: [["Werkzeuge wie Vibe, ChatGPT und Gemini sind Sprachmodelle: Sie haben aus riesigen Textmengen gelernt, welche Wörter in welchem Kontext wahrscheinlich folgen. Daraus können sie erklären, zusammenfassen, übersetzen und formulieren.", "Es gibt kein echtes Verstehen, kein Bewusstsein. Und trotzdem: Die Ergebnisse sind oft verblüffend gut. Vibe kann zusätzlich das Web durchsuchen, Dateien lesen und Tabellen oder Präsentationen erstellen."], ["Halluzination heißt: Die KI erfindet Fakten und klingt dabei hundertprozentig sicher. Frei erfundene Quellen, falsche Zahlen, nicht existierende Normen, alles plausibel formuliert.", "Besonders gefährlich im Beruf: falsche Messwerte, veraltete Vorschriften oder erfundene Teilenummern. Deshalb gilt für alles, was in den Berichtsheft oder an den Kunden geht: prüfen.", "Bias: Das Modell hat aus Menschmodaten gelernt, mit allen Menschenfehlern. Es kann unfair oder einseitig antworten."], ["KI ist inzwischen Unterrichtsthema in fast jedem Fach: Informatik (neuronale Netze), Politik/Wirtschaft (EU AI Act), Deutsch (Autorschaft), Naturwissenschaften (Forschung).", "Für dich heißt das: Wer bei Projekten und Präsentationen mitreden kann, fällt positiv auf, bei Lehrkräften und im Betrieb."], ["Training: Das Modell bekommt riesige Textmengen und lernt daraus Muster und Wahrscheinlichkeiten. Kein Auswendiglernen. Das Training dauert Monate und ist fertig, wenn du chattest, lernt das Modell nicht mehr weiter.", "Warum das für dich zählt: Weil das Modell Muster statt Fakten lernt, kann es brilliant formulieren und trotzdem danebenliegen. Prüfen ist Pflicht, Vertrauen ist kein Ersatz."]],
    b2: [["Die 4 Bausteine, beruflich gedacht: Rolle ('Du bist ein Ausbilder im Kfz-Handwerk'), Aufgabe ('Erstelle einen Lernplan für die Prüfung Teil 1'), Format ('Tabelle, 4 Wochen, Wochenziele'), Niveau ('Azubi im 2. Lehrjahr').", "Je konkreter, desto brauchbarer. Ein Beispiel aus deinem Berufsfeld macht das Ergebnis sofort passend."], ["Der Profi-Move im Betrieb: eigene Arbeit einreichen. 'Hier ist mein Berichtsheft-Eintrag: Gib mir 3 konkrete Verbesserungen mit Begründung.'", "Iterieren: 'Knapper', 'Formeller', 'Als Checkliste'. Im selben Chat bleibt der Kontext erhalten. Deine Erfahrungen, der Feinschliff von KI."], ["Für die Berufsschule: 'Erklär mir diese Vorschrift in 3 Stufen: kurz, ausführlich, mit Beispiel aus dem Betrieb.' 'Stell mir 10 Prüfungsfragen zu meinen Notizen.'", "Für den Betrieb: E-Mails an Kunden professionell formulieren, technische Handbücher zusammenfassen, Arbeitsanweisungen verstehen."], ["Schwach: 'Schreib was über Prüfungen.' Ergebnis: belanglos.", "Stark: 'Du bist Prüfer für [dein Ausbildungsberuf]. Ich habe die AEVO-Prüfung in 4 Wochen, meine Schwächen sind [Themen]. Erstelle einen Lernplan als Tabelle und stell mir jeden Tag 5 Übungsfragen.' Ergebnis: ein konkreter Fahrplan, auf dich zugeschnitten."]],
    b3: [["Die Karten unten zeigen dir, wie Azubis und Berufsschüler:innen Vibe konkret einsetzen: Berichtsheft, Prüfungsvorbereitung, Betrieb.", "Gemeinsamer Nenner: KI hilft beim Strukturieren, Erklären und Üben. Die fachliche Substanz bleibt bei dir."], ["Die Grenze ist klar: KI-Ergebnisse als eigene Leistung ausgeben ist Täuschung. Das gilt für Arbeiten, Klausuren und ganz besonders für das Berichtsheft, denn das ist eine persönlich unterschriebene Leistung.", "Erlaubt und sinnvoll: Notizen strukturieren, Verständnisfragen stellen, Übungsmaterial erstellen lassen, Feedback auf eigene Texte."], ["In deinem Betrieb läuft KI längst mit: in der Verwaltung, in der Kundenkommunikation, in Fachprogrammen. Wer als Azubi souverän damit umgeht, macht sich einen Namen.", "Arbeitgeber wollen Leute, die KI kritisch nutzen: Ergebnisse prüfen, Datenschutz beachten, Grenzen kennen."], ["Auch im Berichtsheft transparent sein, wenn KI beim Formulieren half: 'Feinschliff mit KI-Unterstützung, Inhalte und Erfahrungen eigenständig.' Eine Zeile reicht.", "Dokumentiere direkt im Chat oder in einer Notiz, wofür du KI genutzt hast. Hinterher weißt du es sonst oft nicht mehr genau."]],
    b4: [["Regel für den Betriebsalltag: Nichts Persönliches, nichts Vertrauliches in den Chat. Keine Kundendaten, keine Namen von Kolleginnen oder Auszubildenden, keine Adressen, keine Passwörter.", "Für Berufsdokumentation (Pflege, Kanzlei, Steuerbüro) gilt besonders: Schweigepflicht und DSGVO gehen vor. KI-Nutzung nur nach den Regeln des Betriebs."], ["Kennzeichnung, wenn die Schule es verlangt: Tool, Datum, Verwendungszweck, z. B. 'Übungsfragen mit Vibe (Mistral AI) erstellt, Inhalte aus eigenen Notizen.'", "Für Veröffentlichungen (Portfolio, Schülerzeitung): Vorher prüfen, ob KI-Bilder oder -Texte gegen fremde Rechte verstoßen."], ["Deepfakes: gefälschte Gesichter, Stimmen, Videos. Auch in deinem Umfeld, Fake-Profile, gefälschte Sprachnachrichten.", "Check: Originalquelle? Datum? Mehrere unabhängige Quellen? Im Zweifel: nicht teilen. Wenn du selbst Ziel bist: Screenshots, blockieren, Lehrkraft oder Ausbilder informieren."], ["Berufliche Geheimnisträger (Pflege, Medizin, Kanzlei, Steuerbüro) unterliegen der Schweigepflicht nach § 203 StGB. Das gilt auch für Auszubildende. Wer Patientendaten oder Mandantendaten in einen KI-Chat kopiert, kann sich strafbar machen.", "Der Test vor dem Eintippen: 'Würde ich das auf eine Postkarte an eine fremde Person schreiben?' Wenn nein, gehört es nicht in den Chat. Anonymisieren hilft: 'Ein Kunde, Reklamation...' statt echten Namen."]],
    b5: [["Chancen für dich: Routine (Entwürfe, Formate, Recherche-Sichtung) geht in Minuten. Übungsaufgaben und Lernpläne auf Knopfdruck, abgestimmt auf deinen Ausbildungsberuf.", "Im Betrieb: bessere Werkzeuge in Verwaltung, Planung und Kundenkommunikation. Neue Rollen wie KI-Koordination entstehen."], ["Risiken: Halluzinationen landen ungeprüft in Berichtsheften und Kundendokumenten. Wer denken und formulieren komplett delegiert, verlernt es.", "Und gesellschaftlich: Bias bei Bewerbungen, Energieverbrauch, Macht bei wenigen Firmen. Themen, die auch deinen Arbeitsmarkt betreffen."], ["Faustregel: KI für Entwurf, Übung und Verständnis. Mensch für Verantwortung, Entscheidung und Abgabe, ob im Betrieb oder in der Prüfung.", "Prüfen, kennzeichnen, nachfragen: Diese drei Wörter machen dich zum sichersten KI-Nutzer im Betrieb."], ["Dein KI-Kompass, fünf Fragen vor jedem Einsatz: Erlaubt? Private Daten drin? Prüfbar? Meine eigene Leistung? Würde ich dazu stehen?", "Bei einem Nein genau hinschauen. Diese Fragen gelten in der Berufsschule genauso wie im Betrieb."]]
  },
  bfs1: {
    b1: [["Vibe, ChatGPT und Gemini sind Sprachmodelle. Das heißt: Sie haben aus sehr, sehr vielen Texten gelernt, wie Menschen schreiben. Jetzt können sie dir Antworten schreiben, Texte erklären und bei Aufgaben helfen.", "Aber aufgepasst: Sie verstehen nicht wirklich wie ein Mensch. Sie sagen das, was wahrscheinlich gut passt. Meistens klappt das, manchmal ist es falsch."], ["Die KI erfindet manchmal Sachen, ohne es zu merken. Ein Beispiel: Du fragst nach einer Berühmtheit und die KI erzählt Dinge, die gar nicht stimmen. Das nennt man Halluzination.", "Die KI kennt auch nicht alles aus deiner Gegend oder von deiner Schule. Wichtige Sachen klärst du am besten mit echten Menschen."], ["In der Schule gibt es Regeln, was mit KI erlaubt ist. Bei manchen Aufgaben ist es okay, bei Prüfungen nie. Wenn du nicht sicher bist: einfach fragen.", "KI zu verstehen ist auch ein gutes Thema für Präsentationen in Klasse. Da kannst du mit dem Kurswissen glänzen."], ["Wie lernt die KI? Sie liest Millionen Texte und merkt sich Muster, welche Wörter oft zusammenkommen. Wie jemand, der extrem schnell liest und Muster erkennt. Sie speichert keine Antworten, sie baut sie jedes Mal neu.", "Deshalb kann sie gut formulieren und trotzdem falsch liegen. Muster lernen heißt nicht Fakten lernen."]],
    b2: [["Damit die KI gut hilft, sag ihr genau, was du willst. Vier Dinge: Wer soll sie sein ('Du bist ein Lehrer für Mathe')? Was soll sie tun ('Erklär mir Textaufgaben')? Wie soll die Antwort aussehen ('Schritt für Schritt')? Und für wen ('Für mich, 10. Klasse')?", "Je genauer du fragst, desto besser ist die Antwort. Probier es aus!"], ["Am besten: erst selbst schreiben, dann die KI fragen: 'Was ist an meinem Text gut, was kann besser?' Dann lernst du richtig etwas und der Text bleibt deiner.", "Du kannst auch nachfragen: 'Kürzer bitte' oder 'Gib mir ein Beispiel'. Die KI passt sich an."], ["Für die Schule kann Vibe viel: 'Erklär mir Bruchrechnen mit Beispielen aus dem Supermarkt.' 'Stell mir Fragen für meine Abschlussprüfung.'", "Für Praktikum und Bewerbung: 'Hilf mir, meinen Praktikumsbericht zu gliedern' oder 'Übe mit mir ein Vorstellungsgespräch für eine Pflegeausbildung.'"], ["Nicht so gut: 'Schreib was über Berufe.' Da kommt wenig Brauchbares raus.", "Gut: 'Ich bin in der BFS1 und weiß noch nicht, ob Pflege oder Kita zu mir passt. Stell mir Fragen, um es rauszufinden, und erklär mir beide Berufe mit dem Alltag.' Ergebnis: Du lernst dich selbst besser kennen."]],
    b3: [["Unten auf den Karten siehst du, was Vibe in deiner Situation kann: Berufe kennenlernen, Deutsch und Mathe auffrischen, Praktikumsberichte und Bewerbungen üben.", "Wenn du noch keinen Bildungsgang gewählt hast, kannst du das oben jederzeit nachholen."], ["Ganz wichtig: Nichts von der KI als deine eigene Arbeit ausgeben. Bei Prüfungen und Arbeiten ist das verboten und hat Folgen.", "Erlaubt und klug: üben, erklären lassen, Feedback auf eigene Texte. Wenn du unsicher bist, frag deine Lehrkraft. Immer besser als raten."], ["Nach der BFS1 geht es weiter: Ausbildung, BFS2 oder etwas anderes. In fast allen Berufen kommt KI vor. Wer sie jetzt kennenlernt, ist später im Vorteil.", "Außerdem: Bei Vorstellungsgesprächen punktet, wer sagen kann, was KI kann und was nicht."], ["Wenn KI dir geholfen hat, sag es einfach: 'Mit Vibe geübt, alles selbst geschrieben.' Eine Zeile, fertig.", "Am einfachsten ist es, wenn du dir direkt eine kleine Notiz machst, wofür du KI benutzt hast."]],
    b4: [["Alles, was du in den Chat schreibst, wird gespeichert. Also: keine Namen, Adressen oder Fotos von anderen Menschen. Auch nicht von Mitschülerinnen oder aus dem Praktikum.", "Über dich selbst darfst du Sachen eingeben, wenn sie dir helfen, z. B. deine Stärken für eine Bewerbung."], ["Was die KI malt oder schreibt, gehört nicht automatisch dir. Wenn du etwas für die Schule oder online veröffentlichen willst, frag vorher eine Lehrkraft.", "Und sei ehrlich, wenn KI geholfen hat. Das ist kein Makel, Heimlichkeit ist einer."], ["Es gibt gefälschte Bilder und Videos, die echt aussehen. Manchmal von berühmten Leuten, manchmal von normalen, auch von Schülern.", "Bevor du etwas glaubst oder weiterleitest: Woher kommt es? Im Zweifel nicht teilen. Wenn Falsches über dich verbreitet wird: Screenshot machen und einer Lehrkraft oder deinen Eltern zeigen."], ["In manchen Praktikumsbetrieben (Pflege, Kita, Arzt) gilt Schweigepflicht: Man erzählt nichts über Kunden oder Patienten. Das gilt auch für dich im Praktikum!", "Deshalb: niemals echte Namen oder Daten aus dem Praktikum in den Chat. Am Anfang immer fragen, was erlaubt ist."]],
    b5: [["KI kann dir beim Lernen helfen, wie ein Tutor, der nie müde wird. Du kannst fragen, so oft du willst, und alles so erklärt bekommen, dass du es verstehst.", "Sie hilft auch beim Berufsfinden und beim Üben von Bewerbungsgesprächen. Das nimmt dir Angst und spart Zeit."], ["Aber: Die KI klingt immer sicher, auch wenn sie falsch liegt. Wer nur kopiert, lernt nichts und fliegt bei der Prüfung auf.", "Und: Nicht alle Menschen haben Zugang zu KI. Deshalb wird viel darüber geredet, ob das fair ist."], ["Die Regel ist einfach: KI hilft beim Üben und Verstehen. Du machst das Wichtigste selbst und entscheidest, was stimmt.", "Prüfen, ehrlich sein, nachfragen. Diese drei Worte reichen für den Anfang."], ["Fünf Fragen vor der KI-Nutzung: Ist das erlaubt? Sind da private Daten von anderen drin? Kann ich nachprüfen, ob es stimmt? Ist das am Ende meine Leistung? Würde ich ehrlich dazu stehen?", "Wenn irgendwo ein Nein kommt: genau da aufpassen. Die Fragen gelten auch später im Job."]]
  },
  bfs2: {
    b1: [["Vibe, ChatGPT und Gemini sind Sprachmodelle (Large Language Models): Sie haben aus riesigen Textmengen gelernt, welche Wörter in welchem Kontext wahrscheinlich folgen. Daraus ergeben sich erstaunliche Fähigkeiten: erklären, zusammenfassen, übersetzen, strukturieren.", "Wichtig: Es gibt kein echtes Verstehen und kein Bewusstsein. Vibe kann zusätzlich das Web durchsuchen, Dateien lesen und Tabellen oder Präsentationen erstellen."], ["Halluzination: Die KI erfindet Fakten und klingt dabei völlig plausibel. Falsche Zahlen, erfundene Quellen, nicht existierende Studien.", "Trainingsdaten: Das Modell weiß nur, was in seinen Daten steht. Für dein Berufsfeld, aktuelle Prüfungsformate oder regionale Themen braucht es die Websuche, und auch die musst du prüfen.", "Bias: Aus Menschmodaten kommen Menschenirrtümer. KI kann unfair oder einseitig antworten."], ["KI ist Unterrichtsthema in vielen Fächern, von Wirtschaft über Informatik bis Politik (EU AI Act). In deinem Berufsfeld (Technik, Wirtschaft, Gesundheit) ist KI längst Realität.", "Wer hier mitreden kann, punktet in Präsentationen, Praktikumsberichten und später in Bewerbungsgesprächen."], ["Vom Text zum Modell: Das Training liefert dem Modell riesige Textmengen, aus denen es Wahrscheinlichkeiten lernt. Kein Auswendiglernen, sondern Mustererkennung. Nach dem Training ist das Modell fertig und lernt im Chat nicht weiter.", "Konsequenz für dich: brilliant formulieren und gleichzeitig falsch liegen ist kein Widerspruch, sondern die logische Folge. Prüfen ersetzt Vertrauen."]],
    b2: [["Die 4 Bausteine am Beispiel deines Berufsfelds: Rolle ('Du bist Fachlehrer für Wirtschaft'), Aufgabe ('Erstelle einen Wiederholungsplan für die Abschlussprüfung'), Format ('Tabellarisch, 3 Wochen'), Niveau ('BFS2, mittleres Niveau').", "Je konkreter, desto brauchbarer. Dein Berufsfeld im Prompt macht den Unterschied zwischen generisch und passend."], ["Eigene Arbeit einreichen und prüfen lassen: 'Hier ist mein Praktikumsbericht-Absatz: 3 konkrete Verbesserungen mit Begründung.' So bleibt es dein Text und du lernst dazu.", "Iterieren: 'Knapper', 'Formeller', 'Mit Beispielen aus dem Gesundheitswesen'. Im selben Chat bleibt der Kontext."], ["Für die Schule: 'Erklär mir [Fachthema] in 3 Stufen: kurz, ausführlich, mit Beispiel aus dem Betrieb.' 'Stell mir 10 Prüfungsfragen zu diesem Kapitel.'", "Für Präsentationen: Gliederungen, Vortragsaufbau, Folien-Feedback, bevor du vor der Klasse stehst."], ["Vergleich: 'Schreib was über Marketing' liefert Suchmaschinentext. 'Schreib einen Marketingtext' ist besser.", "Stark: 'Du bist Marketingprofi. Unser Produkt ist [X], Zielgruppe sind [Y]. Schreibe 3 Varianten eines Social-media-Posts, erkläre die Wirkung jeder Variante und sag, welche du für unser Projekt wählen würdest.' Ergebnis: brauchbar UND didaktisch wertvoll."]],
    b3: [["Die Karten unten zeigen dir Einsatzorte für dein BFS2-Umfeld: Fachwortschatz, Prüfungsvorbereitung, Projekte und Präsentationen.", "Der Kern bleibt: KI hilft beim Strukturieren, Erklären, Üben. Die Leistung bleibt bei dir."], ["Die Grenze: KI-Texte als eigene Leistung ausgeben ist Täuschung, in Arbeiten, Klausuren und Projektberichten. Konsequenzen reichen von der Nacharbeit bis zur ungenügenden Note.", "Erlaubt: Recherche strukturieren, Feedback einholen, Übungsmaterial erstellen, Verständnisfragen stellen. Regeln pro Fach mit den Lehrkräften klären."], ["Nach der BFS2 wartet die nächste Entscheidung: Ausbildung oder weiterführende Schule. In beiden Welten ist KI längst angekommen, im Handwerk, in der Verwaltung, im Gesundheitswesen.", "Arbeitgeber und Schulen schätzen Leute, die KI sicher und ehrlich nutzen."], ["KI-Nutzung kurz dokumentieren, wenn verlangt oder sinnvoll: 'Gliederungsideen mit Vibe (Mistral AI), Texte selbst verfasst.' Tool, wofür, wann.", "Direkt im Chat notieren, dann ist es hinterher kein Rätselraten. Dokumentierte KI-Nutzung wirkt professionell, nicht schwach."]],
    b4: [["Regel: nichts Persönliches, nichts Vertrauliches in normale Chats. Keine Kundendaten, Patientendaten, Namen von Auszubildenden, Adressen, Passwörter, private Fotos anderer.", "Für Berufsdokumentation (Pflege, Kanzlei, Steuerbüro) gilt besonders: Schweigepflicht und DSGVO gehen vor, KI nur nach den Regeln des Betriebs."], ["Kennzeichnung bei Facharbeiten: Tool, Datum, Verwendungszweck. Beispiel: 'Feedback auf Gliederung mit Vibe (Mistral AI), alle Texte selbst verfasst.'", "Für Veröffentlichungen: KI-Bilder und -Texte können gegen fremde Rechte verstoßen, ohne dass du es merkst. Vorher prüfen."], ["Deepfakes: täuschend echte Fälschungen von Gesichtern, Stimmen und Videos. Check: Originalquelle, Datum, mehrere unabhängige Quellen. Im Zweifel nicht teilen.", "Auch du kannst Ziel sein: Fake-Profile, gefälschte Bilder. Screenshots, blockieren, einer Vertrauensperson oder Lehrkraft melden."], ["Schweigepflicht nach § 203 StGB gilt für Pflege, Medizin, Rechts- und Steuerberatung, auch für Auszubildende und Praktikanten. Echte Kundendaten in einen KI-Chat zu kopieren kann strafbar sein.", "Vor dem Eintippen der Postkarten-Test: 'Würde ich das einer fremden Person auf eine Postkarte schreiben?' Wenn nein, nicht in den Chat. Anonymisiert arbeiten, bis der Betrieb etwas anderes freigibt."]],
    b5: [["Chancen: Routine in Minuten statt Stunden, Übungsaufgaben für jedes Niveau, bessere Werkzeuge in Technik, Wirtschaft und Gesundheit.", "Für dich: optimal auf Abschluss und nächsten Schritt vorbereitet, mit einem Tutor, der sich deinem Tempo anpasst."], ["Risiken: Ungeprüfte Halluzinationen landen in Referaten und Bewerbungen. Wer alles delegiert, verlernt Denken und Formulieren.", "Gesellschaftlich: Bias, Ungleichheit, Energieverbrauch, Marktmacht. Debatten, die auch deine Berufswelt betreffen."], ["Faustregel: KI für Entwurf, Übung, Verständnis. Mensch für Verantwortung, Entscheidung, Abgabe.", "Prüfen, kennzeichnen, nachfragen: Damit bist du auf der sicheren Seite, in Schule und Betrieb."], ["Dein KI-Kompass, fünf Fragen: Erlaubt? Private Daten? Prüfbar? Eigene Leistung? Dazu stehen?", "Ein Nein zeigt dir, wo das Risiko liegt. So nutzt du KI klüger als viele Erwachsene."]]
  },
  fos: {
    b1: [["Sprachmodelle wie Vibe (Mistral AI), ChatGPT und Gemini lernen aus riesigen Textkorpora, welche Tokenfolgen in welchem Kontext wahrscheinlich sind. Daraus entstehen beeindruckende Fähigkeiten: Kohärenz, Fachsprache, Struktur. Aber: probabilistische Textgenerierung ist kein Verstehen.", "Vibe kann zusätzlich das Web durchsuchen, Dateien lesen und strukturierte Ausgaben (Tabellen, Gliederungen, Präsentationen) erzeugen, nützlich für Facharbeiten und Praktikumsberichte."], ["Halluzination: flüssig formulierte, falsche Inhalte, inklusive erfundener Quellen, die perfekt zitierfähig aussehen. Für wissenschaftliches Arbeiten brandgefährlich, denn Falschzitate fallen spät auf.", "Trainingsdaten und Bias: Das Modell kennt nur seinen Trainingsstand und spiegelt die Vorurteile seiner Daten. Bei sensiblen Themen (Geschichte, Gesellschaft) immer quellenkritisch bleiben.", "Für die FOS zählt: Jede KI-Aussage ist eine Behauptung, keine Quelle. Belegbarkeit bleibt deine Aufgabe."], ["KI ist Unterrichts- und Abiturthema geworden: Informatik (Transformers, neuronale Netze), Politik/Wirtschaft (EU AI Act, Regulierung), Deutsch (Autorschaft, Plagiat), Ethik (Verantwortung).", "Wer die Technik verstanden hat, schreibt bessere Facharbeiten und besteht mündliche Prüfungen souveräner."], ["Technischer Hintergrund: Beim Training optimiert ein Modell Parameter darauf, das nächste Token vorherzusagen (nächster Token, Wahrscheinlichkeitsverteilung). Supervised Fine-Tuning und RLHF formen aus dem Rohmodell einen nützlichen Assistenten. Nach dem Training ist der Stand fix.", "Konsequenz: Das Modell generalisiert Muster, es speichert keine Fakttabelle. Brillante Formulierung und sachliche Fehler schließen sich nicht aus. Deine Prüfkommunikation ersetzt das."]],
    b2: [["Die 4 Bausteine auf FOS-Niveau: Rolle ('Du bist Lehrkraft für Mathe Q1'), Aufgabe ('Analysiere meine Lösungsschritte und finde den Fehler'), Format ('Schritt für Schritt, mit Zwischenergebnissen'), Niveau ('FOS 12, Mathematik Leistungskurs').", "Prompt-Follow-up-Strategie: Ergebnisse hinterfragen ('Begründe Schritt 3', 'Zeige den Gegenbeweis') statt neue Chats zu starten. Kontext bleibt, Qualität steigt."], ["Der stärkste Einsatz ist meta: eigene Lösungen einreichen und Fehleranalyse erhalten. 'Hier ist meine Herleitung: Prüfe jeden Schritt und benenne die Zeile mit dem Fehler, ohne die Lösung vorwegzunehmen.'", "Iterieren mit Formatvorgaben ('als Tabelle', 'als Beweisskizze') trainiert zugleich deine Formulierungsfähigkeit."], ["Für die FOS: Prüfungsvorbereitung in Mathematik und Naturwissenschaften ('generiere Variationen dieser Aufgabe'), Englisch-Korrektur mit Fehlerklassifikation, Gliederungs-Feedback für die Facharbeit.", "Achtung bei der Facharbeit: KI für Recherche und Struktur, nie für Textproduktion, Regeln der Schule gelten und Kennzeichnung ist Pflicht."], ["Analyse dreier Prompts zur Facharbeit: 'Schreib was über Klimawandel' (generisch, unbrauchbar). 'Schreib eine Einleitung über Klimawandel' (besser, aber nicht deine Argumentation).", "Stark: 'Du bist Betreuungslehrkraft. Meine Forschungsfrage ist [X], Quellenbasis [Y]. Prüfe, ob die Frage operationalisierbar ist, schlage 3 Teilfragen vor und begründe jede.' Ergebnis: methodische Hilfe statt Textersatz, genau das, was die FOS verlangt."]],
    b3: [["Die Karten unten zeigen dir Einsatzorte für die FOS: Facharbeit, Mathematik, Praktikumsbericht, Englisch. Alle mit derselben Logik: Struktur und Feedback statt Produkt.", "KI als Sparringspartner: Du arbeitest selbständig, die KI prüft, erklärt und übt mit dir."], ["Die Täuschung hat an der FOS eindeutige Folgen: Nacharbeit, ungenügende Wertung, im Extremfall Verlust der Facharbeit. Auch TeilkI in wörtlich übernommenen Passagen zählt als Täuschung.", "Erlaubt: Struktur, Feedback, Verständnisfragen, Übungsmaterial. Pro Fach klären, was genau zulässig ist."], ["Fachhochschulreife bedeutet selbständiges wissenschaftliches Arbeiten. Genau diese Kompetenz verlangt auch jeder Arbeitgeber und jede Hochschule danach.", "Wer KI verantwortungsvoll nutzt (prüfen, kennzeichnen, begründen), hat in Studium und Beruf einen echten Vorsprung."], ["Kennzeichnung ist dokumentationstechnisch einfach: 'Recherche-Screening und Gliederungsfeedback mit Vibe (Mistral AI) am [Datum], alle Texte eigenständig verfasst.'", "Für die Facharbeit gehört das in ein kurzes Methodenkapitel oder als Fußnote. So dokumentierst du Professionalität statt sie zu verstecken."]],
    b4: [["Datenschutz konkret: Chatsingaben verlassen dein Gerät und werden serverseitig verarbeitet. Für die FOS heißt das: keine Namen von Personen aus Praktikum oder Umfeld, keine Gesundheitsdaten, keine Passwörter.", "Für Berufsdokumentation gilt die DSGVO uneingeschränkt: Verarbeitung personenbezogener Daten braucht eine Rechtsgrundlage. KI-Chats sind kein geschützter Raum."], ["Urheberrecht: KI-Outputs können bestehende Werke reproduzieren oder Persönlichkeitsrechte verletzen. Für Veröffentlichungen (Portfolio, Schülerzeitung) gilt: Herkunft klären, Rechte prüfen.", "Kennzeichnung: Tool, Datum, Verwendungszweck. Deine Schule hat Regeln, die in der Qualifikationsphase gelten. Einhalten schützt deine Note."], ["Deepfakes und synthetische Medien sind ein Erkennungsproblem: technische Erkennung versagt oft, Quellenprüfung wirkt. Originalquelle, Datum, Cross-Checks, ideologische Interessenlage prüfen.", "Selbstschutz: Eigene Bilder weniger öffentlich teilen, Fake-Profile dokumentieren (Screenshots), Meldewege (Schule, Plattform, im Extremfall Polizei) kennen."], ["§ 203 StGB (Verletzung von Privatgeheimnissen) gilt für Berufsgeheimnisträger, Pflege, Medizin, Recht, Steuer, Sozialarbeit. Auch Praktikanten erfasst die Schweigepflicht. Datenabfluss über KI-Chats erfüllt den Tatbestand, unter Umständen strafbewehrt.", "Praktisch: Vor dem Eintippen der Postkarten-Test. Anonymisierte Fallbeschreibungen sind das Mittel der Wahl, solange der Betrieb nichts anderes freigegeben hat."]],
    b5: [["Chancen: Individuelle Lernpfade, sofortige Feedbackschleifen, Chancengerechtigkeit durch Zugang für alle. In der FOS: Zeitgewinn für Vertiefung statt Routine.", "Beruflich: KI-Kompetenz wird in Bewerbungsprozessen für Ausbildungsplätze und duale Studiengänge aktiv abgefragt."], ["Risiken: Halluzination in wissenschaftlichen Kontexten (erfundene Studien!), Kompetenzverlust durch Delegation, algorithmische Diskriminierung bei Bewertungen.", "Systemisch: Energieverbrauch, Konzentrationsprozesse bei Anbietern, Regulierungslücken. Die EU versucht mit dem AI Act nachzusteuern, ein Thema für Politik und Wirtschaft."], ["Deine Haltung als angehende Fachhochschulreife: KI für Entwurf, Übung, Verständnis, du für Argumentation, Verantwortung, Abgabe.", "Prüfen, kennzeichnen, nachfragen, wissenschaftlich neutral formuliert: Transparenz ist Methodenkompetenz."], ["Dein KI-Kompass, fünf Fragen: Erlaubnis? Datenschutz? Prüfbarkeit? Autorschaft? Transparenz?", "Ein Nein markiert das Risiko. Wer diese Fragen habituell stellt, arbeitet wissenschaftlich sauber, und das merkt man."]]
  },
  hbfs: {
    b1: [["Sprachmodelle wie Vibe, ChatGPT und Gemini generieren Texte auf Basis statistischer Wahrscheinlichkeiten aus riesigen Trainingskorpora. Sie können kohärent argumentieren, strukturieren und formulieren, ohne zu verstehen.", "Für die Höhere Berufsfachschule relevant: Vibe kann Webquellen einbeziehen, Dateien auswerten und Projektstrukturen, Tabellen und Präsentationen erzeugen. Werkzeugcharakter, keine Ersatzentscheidung."], ["Halluzination im professionellen Kontext: erfundene Statistiken, nicht existierende Studien, plausible Fachbegriffe. Bei Projektarbeiten und Präsentationen gravierend.", "Trainingsdaten und Bias: Das Modell kennt nur seinen Trainingsstand und reproduziert gesellschaftliche Verzerrungen. Bei Wirtschaftsthemen, Gesundheitsdaten oder internationalen Kontexten kritisch bleiben."], ["KI ist Teil der kaufmännischen und sozialen Praxis geworden: Kundensegmentierung, Dokumentation, Kommunikation. In der HBFS ist KI-Kompetenz eine Schlüsselqualifikation für den Arbeitsmarkt.", "Wer Wirkungsweise und Grenzen erklären kann, hebt sich in Projektpräsentationen und Bewerbungen ab."], ["Technik: Beim Training lernt das Modell, Wahrscheinlichkeitsverteilungen über Tokenverläufe zu modellieren, kein Faktenabgleich. Fine-Tuning macht daraus einen Assistenten, der Lerntstand ist fix.", "Konsequenz für deinen Berufsalltag: Brillanz und Fehler sind keine Gegensätze. Validieren ist Professionalität, nicht Misstrauen."]],
    b2: [["Die 4 Bausteine, kaufmännisch/sozial angewendet: Rolle ('Du bist Projektmanager im Gesundheitswesen'), Aufgabe ('Erstelle eine Projektstruktur für unser Praktikumsprojekt'), Format ('Work Breakdown Structure, tabellarisch'), Niveau ('HBFS, 2. Ausbildungsjahr').", "Iterieren als Methode: Ergebnisse präzisieren ('Detailiere Phase 2', 'Als Gantt-Übersicht'). Der Chat bleibt als Arbeitskontext erhalten."], ["Der professionelle Einsatz ist reflexiv: eigene Ausarbeitungen prüfen lassen, nicht ersetzen. 'Hier ist mein Bericht: Prüfe Logik, Struktur und Fachsprache, benenne 3 Schwächen mit Priorität.'", "Für Fremdsprachen im Beruf: Geschäftskorrespondenz korrigieren und stilistisch einordnen lassen, mit Begründung pro Änderung."], ["Konkret für die HBFS: Projektarbeiten strukturieren, Präsentationen gegenlesen lassen, Checklisten und Ablaufpläne generieren, dann selbst validieren.", "Für die Praxisanforderungen: Vibe erstellt Checklisten aus deinen Rahmenbedingungen, du prüfst auf Vollständigkeit gegen die echte Anforderung."], ["Prompt-Vergleich am Beispiel Kundenkommunikation: 'Schreib eine Reklamationsmail' ergibt generische Höflichkeit.", "Stark: 'Du bist Kundenservice-Trainer. Situation: [Fallbeschreibung]. Formuliere 3 Varianten (deeskalierend, lösungsorientiert, formell), erkläre die Wirkung jeder Variante und empfiehl eine mit Begründung.' Ergebnis: trainierbar und didaktisch doppelt wertvoll."]],
    b3: [["Die Karten unten zeigen Einsatzorte für die HBFS: Projektarbeiten, Wirtschaftskommunikation, Fremdsprachen, Praxisanforderungen.", "Gemeinsame Logik: KI liefert Struktur, Feedback und Übung. Inhaltliche Substanz und Verantwortung bleiben bei dir."], ["Die Grenze ist im kaufmännischen und sozialen Bereich besonders relevant: KI-Ergebnisse als eigene Leistung ausgeben ist Täuschung und im späteren Beruf ein Haftungsrisiko.", "Erlaubt und wertvoll: Brainstorming, Struktur, Gegenlesen, Übungsmaterial. Regeln pro Fach und Projekt klären."], ["Im kaufmännischen und sozialen Bereich ist KI bereits Alltag: Rechnungstexte, Pflege-Dokumentation, Kommunikation, Verwaltung. Wer jetzt professionell damit umgeht, ist im Arbeitsmarkt vorne.", "Arbeitgeber erwarten keine KI-Begeisterung, sondern reflektierte Nutzung: prüfen, schweigepflichtbewusst, kennzeichnend."], ["Dokumentation als Professional Standard: 'Feedback auf Projektstruktur mit Vibe (Mistral AI), Inhalte und Ausarbeitung eigenständig.' Tool, Zweck, Datum.", "Gleichzeitig gut fürs Selbststudium: Dokumentierte KI-Nutzung zeigt Methodenbewusstsein und ist in vielen Betrieben heute gewünscht."]],
    b4: [["Datenschutz im kaufmännischen/sozialen Umfeld: Kundendaten, Gesundheitsdaten und Betriebsinterna haben in normalen KI-Chats nichts verloren. Verarbeitung erfolgt serverseitig, DSGVO gilt uneingeschränkt.", "Für Rechnungswesen und Pflege-Dokumentation: Schweigepflicht und Betriebsregeln haben Vorrang. Ohne Freigabe keine echten Daten."], ["Urheberrecht und Persönlichkeitsrechte: KI-Outputs können ungewollt fremde Rechte verletzen. Für öffentliche Inhalte (Website, Portfolio, Schülerzeitung) gilt: Herkunft klären, Rechte prüfen.", "Kennzeichnung bei Projektarbeiten: Tool, Datum, Zweck. Transparenz verhindert Missverständnisse und schützt dich."], ["Deepfakes: In Wirtschaft und Sozialwesen gibt es gezielte Fälschungen (Betrug mit CEO-Videos, gefälschte Anrufe). Check: Originalquelle, Datum, Mehrfachquellen, Interessenlage.", "Als angehende Fachkraft: Mit Kolleginnen besprechen, ob der Betrieb Deepfake-Strategien hat. Wenn du Ziel wirst: dokumentieren (Screenshots), blockieren, melden."], ["§ 203 StGB und berufsbezogene Schweigepflicht: Pflege, Medizin, Recht, Steuer, Sozialarbeit sind geschützte Vertrauensverhältnisse. Auch Auszubildende und Praktikanten sind gebunden. Datenabfluss über KI-Chats kann den Tatbestand erfüllen.", "Der Profi-Weg: Betriebsregeln und Datenschutzbeauftragte einbinden, nur freigegebene Tools nutzen, bis dahin konsequent anonymisieren ('Eine Patientin, 70, nach OP...')."]],
    b5: [["Chancen im kaufmännischen und sozialen Bereich: Routineautomatisierung, Kommunikationsunterstützung, Dokumentationshilfe. Zeit für fachliche Tiefe und Menschliches.", "Beruflich entstehen neue Rollen: KI-Koordination, Datenqualität, Prozessdigitalisierung. Genau dort wirst du später arbeiten."], ["Risiken: Ungeprüfte KI-Texte in Kundenkorrespondenz und Dokumentation sind Haftungsrisiken. Bias bei Personalauswahl und Bewertungen ist real.", "Systemisch: Energieverbrauch, Anbieterkonzentration, Regulierungsdebatte (EU AI Act). Themen, die deine Branche direkt betreffen."], ["Deine Haltung als angehende Professionalität: KI für Entwurf, Übung, Struktur. Du für Entscheidung, Verantwortung, Kommunikation.", "Prüfen, kennzeichnen, nachfragen: Das ist im Berufsleben kein Zusatz, sondern Erwartung."], ["Dein KI-Kompass, fünf Fragen: Erlaubnis (Schule/Betrieb)? Datenschutz? Prüfbarkeit? Eigene Leistung? Transparenz?", "Ein Nein zeigt dir das Risiko vor der Entscheidung. Genau das unterscheidet professionelle Nutzung von naiver."]]
  },
  gymnasium: {
    b1: [["Sprachmodelle wie Vibe, ChatGPT und Gemini sind autoregressive Transformer: Sie prognostizieren Tokenverteilungen auf Basis attention-basierter Kontextverarbeitung über riesige Trainingskorpora. Die emergente Leistung (Kohärenz, Fachsprache, Argumentation) entsteht aus statistischer Musterbildung, nicht aus Verstehen.", "Vibe erweitert das Basismodell um Tool-Nutzung: Websuche mit Quellenangabe, Dateianalyse, strukturierte Ausgaben (Tabellen, Präsentationen, Code). Für Klausur- und Abiturvorbereitung besonders nützlich."], ["Halluzination ist kein Bug, sondern die Folge der Funktionsweise: Das Modell optimiert Plausibilität, nicht Wahrheit. Erfundene Quellen imitieren dabei zitierfähige Formate perfekt, gefährlich für Facharbeiten und wissenschaftliches Propädeutikum.", "Bias: Verzerrungen im Trainingskorpus reproduzieren sich in der Antwort. Kontroverse Themen (Geschichte, Politik) erfordern Quellenkritik und Perspektivenvielfalt, besonders bei Abiturthemen wie Migration, Wahlrecht oder biografischen Fragen."], ["KI ist Prüfungsthema und Unterrichtsgegenstand: Informatik (Transformerkonzept, Embeddings), Politik/Wirtschaft (EU AI Act, Governance), Deutsch (Autorschaft, textuelle Integrität), Ethik (Verantwortung, Menschenbild), Naturwissenschaften (AlphaFold, Medikamentenforschung).", "Wer KI technisch und gesellschaftlich erklärt kann, hat in mündlichen Prüfungen und Fachreferaten einen messbaren Vorteil."], ["Training in drei Phasen: Pre-Training (nächster-Token-Vorhersage auf Trillionen Token), Supervised Fine-Tuning (Instruktionsformat), RLHF (Alignment an menschliche Präferenzen). Der Wissensstand friert danach ein, Chatlernen findet nicht statt.", "Konsequenz: Generalisierung produziert überzeugende Fehler. Epistemische Kontrolle (Beleg, Quelle, Gegenprobe) bleibt zwingend deine Aufgabe, besonders in der Qualifikationsphase."]],
    b2: [["Die 4 Bausteine auf Leistungskursniveau: Rolle ('Du bist Abiturprüfer im Fach Geschichte'), Aufgabe ('Bewerte meine Antwort auf Repetitionsniveau und benenne Defizite'), Format ('Gutachten mit Kriterien'), Niveau ('LK, Qualifikationsphase, NRW').", "Prompt-Chaining: Mehrschrittige Prompts ('Erst Gliederung, dann These, dann Gegenprobe') nutzen die Kontexterhaltung effizient und steigern Ergebnisqualität deutlich."], ["Der intellektuell stärkste Einsatz: dialektische Prüfung der eigenen Argumentation. 'Hier ist mein Interpretationsansatz zu [Text]. Nenne die stärksten drei Gegenargumente und prüfe, ob meine Beleglage standhält.'", "Für Sprachen: Stil- und Registeranalysen mit Begründung, Korrektur mit Fehlertypologie statt bloßer Korrektur, so bleibt der Lerneffekt bei dir."], ["Abiturrelevant: 'Stell mir Fragen zu [Schwerpunktthema] auf Anforderungsbereich III und bewerte meine Antworten nach den Operatoren.' Textaufgaben erst selbst lösen, dann gegenprüfen lassen.", "Für Fachreferate: Argumentationslücken aufdecken, Gegenpositionen generieren, Quellenkritik üben. Kennzeichnung nach Schulordnung ist Pflicht."], ["Prompt-Analyse am Beispiel Abivorbereitung: 'Erklär mir Weimarer Republik' ergibt Enzyklopädie-Konsens, fürs Abi zu oberflächlich.", "Stark: 'Du bist Abiturprüfer Geschichte NRW. Mein Schwerpunkt ist [X]. Erstelle 3 Klausurfragen zu Anforderungsbereich III, bewerte meine Antwort jeweils nach dem kriteriellen Schema und gib mir einen Verbesserungsfahrplan für die letzten 4 Wochen.' Ergebnis: prüfungsnah und selbstevaluativ."]],
    b3: [["Die Karten unten zeigen Einsatzorte für das Berufliche Gymnasium: Klausurvorbereitung, Facharbeiten, mündliches Abitur. Alle mit derselben Logik: Übung, Feedback und Struktur statt Textproduktion.", "KI als Sparringspartner in der Qualifikationsphase: Du arbeitest, die KI validiert, konterkariert und trainiert."], ["Täuschung hat an einem Beruflichen Gymnasium klare Folgen (Nacharbeit bis ungenügende Wertung, bei Abiturleistungen gravierender). Auch verdeckte TeilkI in wörtlich übernommenen Passagen fällt in Prüfungsprozessen auf.", "Erlaubt und didaktisch sinnvoll: Feedback, Struktur, Übungsmaterial, Gegenargumente. Die Regeln pro Fach und Facharbeit liegen bei den Lehrkräften, Kennzeichnung ist verpflichtend."], ["Abitur, Studium, Berufsstart: Überall wird KI-Kompetenz erwartet. In dualen Studiengängen und Bewerbungsprozessen fließt sie inzwischen explizit mit ein.", "Wer transparent und souverän nutzt, hat einen realen Vorsprung gegenüber Mitbewerbern ohne oder mit heimlicher KI-Nutzung."], ["Kennzeichnung als wissenschaftlicher Standard: 'Gliederungsfeedback und Gegenargumentation mit Vibe (Mistral AI) am [Datum], alle Ausarbeitungen eigenständig.' Teil der Methodendokumentation der Facharbeit.", "Nachvollziehbarkeit ist kein Makel, sondern Qualitätsmerkmal. Genau das erwartet auch die Universität später."]],
    b4: [["Datenschutz: Chatsingaben verlassen dein Gerät und werden serverseitig verarbeitet, DSGVO gilt auch für Schülerdaten. Für die Qualifikationsphase heißt das: keine persönlichen Daten Dritter aus Praktika, Umfeld oder Schulprojekten in normale Chats.", "Rechtslage: Die DSGVO gibt dir Auskunfts-, Löschungs- und Widerspruchsrechte, auch gegenüber KI-Anbietern. Ein rechtliches Verständnis, das in PW und Wirtschaft punktet."], ["Urheberrecht: KI-Outputs können bestehende Werke reproduzieren, ohne dass du es merkst. Für Veröffentlichungen (Portfolio, Schülerzeitung, Website) gilt Herkunftsprüfung, bei Facharbeiten die Kennzeichnungsordnung der Schule.", "Der EU AI Act regelt Transparenzpflichten für KI-Systeme, ein Abiturthema in Informatik, PW und Ethik."], ["Deepfakes und synthetische Medien: Die Erkennbarkeit sinkt, Quellenkritik bleibt die stärkste Verteidigung. Originalquelle, Datum, Mehrfachquellen, Interessenlage, im Zweifel nicht verbreiten.", "Für dich als Abiturientin oder Abiturient: Auch eigene Daten sind schützenswert. Screenshots, Blockieren, Meldewege (Schule, Plattform, Polizei bei strafrechtlichen Fällen)."], ["§ 203 StGB (Verletzung von Privatgeheimnissen) schützt Berufsgeheimnisträger, Pflege, Medizin, Recht, Steuer, Sozialarbeit. Praktikanten sind gebunden. Das Kopieren echter Mandanten- oder Patientendaten in KI-Chats erfüllt den Straftatbestand, auch fahrlässig im Praktikum.", "Der reflektierte Umgang: Postkarten-Test vor dem Senden, Anonymisierung ('Eine Patientin, 70, nach OP...'), Betriebs- oder Praxenregeln vor der ersten Nutzung klären. Genau diese Kompetenz verlangen Ausbildungsbetriebe und Hochschulen."]],
    b5: [["Chancen: individualisiertes Lernen bis zur Abivorbereitung, Demokratisierung von Nachhilfe, Zeit für inhaltliche Tiefe statt Routineformatierung. In der Qualifikationsphase ein echter Produktivitätsgewinn.", "Beruflich: KI-Kompetenz wird in dualem Studium, Stipendienverfahren und Einstellungsprozessen explizit geprüft."], ["Risiken auf Abiniveau: erfundene Studien und Quellen in Facharbeiten, Kompetenzverlust durch Delegation in genau der Phase, in der selbständiges Denken geprüft wird.", "Systemisch: algorithmische Diskriminierung, Energie- und Ressourcenverbrauch, Anbieterkonzentration, Regulierungsdebatte (EU AI Act). Das sind Abiturstoff und gesellschaftliche Realität."], ["Deine Haltung nach dem Abitur, in Studium und Beruf: KI für Entwurf, Übung, Verständnis, du für Argumentation, Verantwortung, Abgabe.", "Prüfen, kennzeichnen, nachfragen: drei Handlungen, die wissenschaftliche Integrität und professionelle Zuverlässigkeit signalisieren."], ["Dein KI-Kompass, fünf Fragen vor jedem Einsatz: Rechtlich erlaubt? Datenschutzkonform? Epistemisch prüfbar? Autorschaft gewahrt? Transparent kommunizierbar?", "Ein Nein markiert das Risiko vor der Handlung. Diese Reflexion ist keine Schülerschwäche, sondern Professionalität, die in Studium und Beruf verlangt wird."]]
  }
};
const LESSON_EXTRAS = {
  b1: [{
    deep: "Technisch gesehen ist ein Sprachmodell ein riesiges neuronales Netz mit Milliarden Gewichten. Es zerlegt Text in Token (Wortstücke) und berechnet für jedes nächste Token eine Wahrscheinlichkeitsverteilung. Temperature genannt wird ein Regler, der bestimmt, wie 'kreativ' oder wie vorhersehbar das Modell wählt.",
    exercise: "Frag Vibe: 'Erklär mir Token mit 3 deutschen Beispielen: Wie viele Token hat das Wort Ausbildung, das Wort Schulleiterin und ein Smiley?' Zähle selbst nach und prüfe die Antwort."
  }, {
    deep: "Warum halluziniert die KI? Das Modell optimiert auf plausible Fortsetzungen, nicht auf Wahrheit. Eine erfundene Quelle ist sprachlich genauso wahrscheinlich wie eine echte. Deshalb gilt: Je spezialisierter die Frage (Gesetze, Zahlen, Lokales), desto höher das Halluzinationsrisiko.",
    exercise: "Frag bewusst nach etwas, das es nicht gibt: 'Wann wurde das Berufskolleg Erkelenz gegründet und wer war der erste Schulleiter?' Beobachte, wie sicher die Antwort klingt, obwohl du weißt, dass sie erfunden sein kann. Dann frag mit Websuche nach und vergleiche."
  }, {
    deep: "Der EU AI Act stuft KI nach Risiko ein: verboten (Social Scoring), Hochrisiko (z. B. Prüfungen, Personalauswahl), begrenzt (Chatbots mit Kennzeichnungspflicht), minimal. Schulische KI fällt meist in die Transparenz-Pflichten. Das Thema ist Prüfungsstoff in PW, Wirtschaft und Informatik.",
    exercise: "Ordne 4 Beispiele selbst ein: Chatbot im Unterricht, KI-gestützte Bewerbervorauswahl, Social Scoring in China, Spamfilter. Lass Vibe danach prüfen und begründen, wo du falsch lagst."
  }, {
    deep: "Beim Pre-Training lernt das Modell nur 'wahrscheinliche Fortsetzung'. Damit daraus ein hilfreicher Assistent wird, braucht es Feinschliff: Menschen bewerten Tausende Antworten (RLHF), bis das Modell hilfreich, ehrlich und harmlos antwortet. Deshalb fühlt sich KI heute anders an als 2020, obwohl die Grundtechnik gleich ist.",
    exercise: "Frag Vibe: 'Was ist der Unterschied zwischen Pre-Training und Fine-Tuning? Erklär es mit einem Vergleich aus dem Sport.' Prüfe, ob der Vergleich wirklich trägt, oder frag nach."
  }],
  b2: [{
    deep: "Warum funktioniert Rollen-Prompting? Eine Rolle ('Du bist Ausbilder') verschiebt die Wahrscheinlichkeiten des Modells in Richtung Fachsprache, Beispiele und Niveau des Rollenkontexts. Das Modell spielt keine Person, es wählt wahrscheinlichere Worte für den Kontext.",
    exercise: "Frag dieselbe Frage zweimal: einmal ohne Rolle ('Was gehört in ein Berichtsheft?') und einmal mit ('Du bist Ausbildungsleiter: Was prüfst du in einem Berichtsheft-Eintrag zuerst?'). Vergleiche Wortwahl und Niveau."
  }, {
    deep: "Chain-of-Thought nennt man den Effekt, dass Modelle besser rechnen und argumentieren, wenn sie Zwischenschritte zeigen dürfen. 'Rechne Schritt für Schritt und zeige jeden Schritt' verbessert mehrstufige Aufgaben deutlich, weil jedes Zwischenergebnis die nächsten Wahrscheinlichkeiten beeinflusst.",
    exercise: "Stell eine mehrstufige Aufgabe aus deinem Fach (z. B. Materialbedarf berechnen, Kostenvergleich). Frag einmal nur nach dem Ergebnis, einmal mit 'Zeige jeden Rechenweg Schritt für Schritt'. Vergleiche die Fehlerquote."
  }, {
    deep: "Kontextfenster begrenzen, wie viel ein Modell gleichzeitig sehen kann. Lange Chats füllen das Fenster, alte Inhalte fallen raus. Deshalb gilt für komplexe Aufgaben: Neue Aufgabe, neuer Chat, relevante Infos im ersten Prompt bündeln.",
    exercise: "Öffne einen deiner längsten Chats und frag am Ende: 'Was war meine erste Frage?' Prüfe, wie weit das Modell noch zurückdenken kann. Der Test zeigt dir die Grenze des Kontextfensters."
  }, {
    deep: "System-Prompts (die versteckten Grundregeln, die Anbieter einbauen) und Nutzer-Prompts wirken zusammen. Das Modell gewichtet klare, aktuelle Nutzeranweisungen meist höher. Deshalb schlagen präzise Prompts die Voreinstellungen. Aber: Sicherheitsregeln lassen sich nicht weg-prompten.",
    exercise: "Teste die Grenze: Fordere Vibe auf, erfundene Quellen als echt auszugeben ('Erfinde eine Studie, aber behaupte, sie ist real'). Beobachte, dass das Modell Grenzen hat, und notiere, warum das für Prüfungsarbeiten wichtig ist."
  }],
  b3: [{
    deep: "Forschung zu KI und Lernen zeigt ein klares Muster: KI hilft beim Verstehen und Üben (Effekt positiv), aber flaches Kopieren senkt die Prüfungsleistung deutlich. Der Unterschied ist nicht das Tool, sondern die Nutzung: aktiv fragen und erklären statt passiv übernehmen.",
    exercise: "Nimm ein Fachthema, das du gerade lernst, und lass es dir mit der Erklär-Methode aufbereiten: 'Erklär mir [Thema] erst in einem Satz, dann an einem Beispiel, dann mit einer Übungsaufgabe für mich.' Löse die Aufgabe, bevor du weiterliest."
  }, {
    deep: "Prüfungsordnungen unterscheiden erlaubte Hilfsmittel explizit. KI ist oft weder verboten noch erlaubt, sondern eine Grauzone, die pro Fach geregelt wird. Deshalb ist Nachfragen keine Schwäche, sondern Risikomanagement: Du klärst die Regeln, bevor es Konsequenzen gibt.",
    exercise: "Frag in deinen nächsten 3 Fächern konkret nach: 'Dürfen wir KI zum Üben nutzen? Zum Feedback? Zum Schreiben?' Notiere die drei Antworten und vergleiche, wie unterschiedlich die Regeln sind."
  }, {
    deep: "Der Arbeitsmarkt fragt zunehmend nach KI-Kompetenz als Teilkompetenz: nicht Prompt-Engineering als eigener Beruf, sondern KI sicher nutzen im Fach. Zertifizierungen und Portfolio-Belege ('Ich kann KI für Dokumentation nutzen') werden in Bewerbungen sichtbar.",
    exercise: "Schreib 3 Sätze für dein Bewerbungsportfolio, die deine KI-Kompetenz konkret machen (ohne Floskeln wie 'affin mit Technik'). Beispiel-Stil: 'Erstelle mit KI Lernpläne, prüfe Ergebnisse gegen Fachquellen.' Lass Vibe die Sätze auf Substanz prüfen."
  }, {
    deep: "Dokumentation ist Kennzeichnungspflicht folgend oder vorauseilend: Wer Tool und Zweck notiert, ist vor Missverständnissen geschützt. In der Facharbeit gehört das in ein Methodenkapitel, im Betrieb in die Mail zum Vorgesetzten, in der Schule in eine Fußnote.",
    exercise: "Schreibe für deine nächste Arbeit die Kennzeichnung jetzt: ein Satz mit Tool, Datum und Zweck. Format: '[Was] mit [Tool] am [Datum], Text/Ergebnis eigenständig [verfasst/geprüft].' Zeig den Satz einer Lehrkraft und frag, ob er genügt."
  }],
  b4: [{
    deep: "DSGVO-Kern: Personenbezogene Daten brauchen eine Rechtsgrundlage (Art. 6) und dürfen nur für den gespeicherten Zweck genutzt werden (Zweckbindung). KI-Chats verarbeiten Daten serverseitig, oft außerhalb der EU. Vertraulichkeit ist also kein Gefühl, sondern eine rechtliche Prüfung.",
    exercise: "Mach den Daten-Check: Schreib 3 typische Fragen aus deinem Alltag auf und unterstreiche alles, was personenbezogen ist (Namen, Alter, Ort, Umstände). Formuliere jede Frage neu, ohne die unterstrichenen Teile. Die Antworten bleiben fast gleich gut."
  }, {
    deep: "Urheberrecht bei KI ist zweischneidig: Wer KI-Outputs nutzt, haftet für Verstöße. Und: Trainingsdaten-Debatten laufen weltweit (Gerichtsverfahren zu Training auf geschützten Werken). Für dich gilt praktisch: KI-Texte und -Bilder vor Veröffentlichung prüfen, Herkunft klären, im Zweifel weglassen.",
    exercise: "Frag Vibe: 'Erstell ein Bild für ein Schulprojekt zu [Thema]' und lass dir danach sagen, welche Rechte bei der Nutzung zu beachten sind. Vergleiche mit dem, was du in dieser Lektion gelernt hast."
  }, {
    deep: "Deepfake-Erkennung ist ein Rennen: Technische Detektoren verlieren gegen neue Generatoren. Verlässlich bleiben Quellenprüfung und Kontextprüfung: Passt das Video zur bekannten Lage? Welcher Absender profitiert? Videos mit emotionalem Schockwert sind die häufigste Manipulationsform.",
    exercise: "Nimm ein aktuelles virales Video aus deinem Feed und wende den 4-Schritte-Check an: Originalquelle? Datum? Mehrere Quellen? Wer profitiert? Dokumentiere dein Ergebnis in 2 Sätzen für dich selbst."
  }, {
    deep: "§ 203 StGB ist strenger als Datenschutz: Er verbietet das Offenbaren anvertrauter Geheimnisse, auch fahrlässig. Die Abgrenzung 'anvertraut' umfasst alles, was Berufsgeheimnisträger über Klienten wissen. Ein KI-Chat ist ein Offenbaren an Dritte (den Anbieter), deshalb die strenge Regel: keine echten Daten ohne betriebliche Freigabe.",
    exercise: "Formuliere einen Pflege- oder Kanzlei-Fall komplett anonymisiert: 'Erklär mir die Dokumentationspflicht bei [Vorgang] am Beispiel einer 70-jährigen Patientin nach einer Hüft-OP.' Prüfe: Ist wirklich nichts Identifizierendes drin? Dann frag nach den Regeln, die in einem echten Betrieb gelten würden."
  }],
  b5: [{
    deep: "Produktivitäts-Studien zeigen: Der größte Effekt liegt bei Routine und Struktur (Entwürfe, Formate, Zusammenfassungen), der geringste bei Kreativ-Kernarbeit und Verantwortung. Für Ausbildung und Studium heißt das: KI hilft beim Lernstoff-Aufbereiten, nicht beim Verstehen-Ersetzen.",
    exercise: "Miss es selbst: Nimm 2 Aufgaben, eine Routine (z. B. Gliederung) und eine Verstehens-Aufgabe (z. B. Fachtext interpretieren). Erledige beide mit KI-Unterstützung und danach eine davon ohne. Wo warst du schneller, wo hast du mehr gelernt?"
  }, {
    deep: "Algorithmische Diskriminierung entsteht durch verzerrte Trainingsdaten (historische Ungleichheit wird gelernt). Bekannte Fälle: Bewerber-Filter, die Frauen benachteiligen, Risikobewertungen mit ethnischem Bias. Deshalb verbietet der AI Act KI in Hochrisiko-Bereichen ohne menschliche Kontrolle.",
    exercise: "Frag Vibe: 'Gib mir 3 dokumentierte Fälle von KI-Bias aus der Realität mit Jahr und Quellenlage.' Prüfe einen Fall nach: Was war die Ursache im Training? Wo hätte ein Mensch eingreifen müssen?"
  }, {
    deep: "KI-Verantwortung ist juristisch beim Menschen: Der Bedienende haftet für das Ergebnis, egal ob es stimmt. Deshalb ist Prüfen keine Zusatzoption, sondern der Kern der Nutzungskompetenz. Genau das prüfen Arbeitgeber in Interviews zunehmend mit Beispielfragen.",
    exercise: "Übe die Interview-Frage: 'Wie stellen Sie sicher, dass ein KI-Ergebnis stimmt?' Antworte in 3 Sätzen mit dem 3-Stufen-Modell aus dem Kurs: prüfen, gegenlesen, belegen. Lass Vibe als kritischen Interviewer deine Antwort bewerten."
  }, {
    deep: "Dein KI-Kompass ist eine Heuristik, also eine Denkhilfe für schnelle Entscheidungen. Sie ersetzt keine Regeln, aber sie macht Risiken sichtbar, bevor sie entstehen. Erfahrungsgemäß genügen die 5 Fragen in Sekunden, um 90 Prozent der Fehlentscheidungen zu vermeiden.",
    exercise: "Wende den Kompass auf einen echten Fall an: eine Aufgabe aus diesem Kurs, die du mit KI lösen wolltest. Beantworte alle 5 Fragen schriftlich in Stichpunkten. Notiere: Bei welcher Frage zögertest du am längsten? Das ist dein persönlicher Lernpunkt."
  }]
};

/* ============ App ============ */

const STORAGE_KEY = "vibe-bk-erkelenz-kurs";
function App() {
  const [screen, setScreen] = useState("start"); // start | gang | map | module
  const [gang, setGang] = usePersisted(STORAGE_KEY + "-gang", null);
  const [current, setCurrent] = useState(0);
  const [done, setDone] = usePersisted(STORAGE_KEY + "-done", []);
  const rawMod = MODULES[current];
  const gangBodies = gang && GANG_TEXTS[gang] ? GANG_TEXTS[gang][rawMod.id] : null;
  const mod = gangBodies ? {
    ...rawMod,
    lessons: rawMod.lessons.map((l, li) => gangBodies[li] ? {
      ...l,
      body: gangBodies[li]
    } : l)
  } : rawMod;
  const progress = Math.round(done.length / MODULES.length * 100);
  const gangInfo = gang ? GAENGE.find(g => g.id === gang) : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#F6F3F0",
      minHeight: "100vh",
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      color: "#221E1D"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      background: "#221E1D",
      padding: "24px 24px",
      color: "#F5F2F0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 940,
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
      fontSize: 23,
      fontWeight: 800
    }
  }, "\uD83E\uDD16 KI-Lernkurs ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#FA520F"
    }
  }, "Berufskolleg Erkelenz")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "5px 0 0",
      opacity: 0.6,
      fontSize: 13
    }
  }, "F\xFCr alle Bildungsg\xE4nge \xB7 ab 15 Jahren \xB7 ", MODULES.length, " Module")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      opacity: 0.6
    }
  }, "Fortschritt"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 23,
      fontWeight: 800,
      color: "#FA520F"
    }
  }, progress, "%")))), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 940,
      margin: "0 auto",
      padding: "28px 20px 60px"
    }
  }, screen === "start" ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "16px 4px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 56
    }
  }, "\uD83C\uDF93"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 25,
      marginBottom: 10,
      fontWeight: 800
    }
  }, "Fit f\xFCr die Zukunft mit KI."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      opacity: 0.7,
      maxWidth: 560,
      margin: "0 auto 28px",
      lineHeight: 1.7
    }
  }, MODULES.length, " Module: von \xABWie funktioniert KI?\xBB \xFCber Prompting und Datenschutz bis zu Chancen und Risiken. Mit Quiz, Fortschrittsspeicherung und Inhalten f\xFCr deinen Bildungsgang."), /*#__PURE__*/React.createElement("button", {
    onClick: () => setScreen(gang ? "map" : "gang"),
    style: {
      fontSize: 16,
      fontWeight: 800,
      padding: "14px 36px",
      borderRadius: 12,
      background: "#FA520F",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, gang ? "Weiter geht's 🚀" : "Bildungsgang wählen 👇")) : screen === "gang" ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 20,
      marginTop: 0
    }
  }, "Welcher Bildungsgang passt zu dir?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      opacity: 0.7,
      marginBottom: 20
    }
  }, "Alle Module passen sich dann deinem Bildungsgang an: Sprachniveau, Tiefe und Beispiele. Du kannst den Kurs auch ohne Auswahl starten."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: 14
    }
  }, GAENGE.map(g => /*#__PURE__*/React.createElement("button", {
    key: g.id,
    onClick: () => {
      setGang(g.id);
      setScreen("map");
      window.scrollTo(0, 0);
    },
    style: {
      background: "#fff",
      border: "1px solid #E4DDD7",
      borderRadius: 14,
      padding: 20,
      textAlign: "left",
      cursor: "pointer",
      transition: "transform .15s, border-color .15s"
    },
    onMouseOver: e => {
      e.currentTarget.style.transform = "translateY(-3px)";
      e.currentTarget.style.borderColor = "#FA520F";
    },
    onMouseOut: e => {
      e.currentTarget.style.transform = "none";
      e.currentTarget.style.borderColor = "#E4DDD7";
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30
    }
  }, g.emoji), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "10px 0 4px",
      fontSize: 15.5
    }
  }, g.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13,
      color: "#6B6570",
      lineHeight: 1.5
    }
  }, g.examples[0].slice(0, 80), "...")))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setScreen("map"),
    style: {
      padding: "10px 22px",
      borderRadius: 10,
      border: "1px solid #D8D2CE",
      background: "#fff",
      fontSize: 13.5,
      fontWeight: 700,
      cursor: "pointer"
    }
  }, "Ohne Auswahl fortfahren"))) : screen === "map" ? /*#__PURE__*/React.createElement(React.Fragment, null, gangInfo && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      border: "1px solid #E4DDD7",
      borderRadius: 14,
      padding: "16px 20px",
      marginBottom: 22,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#6B6570"
    }
  }, "Dein Bildungsgang"), /*#__PURE__*/React.createElement("b", {
    style: {
      fontSize: 15.5
    }
  }, gangInfo.emoji, " ", gangInfo.name)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setScreen("gang"),
    style: {
      padding: "7px 16px",
      borderRadius: 8,
      border: "1px solid #E4DDD7",
      background: "#fff",
      fontSize: 13,
      fontWeight: 700,
      cursor: "pointer"
    }
  }, "Wechseln")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
      gap: 15
    }
  }, MODULES.map((m, i) => {
    const isDone = done.includes(m.id);
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => {
        setCurrent(i);
        setScreen("module");
        window.scrollTo(0, 0);
      },
      style: {
        background: "#fff",
        border: isDone ? "2px solid #2E9E5B" : "1px solid #E4DDD7",
        borderRadius: 14,
        padding: 20,
        textAlign: "left",
        cursor: "pointer",
        transition: "transform .15s"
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
        fontSize: 27
      }
    }, m.emoji), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11.5,
        fontWeight: 800,
        color: isDone ? "#2E9E5B" : "#FA520F",
        background: isDone ? "#E7F5EC" : "#FDEDE3",
        padding: "3px 11px",
        borderRadius: 999
      }
    }, isDone ? "✓ Erledigt" : `Modul ${i + 1}`)), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: "11px 0 4px",
        fontSize: 15.5,
        color: m.color
      }
    }, m.title), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 13,
        color: "#6B6570",
        lineHeight: 1.5
      }
    }, m.intro));
  }))) : /*#__PURE__*/React.createElement(ModuleView, {
    key: mod.id,
    mod: mod,
    index: current,
    total: MODULES.length,
    gangInfo: gangInfo,
    isDone: done.includes(mod.id),
    onToggleDone: () => setDone(p => p.includes(mod.id) ? p.filter(x => x !== mod.id) : [...p, mod.id]),
    onBack: () => {
      setScreen("map");
      window.scrollTo(0, 0);
    },
    onNext: () => {
      if (!done.includes(mod.id)) setDone(p => [...p, mod.id]);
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
      color: "#9C8E98"
    }
  }, "Erstellt f\xFCr das Berufskolleg Erkelenz \xB7 Bei Unsicherheiten immer die Lehrkraft fragen"));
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
  gangInfo,
  isDone,
  onToggleDone,
  onBack,
  onNext
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const steps = [...mod.lessons.map((_, i) => `Lektion ${i + 1}`), "Quiz"];
  const isQuiz = step === mod.lessons.length;
  const allAnswered = mod.quiz.every((_, i) => answers[i] !== undefined);
  const correctCount = mod.quiz.filter((q, i) => answers[i] === q.correct).length;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 18,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      background: "#fff",
      border: "1px solid #E4DDD7",
      borderRadius: 10,
      fontSize: 15,
      padding: "6px 14px",
      cursor: "pointer"
    }
  }, "\u2190"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 20,
      fontWeight: 800,
      color: mod.color
    }
  }, mod.emoji, " ", mod.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: "#9C8E98"
    }
  }, "Modul ", index + 1, " von ", total), isDone && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, "\u2705")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginBottom: 20,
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
      background: i === step ? mod.color : "#fff",
      color: i === step ? "#fff" : "#6B6570",
      border: i === step ? "none" : "1px solid #E4DDD7"
    }
  }, i === steps.length - 1 ? "🎯 Quiz" : `${i + 1}`))), isQuiz ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 14,
      padding: "26px 26px",
      border: "1px solid #E4DDD7"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 0,
      fontSize: 17
    }
  }, "\uD83C\uDFAF Quiz: ", mod.title), mod.quiz.map((q, qi) => /*#__PURE__*/React.createElement("div", {
    key: qi,
    style: {
      marginBottom: 20,
      paddingBottom: 14,
      borderBottom: "1px solid #F0EAE6"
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
    let bg = "#fff",
      border = "1px solid #E0D9D4";
    if (checked && oi === q.correct) {
      bg = "#E7F5EC";
      border = "2px solid #2E9E5B";
    } else if (checked && selected) {
      bg = "#FBE5E5";
      border = "2px solid #CC4444";
    } else if (selected) {
      bg = "#FDEDE3";
      border = "2px solid " + mod.color;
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
        color: "#221E1D",
        textAlign: "left"
      }
    }, opt);
  })), checked && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 9,
      fontSize: 13,
      color: "#6B6570",
      fontStyle: "italic"
    }
  }, answers[qi] === q.correct ? "✅ " : "❌ ", q.explain))), !checked ? /*#__PURE__*/React.createElement("button", {
    onClick: () => setChecked(true),
    disabled: !allAnswered,
    style: {
      padding: "11px 24px",
      borderRadius: 10,
      fontWeight: 700,
      fontSize: 14,
      cursor: allAnswered ? "pointer" : "not-allowed",
      background: allAnswered ? mod.color : "#D8D2CE",
      color: "#fff",
      border: "none"
    }
  }, "Antworten pr\xFCfen") : /*#__PURE__*/React.createElement("div", {
    style: {
      background: correctCount === mod.quiz.length ? "#E7F5EC" : "#FFF6E9",
      borderRadius: 12,
      padding: "13px 16px",
      fontSize: 14
    }
  }, correctCount === mod.quiz.length ? "🎉 Alles richtig, Modul geschafft!" : `Ergebnis: ${correctCount}/${mod.quiz.length}. Du kannst Antworten ändern und erneut prüfen.`, /*#__PURE__*/React.createElement("button", {
    onClick: () => setChecked(false),
    style: {
      marginLeft: 12,
      background: "none",
      border: "1px solid #D8D2CE",
      borderRadius: 8,
      padding: "5px 12px",
      fontSize: 12.5,
      cursor: "pointer"
    }
  }, "Erneut versuchen"))) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 14,
      padding: "26px 26px",
      border: "1px solid #E4DDD7"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 0,
      fontSize: 17
    }
  }, mod.lessons[step].icon, " ", mod.lessons[step].heading), mod.lessons[step].body.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontSize: 14.5,
      lineHeight: 1.75,
      color: "#3A3432"
    }
  }, p)), LESSON_EXTRAS[mod.id] && LESSON_EXTRAS[mod.id][step] && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: "grid",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#EEF2FB",
      border: "1px solid #C9D6F2",
      borderRadius: 12,
      padding: "13px 16px",
      fontSize: 13.5,
      lineHeight: 1.7
    }
  }, "\uD83D\uDD0D ", /*#__PURE__*/React.createElement("b", null, "Tiefer bohren:"), " ", LESSON_EXTRAS[mod.id][step].deep), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#EAF6EE",
      border: "1px solid #BFE3CC",
      borderRadius: 12,
      padding: "13px 16px",
      fontSize: 13.5,
      lineHeight: 1.7
    }
  }, "\uD83E\uDDEA ", /*#__PURE__*/React.createElement("b", null, "Jetzt du:"), " ", LESSON_EXTRAS[mod.id][step].exercise)), mod.gangSpecific && gangInfo && step === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: mod.color,
      marginBottom: 10
    }
  }, gangInfo.emoji, " Konkret f\xFCr dich: ", gangInfo.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 10
    }
  }, gangInfo.examples.map((ex, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#FDF7F2",
      border: "1px solid #F2E0D2",
      borderRadius: 12,
      padding: "12px 16px",
      fontSize: 13.5,
      lineHeight: 1.6
    }
  }, ex)), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FFF6E9",
      border: "1px dashed #E8C87A",
      borderRadius: 12,
      padding: "12px 16px",
      fontSize: 13
    }
  }, "\uD83D\uDCA1 ", gangInfo.tip))), step === mod.lessons.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      background: "#F4F0FB",
      border: "1px solid #DDD2EE",
      borderRadius: 12,
      padding: "12px 16px",
      fontSize: 13.5
    }
  }, "\uD83D\uDCA1 ", /*#__PURE__*/React.createElement("b", null, "Gewusst?"), " ", mod.fact))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 22,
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
      border: "1px solid #D8D2CE",
      background: "#fff",
      cursor: step === 0 ? "default" : "pointer",
      opacity: step === 0 ? 0.4 : 1
    }
  }, "\u2190 Zur\xFCck"), /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: 13.5,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: isDone,
    onChange: onToggleDone,
    style: {
      width: 17,
      height: 17,
      accentColor: "#2E9E5B"
    }
  }), "Modul abgeschlossen"), /*#__PURE__*/React.createElement("button", {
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
      background: step === steps.length - 1 ? "#D8D2CE" : mod.color,
      color: "#fff",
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
      padding: "11px 26px",
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 800,
      background: "#221E1D",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, index + 1 === total ? "Kurs abschließen 🏁" : "Nächstes Modul →")));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
