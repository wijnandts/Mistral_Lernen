const {
  useState,
  useEffect
} = React;

/* ============ Kursdaten ============ */

const MODULES = [{
  id: "m1",
  title: "Modul 1: Vibe verstehen",
  icon: "🧭",
  intro: "Was ist Vibe und welche Bereiche gibt es?",
  lessons: [{
    heading: "Was ist Vibe?",
    body: ["Vibe (früher Le Chat) ist der KI-Assistent von Mistral AI. Er läuft im Browser unter chat.mistral.ai, als Desktop-App für macOS und Windows sowie als mobile App für iOS und Android.", "Mit demselben Konto sind alle Chats und Einstellungen auf allen Geräten synchron. Das hier ist Vibe Work: der Modus für Fragen und mehrstufige Aufgaben mit Werkzeugen wie Websuche, Canvas, Dateien und Connectors.", "Hinter Vibe stehen große Sprachmodelle (z. B. die Modellfamilie von Mistral). Man spricht im Alltag einfach vom 'KI-Assistenten', gemeint ist immer: ein Programm, das Sprache versteht, Texte und Code erzeugt und dabei Werkzeuge benutzen kann."]
  }, {
    heading: "Work, Code und Chat",
    body: ["Work: der Alltag-Modus für Fragen, Recherche, Dokumente, Tabellen und Aufgaben mit Werkzeugen.", "Code: der Modus für Softwareprojekte (Desktop-App, CLI, VS-Code-Erweiterung, Vibe Code Web). Einsteiger ohne Installation nutzen Vibe Code Web im Code-Tab.", "Chat ist der Alt-Modus; seine Funktionen sind in Work aufgegangen. Agents heißen jetzt Skills, Memories heißen Knowledge.", "Die Modi greifen auf dieselben Modelle und denselben Kontext zu: Wer in Work fragt, bekommt dieselbe Qualität wie in Chat, nur mit mehr Werkzeugen und Struktur."]
  }, {
    heading: "Die Benutzeroberfläche",
    body: ["Web-Seitenleiste: Neuer Chat, Kontext (Skills, Knowledge, Connectors, Libraries, Anweisungen), Geplant, Projekte und die Chat-Historie.", "Im Eingabefeld: das Plus-Menü (Dateien, Skills, Connectors, Tools, Projekte, Libraries), tippe / oder @ für Skills, das Mikrofon für Diktieren. Suche mit Strg/Cmd+K."]
  }, {
    heading: "Der Werkzeugkasten: Canvas, Suche, Dateien",
    body: ["Canvas: Dokumente, Tabellen, Präsentationen und Code werden als separate, editierbare Artefakte neben dem Chat geöffnet und lassen sich exportieren (je nach Typ als PDF, Word, PowerPoint, Excel oder Markdown).", "Websuche mit Quellenlinks, Bildersuche und das Öffnen eingesendeter Links gehören zum Alltag. Vibe entscheidet selbst, wann eine Suche nötig ist, man kann sie aber auch ausdrücklich verlangen ('Suche aktuelle Zahlen zu...').", "Wichtig für den Einstieg: Niemand muss alles kennen. Natürliche Sprache reicht; die Werkzeuge kommen ins Spiel, wenn man sie braucht. Wer den Werkzeugkasten grob kennt, weiß später, wonach man fragen kann."]
  }],
  tip: "Tipp: Im Chat-Menü (…) findest du Umbenennen, Teilen, Anheften, Archivieren und Verschieben in ein Projekt.",
  quiz: [{
    q: "Wie heißt der ehemalige Agenten-Begriff in Vibe heute?",
    options: ["Workflows", "Skills", "Libraries"],
    correct: 1,
    explain: "Agents wurden zu Skills. Sie werden mit / oder @ aufgerufen."
  }, {
    q: "Wo synchronisieren sich deine Chats über alle Geräte?",
    options: ["Nur in der Desktop-App", "Gar nicht", "Automatisch mit demselben Konto überall"],
    correct: 2,
    explain: "Web, Desktop und Mobile teilen dieselben Chats, ausgenommen temporäre Chats."
  }, {
    q: "Was ist ein Canvas?",
    options: ["Ein separates, editierbares Artefakt neben dem Chat, mit Export in übliche Formate", "Ein Fehlerbildschirm bei Überlastung", "Eine Art verschlüsselter Cloud-Speicher"],
    correct: 0,
    explain: "Canvas = Dokumente, Tabellen, Folien, Code und mehr, direkt bearbeitbar und exportierbar."
  }]
}, {
  id: "m2",
  title: "Modul 2: Alltag mit Vibe Work",
  icon: "💬",
  intro: "Effizient fragen, Dateien nutzen, Ergebnisse festhalten.",
  lessons: [{
    heading: "Gute Prompts schreiben",
    body: ["Je konkreter, desto besser: nenne Ziel, Zielgruppe, Format und Umfang. Beispiel statt: 'Schreib was über Q3' besser: 'Fasse die Umsatzzahlen aus der Datei q3.xlsx in 5 Bullet-Points für die Geschäftsführung zusammen.'", "Vibe reagiert auf Rückfragen: Iteriere im selben Chat, statt alles neu zu formulieren. Bei mehrstufigen Aufgaben einfach den nächsten Schritt bitten.", "Kontext mitgeben zahlt sich aus: relevante Hintergrundinfos, Beispiele für den gewünschten Stil ('so wie dieser Absatz') und die Nennung von Ausnahmen ('ohne rechtliche Bewertung'). Das Modell kann nicht erraten, was du im Kopf hast."]
  }, {
    heading: "Dateien und Dokumente",
    body: ["Über das Plus-Menü oder Drag-and-drop: PDF, Word, PowerPoint, Excel/CSV, Bilder, Text, Code, E-Mails. Video wird nicht unterstützt, aber Audio-Transkripte ja.", "Dokumente, Folien und Tabellen werden im Canvas geöffnet und können dort bearbeitet und exportiert werden (PowerPoint, PDF, Markdown, Excel).", "Große Dateien: Vibe liest auch lange Dokumente und beantwortet Fragen dazu ('Was steht in Kapitel 4 zum Rücktrittsrecht?'). Bei sehr umfangreichen Beständen lohnt sich eine Library (Modul 4)."]
  }, {
    heading: "Websuche und Links",
    body: ["Vibe durchsucht das Web automatisch, wenn es nötig ist, und öffnet eingefügte Links (ohne Logins oder Bezahlschranken).", "Für tiefe Recherche gibt es den Skill /deep-research: er liefert ausführliche, quellengestützte Berichte.", "Quellen prüfen bleibt deine Aufgabe: Bei Zahlen, Zitaten und aktuellen Ereignissen kurz gegen die verlinkte Quelle halten. Modellwissen kann veraltet sein, Suchergebnisse können falsch einordnen."]
  }, {
    heading: "Ergebnisse sichern und weitergeben",
    body: ["Chats bleiben zwar erhalten, aber wichtige Ergebnisse gehören in eigene Dateien. Auf Wunsch wandelt Vibe direkt um: 'Mach daraus einen einseitigen Bericht als Word-Dokument' oder 'Als fertige Mail formulieren'.", "Teilen erstellt eine schreibgeschützte Momentaufnahme für andere. Für gemeinsames Weiterarbeiten exportiert man das Artefakt und verteilt es über die üblichen Kanäle (Drive, SharePoint, Mail-Anhang).", "Projekte helfen beim Aufräumen: Zusammengehörige Chats, Dateien und Ergebnisse zu einem Thema an einem Ort sammeln, statt in der Historie zu graben."]
  }],
  tip: "Tipp: Spracheingabe (Diktieren) über das Mikrofon funktioniert in vielen Sprachen und auf allen Plänen.",
  quiz: [{
    q: "Welches Format wird bei Uploads NICHT unterstützt?",
    options: ["Video", "PDF", "Excel/CSV"],
    correct: 0,
    explain: "Videos gehen nicht. Stattdessen kann man Audio oder ein Transkript hochladen."
  }, {
    q: "Wie startet man eine ausführliche, quellengestützte Recherche?",
    options: ["/deep-research", "Eine neue Tabelle", "Ein temporärer Chat"],
    correct: 0,
    explain: "/deep-research (oder einfach 'ausführliche Recherche') aktiviert den Research-Skill."
  }, {
    q: "Du brauchst ein Protokoll als Word-Datei. Was ist der kürzeste Weg?",
    options: ["Screenshots aus dem Chat zusammenkopieren", "Vibe bitten, den Inhalt als Dokument-Canvas zu erstellen, prüfen und als Word exportieren", "Alles handschriftlich neu tippen"],
    correct: 1,
    explain: "Vom Chat zum editierbaren Canvas zum Export ist der Standardweg. Danach immer gegenlesen."
  }]
}, {
  id: "m3",
  title: "Modul 3: Skills",
  icon: "⚡",
  intro: "Wiederholbare Abläufe als wiederverwendbare Fähigkeiten.",
  lessons: [{
    heading: "Was sind Skills?",
    body: ["Skills sind wiederverwendbare Arbeitsabläufe für Vibe: z. B. 'Erstelle jeden Montag einen Meeting-Report im Firmenlayout' oder 'Prüfe Texte nach unserem Styleguide'.", "Vibe erstellt Skills selbst: Einfach darum bitten ('Erstelle einen Skill, der...') oder über Kontext > Skills > Neuer Skill."]
  }, {
    heading: "Skills verwenden",
    body: ["Im Chat tippe / oder @, um einen Skill auszuwählen. Skills können pro Skill ein- und ausgeschaltet werden.", "Bestehende Abläufe im Chat lassen sich nachträglich in einen Skill verwandeln: 'Mach daraus einen Skill.'"]
  }, {
    heading: "Guter Skill vs. schlechter Skill",
    body: ["Gut: stabiler, wiederholbarer Ablauf mit klarem Ziel, Format und Kontext (z. B. Berichtsformat, Ton, Checklisten).", "Wenig sinnvoll: einmalige Aufgaben oder isolierte Fakten. Dafür reichen normale Chats oder Knowledge."]
  }, {
    heading: "Skills im Team entwickeln und pflegen",
    body: ["Sinnvolle Skills beschreiben, was sie tun, was sie NICHT tun und in welchem Format sie antworten. Je klarer die Grenzen, desto verlässlicher das Ergebnis.", "Fehler im Skill-Output nicht still beheben, sondern den Skill selbst verbessern ('Passe den Skill an: Abschnitt X gehört immer dazu'). So werden Abläufe mit jedem Einsatz besser.", "Im Team empfiehlt sich ein kleiner Skill-Katalog: wenige, gepflegte Skills mit sprechenden Namen (z. B. /wochenbericht) statt vieler halbfertiger Varianten. Wer einen Skill neu baut, schaut zuerst, ob es ihn schon gibt."]
  }],
  tip: "Tipp: Für das Team gemeinsam genutzte Abläufe einmal definieren und als Skill im Kontext bereitstellen.",
  quiz: [{
    q: "Wie ruft man einen Skill im Composer auf?",
    options: ["Mit / oder @", "Mit Strg+S", "Über das Papierkorb-Symbol"],
    correct: 0,
    explain: "/ oder @ öffnet die Skill-Auswahl im Eingabefeld."
  }, {
    q: "Was gehört NICHT als Skill, sondern als normaler Chat?",
    options: ["Ein wöchentlicher Report im festen Format", "Eine einmalige Übersetzung", "Eine wiederholte Datenbereinigung"],
    correct: 1,
    explain: "Einmalige Aufgaben brauchen keinen Skill."
  }, {
    q: "Ein Skill liefert regelmäßig ein Detail falsch. Was ist der beste Hebel?",
    options: ["Jedes Mal manuell korrigieren und nichts ändern", "Den Skill selbst anpassen, damit der Ablauf dauerhaft besser wird", "Den Skill löschen und nie wieder verwenden"],
    correct: 1,
    explain: "Skills sind gelebte Prozesse: Rückmeldung fließt zurück in den Skill, nicht in Einzelchats."
  }]
}, {
  id: "m4",
  title: "Modul 4: Knowledge und Kontext",
  icon: "🧠",
  intro: "Vibe hilft sich dauerhaft merken, was wichtig ist.",
  lessons: [{
    heading: "Knowledge (Gedächtnis)",
    body: ["Knowledge speichert dauerhafte Fakten über mehrere Chats hinweg: 'Merke, dass unsere Reports immer auf Deutsch und im CI-Design sein müssen.'", "Über Kontext > Knowledge sieht und verwaltet man alles Gespeicherte. Abschaltbar unter Einstellungen > Datenschutz."]
  }, {
    heading: "Anweisungen (Custom Instructions)",
    body: ["Unter Kontext > Anweisungen legt man Ton und feste Vorgaben fest, z. B. 'Antworte knapp und sachlich im Du' oder 'Immer mit Quellenlinks belegen.'", "Diese gelten für jeden neuen Chat und ersetzen ständige Wiederholungen im Prompt."]
  }, {
    heading: "Projekte und Libraries",
    body: ["Projekte (Projekte > Neues Projekt) bündeln Chats, Dateien und Anweisungen zu einem Thema, z. B. 'Kampagne Herbst'.", "Libraries (Kontext > Libraries) sind Wissenssammlungen, die per Plus-Menü > Libraries an einen Chat angehängt werden."]
  }, {
    heading: "Was gehört wohin? Eine Entscheidungshilfe",
    body: ["Dauerhaft und persönlich (Vorlieben, Standards, laufende Projekte): Knowledge und Anweisungen. Beispiel: 'Merke: Ich bevorzuge knappe Antworten, du-Form.'", "Dokumentensammlungen, die oft durchsucht werden (Richtlinien, Verträge, Handbücher): Libraries. Beispiel: eine Library 'AGBs 2026' für Fragen zu Vertragsklauseln.", "Ein Thema mit vielen zusammengehörigen Chats und Dateien: ein Projekt. Faustregel: Knowledge = Fakten über mich und meinen Alltag, Library = Dokumente zum Nachschlagen, Projekt = Arbeitsordner für ein Vorhaben.", "Was NICHT hineingehört: sensible Daten (Kundendaten, Gesundheitsdaten, Geschäftsgeheimnisse) gehören in keinen dieser Speicher, siehe Modul 6."]
  }],
  tip: "Tipp: Für Teamstandards (Tonalität, Layouts, Begriffe) lohnt sich eine gemeinsame Library statt viele Einzel-Chats.",
  quiz: [{
    q: "Wie speichert man eine dauerhafte Information in Knowledge?",
    options: ["Einfach sagen: 'Merke, dass...'", "Einen Screenshot hochladen", "Sie muss jede Sitzung neu angelegt werden"],
    correct: 0,
    explain: "'Merke, dass...' speichert den Fakt; sichtbar unter Kontext > Knowledge."
  }, {
    q: "Wofür sind Projekte gedacht?",
    options: ["Zum Archivieren alter Chats", "Zum Bündeln von Chats, Dateien und Anweisungen pro Thema", "Zum Verwalten von API-Keys"],
    correct: 1,
    explain: "Ein Projekt hält alles zu einem Thema zusammen, inklusive eigener Anweisungen."
  }, {
    q: "Wohin gehört eine Sammlung von Firmen-Richtlinien, die oft befragt wird?",
    options: ["In eine Library", "In Knowledge", "In den Chat-Titel"],
    correct: 0,
    explain: "Libraries sind Wissenssammlungen: Dokumente rein, per Plus-Menü an den Chat anhängen."
  }]
}, {
  id: "m5",
  title: "Modul 5: Connectors und Automatisierung",
  icon: "🔌",
  intro: "Vibe mit Gmail, Drive, Notion, Slack und mehr verbinden.",
  lessons: [{
    heading: "Connectors einrichten",
    body: ["Unter Kontext > Connectors > Verbinden verbindet man Gmail, Google Drive, Notion, Slack, GitHub, SharePoint, Outlook, Kalender und mehr. Danach fragt man einfach: 'Suche die E-Mail von gestern zu Thema X.'", "Gibt es keinen fertigen Connector, kann ein eigener MCP-Server über 'Connector hinzufügen > benutzerdefiniert' angebunden werden."]
  }, {
    heading: "Geplante Aufgaben",
    body: ["Vibe plant Aufgaben selbst: 'Jeden Montag um 9 Uhr fasse die neuen Mails zusammen.' Alternativ: Geplant > Neue Aufgabe, von einmalig bis jährlich.", "Voraussetzungen: die verbundenen Connectors müssen die nötigen Rechte haben."]
  }, {
    heading: "Workflows (Studio-Automatisierungen)",
    body: ["Über das Plus-Menü > Workflows erreicht man Automatisierungen, die die Organisation in Studio veröffentlicht hat, z. B. genehmigte Datenpipelines.", "Das ist die Brücke zwischen Vibe und den firmeneigenen Prozessen."]
  }, {
    heading: "MCP: Wenn es keinen fertigen Connector gibt",
    body: ["MCP (Model Context Protocol) ist ein offener Standard, mit dem KI-Assistenten externe Werkzeuge und Datenquellen anbinden. Vereinfacht: ein Stecksystem für Connectors.", "Der Nutzen im Alltag: Interne Systeme (z. B. eigenes CRM, Ticketsystem, Datenbank) lassen Vibe dadurch sicher erreichen, ohne dass jemand Ergebnisse manuell hin- und herkopiert.", "Was man wissen sollte: Jeder selbst angebundene MCP-Server sollte geprüft und mit klaren Rechten ausgestattet sein. Weniger Rechte sind besser; sensible Zugriffe gehören in IT-Verantwortung."]
  }],
  tip: "Tipp: Regelmäßige Zusammenfassungen (Mail-Digest, Wochenbericht) sind der beliebteste Einstieg in geplante Aufgaben.",
  quiz: [{
    q: "Wie verbindet man Slack mit Vibe?",
    options: ["Kontext > Connectors > Verbinden", "Einen Screenshot von Slack hochladen", "Das geht nicht"],
    correct: 0,
    explain: "Connectors werden im Kontext verwaltet und per Chat abgefragt."
  }, {
    q: "Wie erstellt man eine wöchentliche Aufgabe?",
    options: ["Einfach im Chat wünschen: 'jeden Montag um 9...'", "Nur über den API-Schlüssel", "Über den Papierkorb"],
    correct: 0,
    explain: "Vibe legt die Aufgabe direkt an, alternativ über Geplant > Neue Aufgabe."
  }, {
    q: "Was ist MCP im Kontext von Connectors?",
    options: ["Ein neuer Chat-Modus", "Ein offener Standard, um externe Systeme und Werkzeuge an KI-Assistenten anzubinden", "Ein Dateiformat für Präsentationen"],
    correct: 1,
    explain: "MCP = Model Context Protocol, der offene Standard für eigene Connector-Anbindungen."
  }]
}, {
  id: "m6",
  title: "Modul 6: Datenschutz, Pläne und Team-Praxis",
  icon: "🛡️",
  intro: "Woran das Team denken sollte.",
  lessons: [{
    heading: "Datenschutz und Kontrolle",
    body: ["Temporäre Chats werden nicht gespeichert und nicht zum Training verwendet. Nutze sie für sensible Inhalte.", "Unter Einstellungen > Datenschutz verwaltet man den Training-Opt-out und Knowledge an/aus. Enterprise-Organisationen sind standardmäßig vom Training ausgeschlossen."]
  }, {
    heading: "Teilen und Exportieren",
    body: ["Chats teilt man über Teilen bzw. das Chat-Menü (…) als schreibgeschützte Momentaufnahme. Export der eigenen Daten: Einstellungen > Profil > Daten exportieren.", "Canvas-Dateien exportieren als PowerPoint, PDF, Markdown oder Excel, je nach Typ."]
  }, {
    heading: "Team-Praxis: Lernpfad",
    body: ["Woche 1: Grundlagen und Prompts (Module 1-2). Woche 2: Skills und Knowledge für Teamstandards (Module 3-4). Woche 3: Connectors und Automatisierung (Modul 5). Woche 4: Datenschutz und ein gemeinsamer Skill-Katalog.", "Empfehlung: eine gemeinsame Library mit Begriffen, Tonalität und Berichtsformaten, damit jeder im Team konsistente Ergebnisse erhält."]
  }, {
    heading: "Pläne im Überblick",
    body: ["Free: der Einstieg mit den Kernfunktionen und Nutzungslimits im Tages-/Monatsrhythmus, für den privaten Alltag oft ausreichend.", "Pro: deutlich höhere Limits und Komfortfunktionen für Vielnutzer, geeignet, wenn Vibe zum täglichen Werkzeug wird.", "Team und Enterprise: Verwaltung mehrerer Nutzer, Organisation-Einstellungen (z. B. standardmäßig kein Training mit Firmendaten, zentrale Steuerung von Connectors) und Admin-Kontrolle. Pläne und Details ändern sich: aktuelle Infos stehen immer unter mistral.ai und in den App-Einstellungen."]
  }],
  tip: "Tipp: Bei Problemen zuerst neu laden, ab- und wieder anmelden, dann Hilfe über das Kontomenü > Support.",
  quiz: [{
    q: "Was macht ein temporärer Chat?",
    options: ["Wird nicht gespeichert und nicht zum Training genutzt", "Wird automatisch geteilt", "Wird nach 30 Tagen gelöscht"],
    correct: 0,
    explain: "Temporäre Chats sind die richtige Wahl für sensible Inhalte."
  }, {
    q: "Wofür exportiert man Canvas-Präsentationen?",
    options: ["Nur als Screenshot", "Als PowerPoint (.pptx)", "Gar nicht"],
    correct: 1,
    explain: "Präsentationen im Canvas exportieren als PowerPoint-Datei."
  }, {
    q: "Was zeichnet Team-/Enterprise-Pläne gegenüber dem Privatgebrauch aus?",
    options: ["Nur einen dunkleren Hintergrund", "Verwaltung mehrerer Nutzer und Organisations-Einstellungen, z. B. kein Training mit Firmendaten", "Man muss weniger auf Datenschutz achten"],
    correct: 1,
    explain: "Organisations-Features: Nutzerverwaltung, zentrale Steuerung, standardmäßiger Trainingsopt-out. Datenschutzregeln gelten trotzdem."
  }]
}, {
  id: "m7",
  title: "Modul 7: Chancen und Risiken von KI",
  icon: "⚖️",
  intro: "Verantwortbar und sicher mit KI arbeiten.",
  lessons: [{
    heading: "Die Chancen",
    body: ["Produktivität: Routineaufgaben (Zusammenfassen, Formatieren, Recherchieren, Entwürfe) gehen in Minuten statt Stunden.", "Qualität: Vibe prüft Texte, hilft bei Formulierungen, deckt Wissenslücken auf und macht Fachwissen für alle im Team zugänglich.", "Zugang: Sprachbarrieren sinken, komplexe Themen werden verständlich erklärt, und Menschen mit unterschiedlichem Vorwissen kommen schneller zum Ziel."]
  }, {
    heading: "Die Risiken",
    body: ["Fehler und Halluzinationen: KI-Modelle können falsche oder frei erfundene Inhalte sehr überzeugend formulieren. Wichtige Fakten, Zahlen, Zitate und rechtliche Aussagen immer prüfen.", "Vertraulichkeit: Alles, was in den Chat eingegeben wird, verlässt den eigenen Rechner. Keine Kundendaten, Gesundheitsdaten, Geschäftsgeheimnisse oder Passwörter in normale Chats einfügen. Für Sensibles: temporäre Chats, für echt Vertrauliches: gar kein KI-Tool oder nur mit organisatorischer Freigabe.", "Vorurteile und Einseitigkeit: Modelle lernen aus Menschendaten und können Vorurteile oder einseitige Perspektiven reproduzieren. Bei sensiblen Entscheidungen (Personalauswahl, Bewertung von Menschen) nie allein auf KI verlassen.", "Abhängigkeit und Kompetenzverlust: Wer alles delegiert, verlernt das selbständige Denken. KI als Werkzeug nutzen, nicht als Ersatz für eigenes Urteil."]
  }, {
    heading: "Regeln für den sicheren Umgang",
    body: ["Prinzip 'Vertrauen ist gut, Prüfen ist besser': Jedes Ergebnis, das nach außen geht (Kunden, Vorgesetzte, Veröffentlichung), wird von einem Menschen gegengelesen.", "Daten minimieren: Nur das nötigste in den Chat, personenbezogene Daten anonymisieren. Interne Leitlinien und Datenschutzregeln der Organisation haben Vorrang.", "Transparenz: Im Team klären, wann KI eingesetzt wurde, und Ergebnisse kenntlich machen, wo es erwartet wird."]
  }, {
    heading: "KI im Team verantwortlich einführen",
    body: ["Eine kurze Team-Vereinbarung ist der wirksamste Schutz: Was darf in den Chat? Was wird immer geprüft? Wer entscheidet über neue Connectors? Ein paar Zeilen reichen, siehe unten.", "Rollen klären: Jedes Ergebnis hat einen menschlichen Verantwortlichen. 'Die KI hat das geschrieben' ist keine Erklärung, wenn es um Zahlen, Verträge oder Kundenkontakte geht.", "Lernen statt verbieten: Wer KI nutzt, soll sie auch verstehen. Regelmäßig kurz austauschen, was gut klappt und wo es Fehler gab, so entsteht gesundes Vertrauen statt blinder Angst oder blinder Euphorie."]
  }],
  tip: "Tipp: Eine kurze Team-Vereinbarung ('Was darf in den Chat?', 'Was wird immer geprüft?') verhindert die häufigsten Fehler von Anfang an.",
  quiz: [{
    q: "Was ist eine Halluzination bei KI?",
    options: ["Ein technischer Fehler, der den Chat abstürzen lässt", "Ein überzeugend formulierter, aber frei erfundener Inhalt", "Ein Bild, das verschwommen ist"],
    correct: 1,
    explain: "KI kann Nichtwissen sehr überzeugend vortragen. Deshalb: wichtige Fakten immer verifizieren."
  }, {
    q: "Wie gehst du mit einer Tabelle mit Kundendaten um?",
    options: ["Einfach hochladen und verarbeiten lassen", "Nie in normale Chats eingeben, nur anonymisiert oder mit organisatorischer Freigabe", "Vibe fragt schon von selbst nach"],
    correct: 1,
    explain: "Vertrauliche Daten gehören nicht in den Chat. Anonymisieren oder klare Regeln der Organisation einhalten."
  }, {
    q: "Wer ist für ein KI-gestütztes Ergebnis verantwortlich, das an einen Kunden geht?",
    options: ["Der KI-Anbieter", "Niemand, es war ja automatisch", "Der Mensch, der das Ergebnis freigegeben und verwendet hat"],
    correct: 2,
    explain: "Verantwortung lässt sich nicht an ein Werkzeug delegieren. Prüfen und Abgeben bleibt menschlich."
  }]
}];
const LESSON_EXTRAS = {
  m1: [{
    deep: "Vibe basiert auf einem Large Language Model der Mistral-Familie. Solche Modelle bestehen aus Milliarden parametrisierter Gewichte, die beim Training aus Textmuster-Wahrscheinlichkeiten entstanden sind. Fachleute nennen die Arbeitsweise 'nächstes Token vorhersagen': Das Modell berechnet für jedes kommende Wortstück eine Wahrscheinlichkeitsverteilung und wählt daraus aus.",
    exercise: "Frag Vibe: 'Erklär mir in 3 Stufen, wie du eine Antwort erzeugst: erst für Kindergarten, dann für die 8. Klasse, dann für Informatiker.' Vergleiche die drei Antworten: Was bleibt gleich, was ändert sich?"
  }, {
    deep: "Work, Code und Chat sind keine getrennten KI-Modelle, sondern dieselbe Basis mit unterschiedlichem Kontext-Management: Andere Oberflächen, andere Werkzeuge, anderes Speicherverhalten. Das erklärt, warum dieselbe Frage in verschiedenen Modi unterschiedlich gute Antworten liefert.",
    exercise: "Stelle dieselbe Aufgabe ('Strukturiere meine Woche mit 2 Stunden Lernzeit') einmal im Chat und einmal im Work-Modus. Notiere zwei Unterschiede in den Ergebnissen."
  }, {
    deep: "Warum verschwinden alte Chats scheinbar? Konversationen werden als Kontextfenster verwaltet: Das Modell sieht bei jeder Anfrage nur einen begrenzten Ausschnitt. Sehr lange Chats führen dazu, dass frühe Inhalte faktisch 'aus dem Fenster' fallen, ohne dass die Oberfläche das sichtbar macht.",
    exercise: "Starte einen langen Chat und frag nach 15 Nachrichten: 'Was war das allererste Thema unseres Gesprächs?' Prüfe, wie viel Kontext das Modell noch hat. Danach: Fang das Thema in einem neuen Chat kürzer an und vergleiche die Qualität."
  }, {
    deep: "Canvas, Suche und Datei-Upload sind Werkzeug-Aufrufe: Das Modell entscheidet pro Anfrage, ob es ein Tool braucht, formuliert strukturierte Aufrufe (z. B. eine Suchanfrage) und verarbeitet die Rückgabe im Kontext. Deshalb sind tool-gestützte Antworten oft besser belegbar, aber langsamer.",
    exercise: "Lass Vibe zu einem aktuellen Thema recherchieren und verlange: 'Nenne deine Quellen mit Datum.' Prüfe eine der Quellen selbst im Browser: Stimmt die Zusammenfassung?"
  }],
  m2: [{
    deep: "Prompts wirken über drei Hebel: Instruktion (was soll passieren), Kontext (was weiß das Modell schon) und Format (wie soll das Ergebnis aussehen). Forschung zu Prompting zeigt: Struktur schlägt Länge. Ein 3-Zeilen-Prompt mit klarer Rolle schlägt oft einen Absatz Prosa.",
    exercise: "Nimm eine echte E-Mail-Aufgabe. Schreibe erst deinen Spontan-Prompt, dann eine Version mit Rolle+Ziel+Format. Vergleiche beide Ergebnisse Punkt für Punkt: Ton, Länge, Brauchbarkeit."
  }, {
    deep: "Beim Datei-lesen wird der Dokumentinhalt in den Kontext gestellt und in 'Chunks' (Abschnitte) durchsucht bzw. zusammengefasst. Das Modell liest nicht wie ein Mensch linear, sondern gewichtet Abschnitte nach Relevanz für die Frage. Sehr große Dokumente werden gekürzt, Details können verloren gehen.",
    exercise: "Lade ein längeres Dokument hoch (Bericht, Vertrag, Artikel) und frag: 'Liste die 5 wichtigsten Aussagen mit Abschnittsangabe.' Prüfe: Hat das Modell etwas Wichtiges übersehen? Frage danach gezielt nach."
  }, {
    deep: "Websuche bedeutet: Das Modell formuliert Suchanfragen, ruft Ergebnisse ab und verdichtet sie. Die Qualität hängt an der Suchtiefe und daran, ob das Modell Quellen wirklich zitiert oder nur paraphrasiert. Fakten ohne Quellenangabe in suchgestützten Antworten sind ein Warnsignal.",
    exercise: "Frag Vibe nach einer aktuellen Statistik deines Fachgebiets mit Quellenpflicht. Öffne die Quelle: Stimmt die Zahl im Originalkontext, oder wurde sie aus dem Zusammenhang gerissen?"
  }, {
    deep: "Warum verschwinden Arbeitsergebnisse? Chats sind Verläufe, keine Ablage. Export-Funktionen und Canvas-Dateien lösen das: Sie frieren das Ergebnis in einem Format ein, das unabhängig vom Chat weiterlebt. Profis trennen deshalb Prozess (Chat) und Artefakt (Datei).",
    exercise: "Nimm dein bestes Ergebnis aus diesem Modul und lass es als strukturierte Datei ausgeben (Tabelle, Gliederung oder Dokument). Prüfe: Enthält die Datei alles, was der Chat wusste?"
  }],
  m3: [{
    deep: "Skills sind im Kern Prompt-Bibliotheken mit Metadaten: Anweisungen plus Trigger-Beschreibung, die das Modell nutzt, um zu entscheiden wann der Skill greift. Sie funktionieren wie gelernte Routinen, sparen Wiederhol-Prompts und machen Verhalten konsistent über das Team.",
    exercise: "Öffne einen vorhandenen Skill (z. B. aus dem Kurs) und führe dieselbe Aufgabe einmal mit und einmal ohne Skill aus. Notiere: Was macht die Skill-Version konsistenter?"
  }, {
    deep: "Gute Skills folgen dem Prinzip 'Instruktion, Beispiel, Grenze': Sie sagen nicht nur was zu tun ist, sondern liefern ein Referenzbeispiel und definieren, wann der Skill NICHT greift. Schlechte Skills sind vage (mach gutes Marketing) oder zu starr (kollidieren mit Alltagsfragen).",
    exercise: "Schreibe einen Mini-Skill für eine wiederkehrende Aufgabe von dir: 'Erstelle eine Wochenplanung im Format X, berücksichtige Y, frag nach, wenn Z unklar ist.' Teste ihn mit 3 verschiedenen Wochen."
  }, {
    deep: "Skill-Qualität ist empirisch: Die entscheidende Metrik ist Trefferquote und Konsistenz über viele Ausführungen. Deshalb schreiben Profis Skills iterativ: Entwurf, 5 Testfälle, Schwächen notieren, Anweisung schärfen. Ein Skill ist nie 'fertig', sondern gepflegt.",
    exercise: "Teste deinen Skill aus der letzten Übung mit einem bewusst schwierigen Fall (fehlende Angaben, Widersprüche). Wie reagiert der Skill? Schärfe die Anweisung nach."
  }, {
    deep: "Im Team werden Skills zu Wissensinfrastruktur: geteilte, versionierte Anweisungen verhindern, dass jede Person ihr eigenes Prompt-Verhalten aufbaut. Wichtig ist Pflege: Verantwortliche, Änderungshistorie und ein Ablaufdatum für veraltete Skills.",
    exercise: "Entwirf mit Vibe ein Mini-Skill-Regelwerk für dein Team: Wer erstellt, wer prüft, wo abgelegt, wann überprüft? Lass es dir als Checkliste ausgeben."
  }],
  m4: [{
    deep: "Knowledge-Einträge sind strukturierte Fakten, die bei passenden Fragen automatisch mitgeliefert werden. Technisch gesehen erweitern sie den Kontext gezielt um gespeicherte Inhalte. Deshalb wirken sie präziser als lange Chats: gezielte Injektion statt wachsender Verlauf.",
    exercise: "Speichere 3 Fakten über dein Arbeitsumfeld in Knowledge. Frage danach in einem NEUEN Chat etwas, das diese Fakten braucht. Prüfe: Greift das Modell korrekt zu?"
  }, {
    deep: "Custom Instructions verändern das Standardverhalten dauerhaft: Ton, Detailgrad, Sprache, Antwortlänge. Sie werden bei JEDER Anfrage mitgeschickt. Deshalb ist weniger mehr: Zu viele Anweisungen konkurrieren und verwässern sich gegenseitig.",
    exercise: "Setze eine Anweisung (z. B. 'Antworte immer mit Gliederungspunkten und nenne Risiken'). Teste 5 verschiedene Aufgaben: Wann hilft die Anweisung, wann stört sie?"
  }, {
    deep: "Libraries und Projekte ordnen Dokumente thematisch und machen sie durchsuchbar. Statt alles in einen Kontext zu quetschen, wählt das System relevante Ausschnitte aus (Retrieval). Das ist der Kern von RAG: Retrieval-Augmented Generation, die Kombination aus Suche und Sprachmodell.",
    exercise: "Lege ein Projekt an, lade 3 Dokumente hoch und stelle eine Frage, deren Antwort nur in EINEM Dokument steckt. Prüft das Modell die Quelle richtig?"
  }, {
    deep: "Faustregel der Fachleute: Verhalten (wie soll KI antworten) gehört in Anweisungen, Fakten (was ist wahr) in Knowledge, Material (womit arbeitet sie) in Projekte/Libraries, Prozesse (wiederkehrende Abläufe) in Skills. Falsch einsortiertes verschwendet Kontext und Präzision.",
    exercise: "Sortiere diese 4 Dinge: dein Firmen-Wording, dein Kundenstamm, dein Ablauf für Monatsberichte, deine Tonalität. Leg sie in Vibe an und teste jede Kategorie mit einer realen Frage."
  }],
  m5: [{
    deep: "Connectors sind autorisierte Brücken zu externen Systemen: Sie rufen über definierte Schnittstellen Daten ab und schreiben Ergebnisse zurück. Sicherheitsrelevant: Der Connector legt fest, was das Modell sehen darf, nicht der Chat. Berechtigungsdesign ist hier der Kern.",
    exercise: "Öffne die Connector-Übersicht und prüfe: Welche Datenquellen wären für deine Arbeit nützlich? Welchenkleinsten Zugriffsstatus bräuchte jeder (nur lesen vs. schreiben)? Notiere deine Grenze."
  }, {
    deep: "Geplante Aufgaben kombinieren Trigger (Zeit) mit Aktionen (Prompt + Ziel). Qualität entsteht durch die Prompt-Gestaltung: Wiederverwendbare Aufgaben brauchen vollständige Kontexte, weil bei der Ausführung kein Mensch nachfragen kann.",
    exercise: "Erstelle eine Test-Aufgabe: 'Fasse jeden Montag um 9 Uhr die wichtigsten 3 Neuigkeiten aus [Thema] in 5 Sätzen zusammen.' Verwende ein ungefährliches Thema und prüfe die erste Ausführung."
  }, {
    deep: "Workflows ketten Schritte: Auslöser, Bedingungen, Aktionen, Verzweigungen. Der Wert liegt in der Explizitheit: Jeder Schritt ist benannt und prüfbar, im Gegensatz zu impliziten Abläufen im Chat. Kritisch sind Fehlerpfade: Was passiert, wenn eine Suche leer ausfällt?",
    exercise: "Skizziere einen Alltags-Workflow von dir (z. B. Meeting-Protokoll) als Kette: Auslöser → Schritt 1 → Schritt 2 → Ergebnis. Frage dich bei jedem Schritt: Kann er fehlschlagen und was dann?"
  }, {
    deep: "MCP (Model Context Protocol) ist ein offener Standard, mit dem KI-Modelle mit externen Tools und Datenquellen sprechen, ähnlich wie USB für Peripherie. Für Self-Hosted-Szenarien relevant: eigene Server, eigene Kontrolle, eigener Aufwand für Pflege und Sicherheit.",
    exercise: "Prüfe: Gibt es für ein System, das du nutzt, bereits einen fertigen Connector? Falls nicht: Beschreibe Vibe dein Szenario und lass dir bewerten, ob MCP der richtige Weg oder ein fertiger Connector die bessere Wahl wäre."
  }],
  m6: [{
    deep: "Datenschutz bei KI-Chats ist Datenverarbeitung im Sinne der DSGVO: Eingaben verlassen dein Gerät und werden serverseitig verarbeitet. Geschäftsgrundlage ist ein Auftragsverarbeitungs-Verhältnis zwischen Anbieter und Unternehmen. Deshalb gelten auch im Chat die Regeln: Zweckbindung, Datenminimierung, Löschkonzept.",
    exercise: "Mach den Praxis-Test: Schreib 3 typische Arbeitsanfragen auf und markiere, welche personenbezogene oder vertrauliche Daten enthalten wären. Formuliere jede so um, dass sie ohne diese Daten funktioniert."
  }, {
    deep: "Teilen und Export sind Schnittstellen nach außen: Ein geteilter Chat transportiert den Inhalt in andere Kontexte, oft ohne Kennzeichnung. Deshalb gilt: Exportieren nur, was der Empfänger wissen darf und brauchen kann.",
    exercise: "Exportiere einen Chat als Beispiel und prüfe kritisch: Enthält er Daten, die du nicht weitergeben würdest? Was müsstest du schwärzen, bevor du ihn kollegial weiterleitest?"
  }, {
    deep: "Team-Einführung von KI ist Change-Management: Der Engpass ist selten die Technik, sondern Vertrauen und Routine. Effektive Lernpfade sind kurz und anwendungsbezogen: eine Anwendung, ein Anwendungsfall, ein Erfolgserlebnis, dann skalieren.",
    exercise: "Plane deinen persönlichen Lernpfad für das kommende Quartal: 1 Use-Case pro Monat, Messgröße (gesparte Zeit, Qualität), 15 Minuten Wöchentliche Auswertung. Lass den Plan von Vibe als Tabelle strukturieren."
  }, {
    deep: "Pläne unterscheiden sich in Kontextlänge, Werkzeugumfang, Rate-Limits und datenschutzrechtlichen Zusagen (z. B. keine Trainingsnutzung). Für Firmen ist letzteres oft wichtiger als Modellgröße: Der beste Modellwert nützt nichts, wenn die Datenlage es verbietet.",
    exercise: "Vergleiche für deine Situation zwei Stufen (z. B. Free vs. Pro oder Pro vs. Team): Was ändert sich bei Kontext, Tools und Datenschutz? Wo liegt für DEINEN Hauptanwendungsfall der eigentliche Mehrwert?"
  }],
  m7: [{
    deep: "Der eigentliche Produktivitätseffekt von KI liegt nicht im Einzelvorgang, sondern im Flaschenhals-Design: Routine verschwindet, Bewertung und Verantwortung bleiben. Studien zu Assistenzzellen zeigen: Der Zugewinn ist am größten bei gut strukturierten, klaren Aufgaben.",
    exercise: "Führe ein 2-Wochen-Experiment: Miss bei 3 wiederkehrenden Aufgaben Zeit vorher/nachher. Notiere auch die Qualität subjektiv (1-5). Ehrliche Auswertung: Wo lohnt sich KI, wo nicht?"
  }, {
    deep: "Die Risikoforschung kennt drei Kernmechanismen: Automatisierungs-Bias (Menschen folgen KI-Vorschlägen unkritisch), Deskilling (Fähigkeiten verkümmern ohne Übung) und Normalisierung (riskante Nutzung wird zum Standard, bevor Regeln existieren). Alle drei entstehen schleichend, nicht schlagartig.",
    exercise: "Prüfe dich selbst: Nimm eine letzte KI-Antwort und benenne 3 konkrete Punkte, die du überprüft hast und 3, die du blind übernommen hast. Was müsstest du ändern, um die Blind-Fälle zu prüfen?"
  }, {
    deep: "Verantwortliche KI-Nutzung ist strukturiert, nicht moralisch: klare Nutzungsfälle, klare Prüfungen, klare Kennzeichnung. Teams, die KI-Nutzung dokumentieren, verhindern Zuordnungsfehler (was hat wer mit KI gemacht?) und schaffen Vertrauen bei Kundinnen und Vorgesetzten.",
    exercise: "Entwirf 3 Team-Regeln für eure KI-Nutzung: eine für erlaubt ohne Prüfung, eine für erlaubt mit Prüfung, eine für verboten. Lass die Regeln von Vibe auf Lücken prüfen (Was ist nicht abgedeckt?)."
  }, {
    deep: "Erfolgreiche KI-Einführung ist ein Reifeprozess: Einsteigen (Einzelanwendungen), Etablieren (Standards, Skills), Skalieren (Automatisierung, Workflows). Jede Stufe hat eigene Risiken: Einsteigen braucht Mut, Etablieren braucht Disziplin, Skalieren braucht Governance.",
    exercise: "Ordne dein Team ein: Welche Stufe beschreibt euren Status ehrlich? Was wäre der nächste konkrete Schritt? Lass Vibe daraus einen 90-Tage-Fahrplan mit Meilensteinen erstellen."
  }]
};

/* ============ Komponenten ============ */

const COLORS = {
  accent: "#FA520F",
  dark: "#151019",
  card: "#FFFFFF",
  bg: "#FAF7F5",
  muted: "#6B6570"
};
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

/* ============ App ============ */

function App() {
  const [current, setCurrent] = useState(0);
  const [view, setView] = useState("overview"); // overview | module
  const [completed, setCompleted] = usePersisted("vibe-course-completed", []);
  const [quizAnswers, setQuizAnswers] = usePersisted("vibe-course-answers", {});
  const mod = MODULES[current];
  const progress = Math.round(completed.length / MODULES.length * 100);
  const markComplete = () => {
    setCompleted(prev => prev.includes(mod.id) ? prev.filter(x => x !== mod.id) : [...prev, mod.id]);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: COLORS.bg,
      minHeight: "100vh",
      fontFamily: "system-ui, sans-serif",
      color: COLORS.dark
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      background: COLORS.dark,
      color: "#fff",
      padding: "28px 32px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 960,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: 28,
      fontWeight: 800
    }
  }, "\uD83D\uDE80 Vibe Lernkurs"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      opacity: 0.8,
      fontSize: 14
    }
  }, "Interaktiver Team-Kurs: Vibe Work, Skills, Connectors & mehr")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      minWidth: 180
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      opacity: 0.8
    }
  }, "Fortschritt"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 800,
      color: "#FFB190"
    }
  }, progress, "%"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      background: "rgba(255,255,255,0.15)",
      borderRadius: 999,
      height: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${progress}%`,
      background: COLORS.accent,
      height: "100%",
      borderRadius: 999,
      transition: "width .4s"
    }
  })))), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 960,
      margin: "0 auto",
      padding: "32px 24px 64px"
    }
  }, view === "overview" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: COLORS.muted,
      marginBottom: 24
    }
  }, "Sieben Module, jeweils mit Lektionen, Praxis-Tipps und Quiz. Klicke auf ein Modul, um zu starten. Dein Fortschritt wird gespeichert."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: 16
    }
  }, MODULES.map((m, i) => {
    const done = completed.includes(m.id);
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => {
        setCurrent(i);
        setView("module");
        window.scrollTo(0, 0);
      },
      style: {
        background: COLORS.card,
        border: done ? "2px solid #2E9E5B" : "1px solid #E8E2DE",
        borderRadius: 16,
        padding: 20,
        textAlign: "left",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        transition: "transform .15s, box-shadow .15s"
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
        fontSize: 30
      }
    }, m.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: done ? "#2E9E5B" : COLORS.accent,
        background: done ? "#E7F5EC" : "#FDEDE3",
        padding: "3px 10px",
        borderRadius: 999
      }
    }, done ? "✓ Abgeschlossen" : `${m.lessons.length + 1} Schritte`)), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: "12px 0 4px",
        fontSize: 17
      }
    }, m.title), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 13.5,
        color: COLORS.muted
      }
    }, m.intro));
  }))) : /*#__PURE__*/React.createElement(ModuleView, {
    key: mod.id,
    mod: mod,
    index: current,
    total: MODULES.length,
    done: completed.includes(mod.id),
    answers: quizAnswers[mod.id] || {},
    setAnswer: (qi, val) => setQuizAnswers(prev => ({
      ...prev,
      [mod.id]: {
        ...(prev[mod.id] || {}),
        [qi]: val
      }
    })),
    onToggleComplete: markComplete,
    onBack: () => {
      setView("overview");
      window.scrollTo(0, 0);
    },
    onNext: () => {
      if (!completed.includes(mod.id)) markComplete();
      if (current + 1 < MODULES.length) {
        setCurrent(current + 1);
        window.scrollTo(0, 0);
      } else {
        setView("overview");
        window.scrollTo(0, 0);
      }
    }
  })), /*#__PURE__*/React.createElement("footer", {
    style: {
      textAlign: "center",
      padding: "20px",
      fontSize: 12.5,
      color: COLORS.muted
    }
  }, "Docs & Hilfe: docs.mistral.ai \xB7 help.mistral.ai"));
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
  done,
  answers,
  setAnswer,
  onToggleComplete,
  onBack,
  onNext
}) {
  const [step, setStep] = useState(0); // 0..lessons-1 = Lektion, lessons = Quiz
  const [checked, setChecked] = useState(false);
  const steps = [...mod.lessons.map((_, i) => `Lektion ${i + 1}`), "Quiz"];
  const allAnswered = mod.quiz.every((_, i) => answers[i] !== undefined);
  const correctCount = mod.quiz.filter((q, i) => answers[i] === q.correct).length;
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
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: 22
    }
  }, "\u2190"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 22,
      fontWeight: 800
    }
  }, mod.icon, " ", mod.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: COLORS.muted
    }
  }, "Modul ", index + 1, " von ", total)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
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
      padding: "7px 14px",
      borderRadius: 999,
      fontSize: 13.5,
      fontWeight: 600,
      cursor: "pointer",
      border: i === step ? "2px solid " + COLORS.accent : "1px solid #E0D9D4",
      background: i === step ? "#FDEDE3" : "#fff",
      color: i === step ? COLORS.dark : COLORS.muted
    }
  }, s))), step < mod.lessons.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: COLORS.card,
      borderRadius: 16,
      padding: "28px 30px",
      border: "1px solid #E8E2DE",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 0,
      fontSize: 19
    }
  }, mod.lessons[step].heading), mod.lessons[step].body.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontSize: 15,
      lineHeight: 1.65,
      color: "#2B2630"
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
  }, "\uD83E\uDDEA ", /*#__PURE__*/React.createElement("b", null, "Jetzt du:"), " ", LESSON_EXTRAS[mod.id][step].exercise)), step === mod.lessons.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#FFF6E9",
      border: "1px solid #F2D9A6",
      borderRadius: 12,
      padding: "12px 16px",
      fontSize: 13.5
    }
  }, "\uD83D\uDCA1 ", mod.tip)) : /*#__PURE__*/React.createElement("div", {
    style: {
      background: COLORS.card,
      borderRadius: 16,
      padding: "28px 30px",
      border: "1px solid #E8E2DE",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 0,
      fontSize: 19
    }
  }, "\uD83D\uDCDD Quiz: ", mod.title), mod.quiz.map((q, qi) => /*#__PURE__*/React.createElement("div", {
    key: qi,
    style: {
      marginBottom: 24,
      paddingBottom: 18,
      borderBottom: "1px solid #F0EAE6"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontWeight: 700,
      fontSize: 15
    }
  }, qi + 1, ". ", q.q), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, shuffledOrder(q.options.length, mod.id + "-" + qi).map(oi => {
    const opt = q.options[oi];
    const selected = answers[qi] === oi;
    let bg = "#fff",
      border = "1px solid #E0D9D4";
    if (checked && oi === q.correct) {
      bg = "#E7F5EC";
      border = "2px solid #2E9E5B";
    } else if (checked && selected && oi !== q.correct) {
      bg = "#FBE5E5";
      border = "2px solid #CC4444";
    } else if (selected) {
      bg = "#FDEDE3";
      border = "2px solid " + COLORS.accent;
    }
    return /*#__PURE__*/React.createElement("button", {
      key: oi,
      onClick: () => {
        if (!checked) setAnswer(qi, oi);
      },
      style: {
        padding: "9px 16px",
        borderRadius: 10,
        fontSize: 14,
        cursor: checked ? "default" : "pointer",
        background: bg,
        border,
        color: COLORS.dark,
        fontWeight: 500
      }
    }, opt);
  })), checked && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 10,
      fontSize: 13.5,
      color: COLORS.muted,
      fontStyle: "italic"
    }
  }, answers[qi] === q.correct ? "✅ Richtig! " : "❌ Leider falsch. ", q.explain))), !checked ? /*#__PURE__*/React.createElement("button", {
    onClick: () => setChecked(true),
    disabled: !allAnswered,
    style: {
      padding: "11px 22px",
      borderRadius: 10,
      fontWeight: 700,
      fontSize: 14.5,
      cursor: allAnswered ? "pointer" : "not-allowed",
      background: allAnswered ? COLORS.accent : "#D8D2CE",
      color: "#fff",
      border: "none"
    }
  }, "Antworten pr\xFCfen") : /*#__PURE__*/React.createElement("div", {
    style: {
      background: correctCount === mod.quiz.length ? "#E7F5EC" : "#FFF6E9",
      borderRadius: 12,
      padding: "14px 18px",
      fontSize: 14.5
    }
  }, correctCount === mod.quiz.length ? `🎉 Alles richtig: ${correctCount}/${mod.quiz.length}. Modul geschafft!` : `Ergebnis: ${correctCount}/${mod.quiz.length}. Du kannst die Antworten ändern und erneut prüfen.`, /*#__PURE__*/React.createElement("button", {
    onClick: () => setChecked(false),
    style: {
      marginLeft: 12,
      background: "none",
      border: "1px solid #C9C2BD",
      borderRadius: 8,
      padding: "5px 12px",
      fontSize: 13,
      cursor: "pointer"
    }
  }, "Erneut versuchen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 24,
      flexWrap: "wrap",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setStep(Math.max(0, step - 1));
      setChecked(false);
    },
    disabled: step === 0,
    style: {
      padding: "10px 18px",
      borderRadius: 10,
      fontSize: 14,
      cursor: step === 0 ? "default" : "pointer",
      border: "1px solid #D8D2CE",
      background: "#fff",
      opacity: step === 0 ? 0.4 : 1
    }
  }, "Zur\xFCck"), /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: 14,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: done,
    onChange: onToggleComplete,
    style: {
      width: 18,
      height: 18,
      accentColor: "#2E9E5B"
    }
  }), "Modul als abgeschlossen markieren"), /*#__PURE__*/React.createElement("button", {
    onClick: onNext,
    disabled: step < steps.length - 1,
    style: {
      padding: "11px 22px",
      borderRadius: 10,
      fontWeight: 700,
      fontSize: 14.5,
      background: step < steps.length - 1 ? "#D8D2CE" : COLORS.accent,
      color: "#fff",
      border: "none",
      cursor: step < steps.length - 1 ? "default" : "pointer"
    }
  }, index + 1 === total ? "Kurs beenden" : "Nächstes Modul →")));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
