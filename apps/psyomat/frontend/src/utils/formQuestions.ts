export const fromQuestions = () => {
  const formQuestionsOptions = [
    { name: "stimme ich nicht zu", value: "starke Ablehnung", score: 1 },
    { name: "stimme ich eher nicht zu", value: "Ablehnung", score: 2 },
    { name: "neutral", value: "neutral", score: 3 },
    { name: "stimme ich eher zu", value: "Zustimmung", score: 4 },
    {
      name: "stimme ich voll und ganz zu",
      value: "starke Zustimmung",
      score: 5,
    },
  ];

  const personalityitemsQuestions = [
    {
      id: 1,
      question:
        "Menschen sind sich selbst steuernde und planvoll handelnde Individuuen.",
    },
    {
      id: 2,
      question:
        "Patient:innen sollen in die Lage versetzt werden, ihr soziales Umfeld selbst zu beeinflussen.",
    },
    {
      id: 3,
      question:
        "Therapeutische Ziele werden von Patient:innen und Psychotherapeut:innen gemeinsam erarbeitet.",
    },
    {
      id: 4,
      question:
        "Patient:innen bedürfen einer Behandlung, um dysfunktionales Erleben und Verhalten zu erkennen und zu verändern.",
    },
    {
      id: 5,
      question:
        "Patient:innen können durch therapierelevante Diagnosen beschrieben werden.",
    },
    {
      id: 6,
      question:
        "Therapie muss Patient:innen in ihrer Problemlösekompetenz stärken.",
    },
    {
      id: 7,
      question:
        "Psychotherapie fokussiert Psychoedukation und Hilfe zur Selbsthilfe zur Bewältigung psychischer Störungen.",
    },
    {
      id: 8,
      question:
        "Meine Aufgabe ist es zu neuem Verhalten zu motivieren und funktionales Verhalten zu verstärken.",
    },
    {
      id: 9,
      question:
        "Eine Therapie muss sich auf ein hypothetisches Bedingungsmodell stützen.",
    },
    {
      id: 10,
      question:
        "Therapie dient der Umstrukturierung negativer Gedanken und dem Umlernen maladaptiven Verhaltens von Patient:innen.",
    },
    {
      id: 11,
      question:
        "Psychische Störungen entstehen auf Basis biologischer Anlagen durch dysfunktionales Verhalten als Reaktion auf äußere oder innere Reize.",
    },
    {
      id: 12,
      question:
        "Genetische Anlagen und biographische Schlüsselerlebnisse, wie soziale Traumata, Verluste oder Lernerfahrungen sind für psychische Störungen ursächlich.",
    },
    {
      id: 13,
      question:
        "Symptome sind Ausdruck fehlender Lernerfahrungen, maladaptiver Anpassung oder eines mangelnden Skillsets.",
    },
    {
      id: 14,
      question:
        "Ohne eine psychische ICD-10 Diagnose kann ich nicht therapeutisch arbeiten.",
    },
    {
      id: 15,
      question:
        "Psychische Symptome sind Anzeichen einer zu behandelnden krankheitswertigen Störung.",
    },
    {
      id: 16,
      question: "Therapeut:innen müssen Patient:innen als Modell dienen.",
    },
    {
      id: 17,
      question:
        "Therapeut:innen sollten das therapeutische Geschehen strukturieren, Hypothesen aufstellen und eine Problemanalyse durchführen.",
    },
    {
      id: 18,
      question:
        "Therapeut:innen sollten therapeutische Techniken auswählen und zielgerichtetes funktionales Verhalten konsequent verstärken.",
    },
    {
      id: 19,
      question:
        "Die Therapeut:in ist Expert:in für die psychotherapeutische Behandlung.",
    },
    {
      id: 20,
      question:
        "Die Therapeut:in sollte einem zu Beginn der Therapie vereinbarten Behandlungsplan folgen.",
    },
    {
      id: 21,
      question:
        "Menschen konstruieren sich ihre eigene Wirklichkeit und sind bestrebt für sich selbst gute Lösungen zu finden.",
    },
    {
      id: 22,
      question:
        "Relevante Bezugspersonen sollten in die Behandlung miteinbezogen werden.",
    },
    {
      id: 23,
      question:
        "Therapeutische Ziele orientieren sich fast ausschließlich an Aufträgen und Wünschen der Klient:in.",
    },
    {
      id: 24,
      question:
        "Patient:innen sind ihre eigenen Expert:innen, die selbst entscheiden können für welche Probleme sie welche Lösung verfolgen möchten.",
    },
    {
      id: 25,
      question:
        "Psychische Symptome liegen nicht allein in der Verantwortung der Indexpatient:in, sondern werden vom System mit erzeugt und aufrechterhalten.",
    },
    {
      id: 26,
      question:
        "Therapie zielt darauf ab zwischenmenschliche Interaktions- und Kommunikationsmuster zu verändern.",
    },
    {
      id: 27,
      question:
        "Psychotherapie sollte die Wahlmöglichkeiten von Patient:innen erweitern.",
    },
    {
      id: 28,
      question:
        "Meine Aufgabe ist es mit Klient:innen alternative Fühl-, Denk- und Verhaltensmuster zu erarbeiten.",
    },
    {
      id: 29,
      question:
        "In der Therapie geht es nicht um Probleme oder Diagnosen, sondern um eigene Ressourcen, Potentiale und Lösungsmöglichkeiten.",
    },
    {
      id: 30,
      question:
        "Psychotherapie sollte integrativ sein und Methoden und Techniken vieler Schulen integrieren.",
    },
    {
      id: 31,
      question:
        "Psychische Störungen resultieren primär aus Störungen des sozialen Systems und damit von problembehafteter Interaktion und Kommunikation.",
    },
    {
      id: 32,
      question:
        "Bei psychischen Störungen sollten transgenerationale Faktoren und die Familiengeschichte mitbedacht werden.",
    },
    {
      id: 33,
      question:
        "Symptome können für sich auch als Lösungsversuche einer schwierigen Problematik verstanden werden.",
    },
    {
      id: 34,
      question:
        "Ich bin vorsichtig mit Diagnosen, da sie defizitäre Beschreibungen angeblich normativen Verhaltens beeinhalten.",
    },
    {
      id: 35,
      question:
        "Schwieriges psychisches Erleben und Verhalten muss nicht immer Ausdruck von Störung und Krankheit sein.",
    },

    {
      id: 36,
      question:
        "Therapeut:innen sind prozessuale Begleiter:innen, die bei der Suche nach alternativen Lösungen helfen.",
    },
    {
      id: 37,
      question:
        "Therapeut:innen leiten Klient:innen an problematische Muster zu erkennen, zu unterbrechen und für sich entsprechende Alternativen zu finden.",
    },
    {
      id: 38,
      question:
        "Therapeut:innen sollten gegenüber von Klient:innen gewählten Problemerklärungen und Lösungen neutral sein.",
    },
    {
      id: 39,
      question:
        "Die Therapeut:in ist prozessuale Begleiter:in, die allen Systemteilnehmer:innen gleichermaßen verpflichtet ist.",
    },
    {
      id: 40,
      question:
        "Die Therapeut:in sollte für die therapeutischen Sitzungen Flexibilität, in Bezug auf die, von Klient:innen, gewählten Ziele mitbringen.",
    },
    {
      id: 41,
      question:
        "Menschen können sich mehrheitlich nicht selbst erschließen oder ihr Handeln rational erklären.",
    },
    {
      id: 42,
      question:
        "Im Vordergrund der Therapie steht die Behandlung der Problematik einer kranken Patient:in.",
    },
    {
      id: 43,
      question:
        "Zu Beginn einer Therapie wissen Patient:innen häufig nicht welche therapeutischen Ziele im Vordergrund stehen.",
    },
    {
      id: 44,
      question:
        "Patient:innen sind sich der Hintergründe ihrer psychischen Probleme in der Regel nicht bewusst und können daher nur begrenzt darüber Auskunft geben.",
    },
    {
      id: 45,
      question:
        "Psychische Symptome sind Ausdruck der Überforderung in der Bewältigung eigener innerer Konflikte.",
    },
    {
      id: 46,
      question:
        "Therapie muss Patient:innen unbewusste Konflikte, Motive und strukturelle Defizite bewusst machen.",
    },
    {
      id: 47,
      question:
        "Psychotherapie sollte Selbsterkenntnis fördern und neue Beziehungserfahrungen ermöglichen.",
    },
    {
      id: 48,
      question:
        "Meine Aufgabe ist es die Probleme von Patient:innen zu deuten und Ihnen dadurch Einsicht in teils Unbewusstes zu ermöglichen.",
    },
    {
      id: 49,
      question:
        "Psychotherapie muss am Individuum, seinen Konflikten und seinen psychischen Funktionen orientiert sein.",
    },
    {
      id: 50,
      question:
        "Therapie sollte Patient:innen von Therapeut:innen erkannte Interpretationen für die Hintergründe ihrer Problematik anbieten.",
    },
    {
      id: 51,
      question:
        "Psychische Störungen beruhen auf unbewussten inneren Konflikten, die aktuell wirksam sind und meist in der frühen Kindheit entstanden sind.",
    },
    {
      id: 52,
      question:
        "Frühkindliche Beziehungs- und Bindungserfahrungen und die Familienatmosphäre sind prägend für Menschen.",
    },
    {
      id: 53,
      question:
        "Symptome entstehen weil Patient:innen unerwünschte Impulse, Bedürfnisse und Fantasien abwehren.",
    },
    {
      id: 54,
      question:
        "Psychische Diagnosen geben keine Informationen über zu bewältigende Konflikte oder die Struktur der Patient:in.",
    },
    {
      id: 55,
      question:
        "Psychische Symptome sind Hinweis auf eine in der Patient:in tief verwurzelte Störung.",
    },
    {
      id: 56,
      question:
        "Therapeut:innen sollten eigene Anteile aus der Therapie heraushalten und Patient:innen ihr Erleben und Verhalten spiegeln.",
    },
    {
      id: 57,
      question:
        "Therapeut:innen sind in der Lage, das Innenleben von Patient:innen zu verstehen und zu analysieren.",
    },
    {
      id: 58,
      question:
        "Therapeut:innen sollen Patient:innen dabei helfen über Hintergründe und Auslöser von Beschwerden bewusst zu werden.",
    },
    {
      id: 59,
      question:
        "Die Therapeut:in ist Übersetzer:in für das schwer verbalisierbare Innenleben von Patient:innen.",
    },
    {
      id: 60,
      question:
        "Die Therapeut:in sollte sich auf das von der Patient:in frei eingebrachte Thema einstellen.",
    },
  ];

  const personallyCheckQuestions = [
    {
      id: 1,
      question:
        "Wenn ich von einer Person, die ich nicht mag, etwas will, verhalte ich mich dieser Person gegenüber sehr nett um es zu bekommen.",
    },
    {
      id: 2,
      question:
        "Ich hätte Angst, wenn ich bei schlechten Wetterbedingungen verreisen müsste.",
    },
    {
      id: 3,
      question: "Im Allgemeinen bin ich mit mir ziemlich zufrieden.",
    },
    {
      id: 4,
      question:
        "Ich habe selten Wut im Bauch, nicht mal gegen Leute, die mich sehr ungerecht behandelt haben.",
    },
    {
      id: 5,
      question:
        "Ich mag es, meine Sachen an ihrem richtigen Platz aufzubewahren.",
    },
    {
      id: 6,
      question:
        "Der Besuch einer Kunstausstellung würde mich ziemlich langweilen.",
    },
    {
      id: 7,
      question:
        "Wenn ich wüsste, dass ich niemals erwischt werde, wäre ich bereit, eine Million zu stehlen.",
    },
    {
      id: 8,
      question:
        "Ich kann manchmal nichts dagegen machen, dass ich mir über kleine Dinge Sorgen mache.",
    },
    {
      id: 9,
      question:
        "Ich hätte Angst, wenn ich bei schlechten Wetterbedingungen verreisen müsste.",
    },
    {
      id: 10,
      question:
        "Ich mache, wenn überhaupt, nur selten kritische Bemerkungen über andere.",
    },
    {
      id: 11,
      question: "Wenn ich arbeite, setze ich mir oft ehrgeizige Ziele",
    },
    {
      id: 12,
      question:
        "Ich bin daran interessiert, etwas über die Geschichte und Politik anderer Länder zu lernen.",
    },
    {
      id: 13,
      question:
        "Einen hohen sozialen Status zu haben ist nicht sehr wichtig für mich.",
    },
    {
      id: 14,
      question:
        "Ich verlasse mich stark auf andere Leute, wenn ich deprimiert bin.",
    },
    {
      id: 15,
      question:
        "Ich genieße es, mich mit anderen zu unterhalten, auch wenn es nichts Wichtiges zu erörtern gibt.",
    },
    {
      id: 16,
      question: "Andere sagen mir manchmal, dass ich zu dickköpfig bin.",
    },
    {
      id: 17,
      question:
        "Oft kontrolliere ich meine Arbeit mehrfach, um alle Fehler zu finden.",
    },
    {
      id: 18,
      question:
        "Ich ziehe es vor, Dinge so zu tun, wie ich sie schon immer getan habe, anstatt meine Zeit mit der Suche nach einem neuen Weg zu verschwenden.",
    },
    {
      id: 19,
      question:
        "Ich verdiene mehr Einfluss und Macht als die meisten anderen Leute.",
    },
    {
      id: 20,
      question: "Ich könnte weinen, wenn ich andere Personen sehe, die weinen.",
    },
    {
      id: 21,
      question:
        "Ich neige dazu, weniger Energie zu haben als die meisten anderen Leute.",
    },
    {
      id: 22,
      question: "Es braucht nicht viel, um mich ärgerlich zu machen.",
    },
    {
      id: 23,
      question: "Es braucht nicht viel, um mich ärgerlich zu machen.",
    },
    {
      id: 24,
      question:
        "Ich mag es, Meinungen zu hören, die anders sind als die der meisten Leute.",
    },
    {
      id: 25,
      question:
        "Ich finde überhaupt nichts Verwerfliches daran, Schmeicheleien einzusetzen, um im Leben weiterzukommen.",
    },
    {
      id: 26,
      question:
        "Wenn es um körperliche Schmerzen geht, bin ich eine harte Person.",
    },
    {
      id: 27,
      question:
        "Ich bin der Meinung, dass ich manche sympathischen Eigenschaften besitze.",
    },
    {
      id: 28,
      question:
        "Wenn jemand, der mir gegenüber unhöflich war, auf einmal nett wird, bleibe ich dieser Person gegenüber noch längere Zeit misstrauisch.",
    },
    {
      id: 29,
      question: "Ich putze mein Büro oder zuhause ziemlich oft.",
    },
    {
      id: 30,
      question:
        "Ich neige mehr als andere Leute dazu, die Schönheit der Natur zu schätzen.",
    },
    {
      id: 31,
      question:
        "Ich würde eine Person nicht betrügen, auch wenn diese ein echter Trottel wäre.",
    },
    {
      id: 32,
      question:
        "Ich liege oft wach im Bett und mache mir um irgendetwas Sorgen.",
    },
    {
      id: 33,
      question: "Bei Gruppentreffen sage ich nur selten meine Meinung.",
    },
    {
      id: 34,
      question: "Ich bin eine sanftmütige und nachsichtige Person.",
    },
    {
      id: 35,
      question:
        "Ich treibe mich oft selbst sehr stark an, wenn ich versuche, ein Ziel zu erreichen.",
    },
    {
      id: 36,
      question: "Ich finde Natur-Dokumentationen im Fernsehen sehr langweilig.",
    },
    {
      id: 37,
      question: "Viel Geld zu haben ist nicht besonders wichtig für mich.",
    },
    {
      id: 38,
      question:
        "Ohne die emotionale Unterstützung anderer Leute fühle ich mich manchmal hilflos.",
    },
    {
      id: 39,
      question: "Ich vermeide es, mit anderen Leuten Small Talk zu halten.",
    },
    {
      id: 40,
      question:
        "Ich kooperiere oft mit anderen Leuten, selbst wenn ich mit ihnen nicht übereinstimme.",
    },
    {
      id: 41,
      question:
        "Wenn ich an irgendetwas arbeite, beachte ich kleine Details nicht allzu sehr.",
    },
    {
      id: 42,
      question:
        "Ich wünsche mir einen Beruf, der Routine verlangt, anstatt einen, der Kreativität fordert.",
    },
    {
      id: 43,
      question:
        "Ich bin eine ganz normale Person, die nicht besser ist als andere.",
    },
    {
      id: 44,
      question:
        "Wenn jemand, den ich gut kenne, unglücklich ist, kann ich den Schmerz dieser Person fast selber spüren.",
    },
    {
      id: 45,
      question: "Ich bin fast immer voller Energie.",
    },
    {
      id: 46,
      question: "Andere halten mich für jähzornig.",
    },
    {
      id: 47,
      question:
        "Ich treffe Entscheidungen eher aus dem Bauch heraus als durch sorgfältiges Nachdenken.",
    },
    {
      id: 48,
      question:
        "Ich denke, dass es Zeitverschwendung ist, radikalen Ideen Aufmerksamkeit zu schenken.",
    },
    {
      id: 49,
      question:
        "Ich versuche manchmal, bei anderen Schuldgefühle zu verursachen, damit Sie tun, was ich will.",
    },
    {
      id: 50,
      question:
        "Es macht mir nichts aus, einige Beulen und Verletzungen davonzutragen.",
    },
  ];

  const personallyCheckTestQuestions = [
    {
      id: 1,
      question:
        "Ich glaube, dass die meisten Menschen einige Aspekte meines Charakters mögen.",
    },
    {
      id: 2,
      question:
        "Meine Einstellung gegenüber Personen, die mich schlecht behandelt haben, ist ''vergeben und vergessen''.",
    },
    {
      id: 3,
      question:
        "Ich plane im Voraus und organisiere, damit in letzter Minute kein Zeitdruck aufkommt.",
    },
    {
      id: 4,
      question:
        "Ich würde meine Zeit nicht damit verbringen, einen Gedichtband zu lesen.",
    },
    {
      id: 5,
      question:
        "Ich hätte keine Probleme damit, Leute zu betrügen, die es zulassen, dass man sie betrügt.",
    },
    {
      id: 6,
      question:
        "Wäre ich Vater bzw. Mutter, würde ich vermutlich dazu neigen, mir viele Sorgen um meine Kinder zu machen.",
    },
    {
      id: 7,
      question:
        "In sozialen Situationen bin ich gewöhnlich der, der den ersten Schritt macht.",
    },
    {
      id: 8,
      question:
        "Andere sagen manchmal, dass ich eine Person bin, die ''keiner Fliege etwas zuleide tun kann''.",
    },
    {
      id: 9,
      question:
        "Ich erreiche oft etwas, indem ich versuche, mich mehr anzustrengen als andere Leute.",
    },
    {
      id: 10,
      question: "Ich mag es, Landkarten von anderen Orten zu betrachten.",
    },
    {
      id: 11,
      question:
        "Ich ziehe es vor, angesehene, erfolgreiche Leute zu meinen Freunden zu zählen.",
    },
    {
      id: 12,
      question:
        "Wenn ich wegen einer schmerzvollen Erfahrung leide, brauche ich jemanden, der mich tröstet.",
    },
    {
      id: 13,
      question:
        "Ich genieße es, viele Leute um mich herum zu haben, mit denen ich reden kann.",
    },
    {
      id: 14,
      question:
        "Einige Leute haben sich darüber beschwert, dass ich immer alles auf meine eigene Art haben will.",
    },
    {
      id: 15,
      question:
        "Ich versuche immer, fehlerfrei zu arbeiten, auch wenn es Zeit kostet.",
    },
    {
      id: 16,
      question:
        "Ich glaube, ich könnte einige gute Ideen für Werbespots im Fernsehen entwickeln.",
    },
    {
      id: 17,
      question:
        "Ich will nicht, dass andere Leute mich behandeln, als ob ich ihnen überlegen sei.",
    },
    {
      id: 18,
      question:
        "Ich fühle starke Emotionen, wenn jemand, der mir nahe steht, für eine längere Zeit weggeht.",
    },
    {
      id: 19,
      question: "An den meisten Tagen bin ich fröhlich und optimistisch.",
    },
    {
      id: 20,
      question:
        "Ich werde selten wütend, selbst wenn andere mich ziemlich schlecht behandeln.",
    },
    {
      id: 21,
      question:
        "Ich mache viele Fehler, weil ich nicht nachdenke, bevor ich handele.",
    },
    {
      id: 22,
      question: "Andere beschreiben mich manchmal als unkonventionell.",
    },
    {
      id: 23,
      question:
        "Ich würde keine Schmeicheleien benutzen, um eine Gehaltserhöhung zu bekommen oder befördert zu werden, auch wenn ich wüsste, dass es erfolgreich wäre.",
    },
    {
      id: 24,
      question:
        "Es stört mich nicht, Arbeiten zu erledigen, die gefährlich sind.",
    },
    {
      id: 25,
      question:
        "Ich glaube, dass die meisten Menschen lieber mit mir nicht reden wollen.",
    },
    {
      id: 26,
      question:
        "Ich kann Dinge vergeben, die die meisten Leute für eine längere Zeit verbittern würden.",
    },
    {
      id: 27,
      question:
        "Mein Zimmer kann ganz schön schmutzig werden, bevor ich es putzen würde.",
    },
    {
      id: 28,
      question:
        "Wenn ich die Gelegenheit dazu hätte, würde ich gerne ein Konzert mit klassischer Musik besuchen.",
    },
    {
      id: 29,
      question:
        "Ich würde in Versuchung geraten, Diebesgut zu kaufen, wenn ich knapp bei Kasse wäre.",
    },
    {
      id: 30,
      question: "Ich mache mir viel weniger Sorgen als die meisten Leute.",
    },
    {
      id: 31,
      question:
        "Wenn ich in einer Gruppe von Leuten bin, bin ich oft derjenige, der im Namen der Gruppe spricht.",
    },
    {
      id: 32,
      question:
        "Andere sagen mir manchmal, dass ich zu kritisch gegenüber anderen bin.",
    },
    {
      id: 33,
      question:
        "Andere nennen mich manchmal arbeitssüchtig oder einen ''Workaholic''.",
    },
    {
      id: 34,
      question: "Ich kenne die Hauptstädte vieler Länder.",
    },
    {
      id: 35,
      question:
        "Ich würde gerne in einer sehr teuren, angesehenen Nachbarschaft wohnen.",
    },
    {
      id: 36,
      question: "Ich kann jede Art persönlichen Leidens allein durchstehen.",
    },
    {
      id: 37,
      question:
        "Wenn ich reise, ziehe ich es vor, alleine zu sitzen, anstatt neben anderen.",
    },
    {
      id: 38,
      question:
        "Wenn ich weiß, was ich will, bin ich nicht mit weniger zufrieden.",
    },
    {
      id: 39,
      question: "Andere nennen mich oft einen Perfektionisten.",
    },
    {
      id: 40,
      question:
        "Ich hätte es gerne zum Beruf, Comicstrips oder Karikaturen zu zeichnen.",
    },
    {
      id: 41,
      question: "Ich bin auf vielfältige Art außergewöhnlich und überlegen.",
    },
    {
      id: 42,
      question:
        "Ich verstehe nicht, warum einige Leute bei Hochzeiten so emotional werden.",
    },
    {
      id: 43,
      question:
        "Andere sagen mir oft, dass ich versuchen sollte, etwas fröhlicher zu sein.",
    },
    {
      id: 44,
      question: "Die meisten Leute werden schneller ärgerlich als ich.",
    },
    {
      id: 45,
      question:
        "Ich lasse nicht zu, dass meine Impulse mein Verhalten dominieren.",
    },
    {
      id: 46,
      question:
        "Ich würde es vermeiden, mit Leuten Zeit zu verbringen, die ungewöhnliche Meinungen haben.",
    },
    {
      id: 47,
      question:
        "Wenn ich von jemandem etwas will, lache ich auch noch über dessen schlechteste Witze.",
    },
    {
      id: 48,
      question: "Andere sagen, dass ich eine furchtlose Person bin.",
    },
    {
      id: 49,
      question: "Andere sagen, dass ich eine furchtlose Person bin.",
    },
    {
      id: 50,
      question:
        "Ich kann noch immer mit jemandem befreundet sein, der mich in der Vergangenheit schlecht behandelt hat.",
    },
  ];

  const personallyCheckTest2Questions = [
    {
      id: 1,
      question:
        "Wenn ich irgendeinen Gegenstand benutzt habe, lege ich ihn sofort wieder an die richtige Stelle zurück.",
    },
    {
      id: 2,
      question: "Ich genieße es nicht sonderlich, Skulpturen anzusehen.",
    },
    {
      id: 3,
      question:
        "Ich würde meine Steuern auch dann zahlen, wenn ich mich davor drücken könnte ohne erwischt zu werden.",
    },
    {
      id: 4,
      question: "Manchmal bin ich nervös, ohne zu wissen warum.",
    },
    {
      id: 5,
      question:
        "In Diskussionen in großen Gruppen würde ich nur meine Kommentare abgeben, wenn ich direkt danach gefragt werde.",
    },
    {
      id: 6,
      question:
        "Ich akzeptiere im Allgemeinen die Schwächen anderer, ohne mich darüber zu beschweren.",
    },
    {
      id: 7,
      question:
        "Wenn ich mir ein Ziel setze, gebe ich oft auf, bevor ich es erreicht habe.",
    },
    {
      id: 8,
      question: "Ich würde gerne die Ruinen alter Zivilisationen besuchen.",
    },
    {
      id: 9,
      question:
        "Ich würde gerne dabei gesehen werden, wie ich in einem sehr teuren Auto herumfahre.",
    },
    {
      id: 10,
      question:
        "Wenn ich ein Problem habe, mag ich es, Ratschläge von anderen zu erhalten.",
    },
    {
      id: 11,
      question:
        "Ich ziehe Berufe, in denen man sich aktiv mit anderen Menschen auseinandersetzt solchen vor, in denen man alleine arbeitet.",
    },
    {
      id: 12,
      question:
        "Ich bin gewöhnlich ziemlich flexibel in meinen Ansichten, wenn andere Leute mir nicht zustimmen.",
    },
    {
      id: 13,
      question:
        "Ich mag meine Zeit nicht damit verschwenden, eine Arbeit, die schon gut genug ist, weiter zu perfektionieren.",
    },
    {
      id: 14,
      question:
        "Ich habe oft Probleme gelöst, indem ich neue Ideen verwendet habe, an die andere Leute noch nicht gedacht haben.",
    },
    {
      id: 15,
      question:
        "Manchmal habe ich das Gefühl, dass Gesetze für jemanden wie mich nicht gelten sollten.",
    },
    {
      id: 16,
      question:
        "Wenn jemand, der mir nahe steht, um etwas besorgt ist, bin ich auch besorgt.",
    },
    {
      id: 17,
      question:
        "Andere haben mich als lebendige und lebhafte Person beschrieben.",
    },
    {
      id: 18,
      question:
        "Einige Leute sagen, dass sie mich noch nie ärgerlich gesehen haben.",
    },
    {
      id: 19,
      question:
        "Ich denke sorgfältig nach, bevor ich etwas tue, das gefährlich oder ungesund sein könnte.",
    },
    {
      id: 20,
      question: "Ich mag Leute, die unkonventionelle Ideen haben.",
    },
    {
      id: 21,
      question:
        "Ich würde nicht vortäuschen, jemanden zu mögen, nur um diese Person dazu zu bringen, mir Gefälligkeiten zu erweisen.",
    },
    {
      id: 22,
      question: "Ich würde alle Sportarten mit hohem Verletzungsrisiko meiden.",
    },
    {
      id: 23,
      question: "Ich glaube, dass die meisten Menschen mich nicht mögen.",
    },
    {
      id: 24,
      question:
        "Ich kann mit jemandem gut auskommen, auch wenn er mein Vertrauen missbraucht hat.",
    },
    {
      id: 25,
      question:
        "Andere machen oft mit mir zusammen Witze über die Unordentlichkeit meines Zimmers oder Schreibtisches.",
    },
    {
      id: 26,
      question:
        "Der Besuch einer Theateraufführung gehört nicht zu den Dingen, die mir Spaß machen.",
    },
    {
      id: 27,
      question:
        "Ich würde niemals Bestechungsgeld annehmen, auch wenn es sehr viel wäre.",
    },
    {
      id: 28,
      question:
        "Ich habe selten, wenn überhaupt, Schlafprobleme durch Stress oder Angst.",
    },
    {
      id: 29,
      question:
        "Ich kann mit peinlichen sozialen Situationen besser umgehen als die meisten anderen Leute.",
    },
    {
      id: 30,
      question:
        "Ich neige dazu, nachsichtig zu sein, wenn ich andere beurteile.",
    },
    {
      id: 31,
      question:
        "Ich arbeite nur so viel wie nötig, um gerade so durchzukommen.",
    },
    {
      id: 32,
      question:
        "Ich wäre von einem Buch über die Geschichte der Wissenschaft und Technik sehr gelangweilt.",
    },
    {
      id: 33,
      question:
        "Ich würde es genießen, Mitglied in einem exklusiven Kasino zu sein.",
    },
    {
      id: 34,
      question:
        "Ich kann mit schwierigen Situationen umgehen, ohne dass ich emotionale Unterstützung von irgendjemandem brauche.",
    },
    {
      id: 35,
      question:
        "Das erste, was ich an einem neuen Ort tue, ist, Freundschaften zu schließen.",
    },

    {
      id: 36,
      question:
        "Ich kann ein wenig defensiv werden, wenn Leute versuchen, meine Meinung zu einem bestimmten Thema zu verändern.",
    },
    {
      id: 37,
      question:
        "Es ist mir egal, ob das, was ich schreibe, Rechtschreibungs- oder Zeichensetzungsfehler hat.",
    },
    {
      id: 38,
      question:
        "Ich würde es genießen, ein Kunstwerk zu schaffen, etwa einen Roman, ein Lied oder ein Gemälde.",
    },
    {
      id: 39,
      question:
        "Ich denke, dass ich mehr Respekt verdiene als ein durchschnittlicher Mensch.",
    },
    {
      id: 40,
      question:
        "Andere sagen manchmal, dass ich nicht sensibel in bezug auf die Gefühle anderer bin.",
    },
    {
      id: 41,
      question:
        "Ich neige mehr als andere dazu, die positive Seite einer Situation zu sehen.",
    },
    {
      id: 42,
      question:
        "Es fällt mir schwer, mich zu beherrschen, wenn Leute mich beleidigen.",
    },
    {
      id: 43,
      question:
        "Ich halte mich gewöhnlich zurück, bevor ich etwas tue, was ich später bereuen könnte.",
    },
    {
      id: 44,
      question: "Ich halte mich selber für eine etwas exzentrische Person.",
    },
    {
      id: 45,
      question:
        "Wenn ich von Leuten etwas will, frage ich sie direkt danach, anstatt sie in dieser Richtung zu manipulieren.",
    },
    {
      id: 46,
      question: "Wenn es um körperliche Gefahren geht, bin ich sehr ängstlich.",
    },
    {
      id: 47,
      question: "Manchmal bin ich der Meinung, dass ich nutzlos bin.",
    },
    {
      id: 48,
      question:
        "Wenn mich jemand einmal betrogen hat, werde ich dieser Person gegenüber immer misstrauisch bleiben.",
    },
    {
      id: 49,
      question:
        "Ich bin nicht gut darin, meine Aktenordner oder Schreibtischschubladen gut zu organisieren.",
    },
    {
      id: 50,
      question:
        "Manchmal mag ich es, einfach nur dem Wind zuzusehen, wie er durch die Bäume bläst.",
    },
  ];

  const personallyCheckTest3Questions = [
    {
      id: 1,
      question:
        "Ich würde gerne wissen, wie man Dinge über die Grenze schmuggelt.",
    },
    {
      id: 2,
      question:
        "Ich neige dazu, ruhig zu bleiben, auch wenn andere Leute gestresst sind.",
    },
    {
      id: 3,
      question:
        "Ich fühle mich sicher, wenn ich eine Gruppe von Leuten anführe.",
    },
    {
      id: 4,
      question:
        "Selbst wenn Leute viele Fehler machen, sage ich nur selten etwas Negatives.",
    },
    {
      id: 5,
      question:
        "Ich neige dazu aufzugeben, wenn eine Aufgabe sehr schwierig zu sein scheint.",
    },
    {
      id: 6,
      question:
        "Ich mag es, über wissenschaftliche Entdeckungen auf dem Laufenden zu bleiben.",
    },
    {
      id: 7,
      question:
        "Es würde mir viel Freude bereiten, teure Luxusgüter zu besitzen.",
    },
    {
      id: 8,
      question:
        "Wenn ich mir um irgendetwas Sorgen mache, will ich meine Sorgen mit einer anderen Person teilen.",
    },
    {
      id: 9,
      question: "Ich mag es nicht besonders, auf Parties zu gehen.",
    },
    {
      id: 10,
      question:
        "Wenn mir andere sagen, dass ich falsch liege, ist meine erste Reaktion, mit ihnen zu streiten.",
    },
    {
      id: 11,
      question:
        "Wenn ich Zahlen berechne, überprüfe ich alles sorgfältig, um sicherzugehen, dass ich keine Fehler mache.",
    },
    {
      id: 12,
      question:
        "Man hat mir schon oft gesagt, dass ich eine gute Vorstellungskraft habe.",
    },
    {
      id: 13,
      question: "Einige Leute würden sagen, dass ich ein überhöhtes Ego habe.",
    },
    {
      id: 14,
      question:
        "Ich bleibe emotionslos, selbst in Situationen, in denen die meisten Leute sehr sentimental werden.",
    },
    {
      id: 15,
      question:
        "Die meisten Leute sind aufgedrehter und dynamischer als ich es im Allgemeinen bin.",
    },
    {
      id: 16,
      question:
        "Ich reagiere sehr ärgerlich, wenn jemand versucht, mich zu betrügen.",
    },
    {
      id: 17,
      question:
        "Manchmal tue ich aus einem Impuls heraus Dinge, die sich später als unklug herausstellen.",
    },
    {
      id: 18,
      question:
        "Die meisten Leute würden einige meiner Überzeugungen für ziemlich merkwürdig halten.",
    },
    {
      id: 19,
      question:
        "Ich bringe oft andere Leute dazu, mir einen Gefallen zu tun, indem ich ihnen das Gefühl gebe, sie schulden mir etwas.",
    },
    {
      id: 20,
      question: "Selbst in einem Notfall würde ich nicht in Panik geraten.",
    },
    {
      id: 21,
      question: "Manchmal habe ich den Eindruck, dass ich wertlos bin.",
    },
    {
      id: 22,
      question:
        "Es fällt mir schwer, jemandem vollkommen zu vergeben, der mir etwas Gemeines angetan hat.",
    },
    {
      id: 23,
      question:
        "Wenn ich arbeite, habe ich manchmal Schwierigkeiten, weil ich unorganisiert bin.",
    },
    {
      id: 24,
      question:
        "Ich kann viel Zeit damit verbringen, ein Gemälde, das ich mag, zu studieren.",
    },
    {
      id: 25,
      question:
        "Ich würde in die Versuchung geraten, Falschgeld zu benutzen, wenn ich sicher sein könnte, damit durchzukommen.",
    },
    {
      id: 26,
      question:
        "Ich werde sehr unruhig, wenn ich auf eine wichtige Entscheidung warte.",
    },
    {
      id: 27,
      question:
        "Ich fühle mich nicht ganz behaglich wenn ich vor einer Gruppe von Leuten spreche.",
    },
    {
      id: 28,
      question:
        "Ich neige dazu, Leute, die dumme Sachen tun, kritisch zu beurteilen.",
    },
    {
      id: 29,
      question:
        "Ich neige dazu, es lange aufzuschieben, bevor ich ernsthaft mit der Arbeit an einem Projekt anfange.",
    },
    {
      id: 30,
      question:
        "Ich habe es noch nie wirklich gemocht, eine Enzyklopädie durchzublättern.",
    },
    {
      id: 31,
      question:
        "Wenn ich durch etwas wahrscheinlich meinen sozialen Status verbessern kann, nehme ich dafür hohe Risiken in Kauf.",
    },
    {
      id: 32,
      question: "Ich diskutiere selten meine Probleme mit anderen Leuten.",
    },
    {
      id: 33,
      question: "Ich liebe es zu flirten.",
    },
    {
      id: 34,
      question:
        "Es fällt mir schwer, mit anderen einen Kompromiss einzugehen, wenn ich überzeugt bin, dass ich Recht habe.",
    },
    {
      id: 35,
      question:
        "Selbst wenn ich einen persönlichen Brief schreibe, lese ich ihn noch mal durch, um sicherzugehen, dass darin keine Fehler sind.",
    },
    {
      id: 36,
      question:
        "Ich halte mich nicht für einen künstlerischen oder kreativen Menschen.",
    },
    {
      id: 37,
      question:
        "Ich will, dass alle wissen, dass ich eine wichtige angesehene Person bin.",
    },
    {
      id: 38,
      question:
        "Ich werde manchmal ziemlich sentimental, wenn ich über Personen und Orte nachdenke, die ich kannte.",
    },
    {
      id: 39,
      question: "Ich fühle selten viel Enthusiasmus über irgendwas.",
    },
    {
      id: 40,
      question:
        "Andere können mich ansprechen, ohne sich darüber Sorgen machen zu müssen, in welcher Stimmung ich gerade bin.",
    },
    {
      id: 41,
      question:
        "Ich ziehe es vor, das zu tun, was mir gerade in den Sinn kommt, anstatt an einem Plan festzuhalten.",
    },
    {
      id: 42,
      question: "Ich finde es langweilig, über Philosophie zu diskutieren.",
    },
    {
      id: 43,
      question: "Ich bin ein weichherziger Mensch.",
    },
    {
      id: 44,
      question:
        "Ich würde mich schrecklich fühlen, wenn ich jemanden verletzen müsste.",
    },
    {
      id: 45,
      question:
        "Ich habe Mitgefühl mit Menschen, die weniger Glück haben als ich.",
    },
    {
      id: 46,
      question: "Ich versuche, Notleidende großzügig zu unterstützen.",
    },
    {
      id: 47,
      question: "Ich versuche, die Gefühle anderer zu respektieren.",
    },
    {
      id: 48,
      question:
        "Mir gefällt der Gedanke, dass nur die Starken überleben sollten.",
    },
    {
      id: 49,
      question:
        "Es würde mich nicht stören, jemandem zu schaden, den ich nicht mag.",
    },
    {
      id: 50,
      question: "Man hält mich für einen hartherzigen Menschen.",
    },
  ];

  return {
    formQuestionsOptions,
    personalityitemsQuestions,
    personallyCheckQuestions,
    personallyCheckTestQuestions,
    personallyCheckTest2Questions,
    personallyCheckTest3Questions,
  };
};
