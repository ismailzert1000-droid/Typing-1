// === 5 GERMAN 200-WORD TEXTS ===
const texts = [

`Die Mathematik ist die Grundlage vieler Wissenschaften und spielt eine zentrale Rolle in unserem Alltag. Sie beschäftigt sich mit Zahlen, Formen, Strukturen und Mustern. Schon in der Schule lernen wir grundlegende Konzepte wie Addition, Subtraktion, Multiplikation und Division. Später kommen Algebra, Geometrie, Analysis und Statistik hinzu. Mathematik hilft uns, Probleme logisch zu analysieren und systematisch zu lösen. Sie trainiert das Denken und verbessert die Fähigkeit, komplexe Zusammenhänge zu verstehen. In der Technik wird Mathematik genutzt, um Maschinen zu entwickeln und Programme zu schreiben. In der Wirtschaft hilft sie bei der Berechnung von Gewinnen, Risiken und Wahrscheinlichkeiten. Auch in der Natur finden wir mathematische Strukturen, zum Beispiel in Spiralen von Schneckenhäusern oder in symmetrischen Blütenformen. Viele Menschen empfinden Mathematik als schwierig, doch mit Übung und Geduld wird sie verständlicher. Wichtig ist, nicht nur Formeln auswendig zu lernen, sondern die dahinterliegenden Prinzipien zu begreifen. Mathematik ist mehr als nur Rechnen; sie ist eine universelle Sprache, die weltweit verstanden wird.`,

`Die Biologie ist die Wissenschaft vom Leben. Sie untersucht Pflanzen, Tiere, Mikroorganismen und den Menschen. Ein zentrales Thema ist die Zelle, die kleinste Einheit des Lebens. Jede Zelle enthält genetische Informationen in Form von DNA. Diese DNA bestimmt, wie ein Organismus wächst, sich entwickelt und funktioniert. In der Ökologie erforscht man die Beziehungen zwischen Lebewesen und ihrer Umwelt. Nahrungsketten zeigen, wie Energie von einem Organismus zum nächsten weitergegeben wird. Die Evolution erklärt, wie sich Arten über Millionen von Jahren verändern und anpassen. Charles Darwin entwickelte die Theorie der natürlichen Selektion, die bis heute eine wichtige Grundlage der modernen Biologie ist. Auch die Medizin basiert auf biologischen Erkenntnissen. Impfstoffe, Antibiotika und moderne Therapien sind Ergebnisse intensiver biologischer Forschung. Biologie hilft uns außerdem, Umweltprobleme besser zu verstehen und nachhaltige Lösungen zu entwickeln. Wer Biologie studiert, lernt, genau zu beobachten, Hypothesen zu formulieren und Experimente durchzuführen. Diese Wissenschaft verbindet Theorie und Praxis auf faszinierende Weise.`,

`Die Chemie beschäftigt sich mit Stoffen, ihren Eigenschaften und ihren Reaktionen. Alles um uns herum besteht aus Atomen, die sich zu Molekülen verbinden. Im Periodensystem sind alle bekannten chemischen Elemente geordnet. Jedes Element besitzt bestimmte Eigenschaften, die sein Verhalten bestimmen. Chemische Reaktionen finden statt, wenn Atome neu angeordnet werden. Dabei entstehen neue Stoffe mit anderen Eigenschaften. In der Schule lernt man zum Beispiel über Säuren und Basen, Oxidation und Reduktion oder über chemische Bindungen. In der Industrie spielt Chemie eine entscheidende Rolle bei der Herstellung von Medikamenten, Kunststoffen und Treibstoffen. Auch in der Umwelttechnik wird chemisches Wissen benötigt, um Schadstoffe zu analysieren und zu reduzieren. Experimente im Labor erfordern Genauigkeit und Sicherheitsbewusstsein. Schutzbrillen und Handschuhe sind dabei unverzichtbar. Chemie hilft uns zu verstehen, warum Metalle rosten oder warum bestimmte Reaktionen Energie freisetzen. Sie verbindet theoretisches Wissen mit praktischer Anwendung und ist ein wichtiger Bestandteil moderner Technologie.`,

`Die Physik untersucht die grundlegenden Gesetze der Natur. Sie erklärt, wie sich Materie und Energie verhalten. Zu den wichtigsten Bereichen gehören Mechanik, Thermodynamik, Elektromagnetismus und Quantenphysik. In der Mechanik geht es um Bewegung, Kräfte und Geschwindigkeit. Isaac Newton formulierte Gesetze, die bis heute gültig sind. Die Thermodynamik beschäftigt sich mit Wärme und Energieumwandlung. Elektromagnetismus erklärt Phänomene wie Strom, Magnetfelder und Licht. Moderne Physik erforscht winzige Teilchen wie Elektronen und Quarks. Auch das Universum selbst ist Gegenstand physikalischer Forschung. Sterne, Planeten und schwarze Löcher faszinieren Wissenschaftler weltweit. Physik ist die Grundlage vieler technischer Entwicklungen, von Smartphones bis zu Raumfahrttechnologien. Sie erfordert präzises Denken und mathematische Modelle. Experimente dienen dazu, Theorien zu überprüfen. Wer Physik versteht, erkennt, dass viele alltägliche Phänomene klaren Naturgesetzen folgen. Diese Wissenschaft erweitert unseren Blick auf die Welt und das Universum.`,

`Prüfungen sind ein wichtiger Bestandteil des Bildungssystems. Sie dienen dazu, Wissen und Fähigkeiten zu überprüfen. Viele Schülerinnen und Schüler empfinden Prüfungen als stressig. Eine gute Vorbereitung ist daher entscheidend. Dazu gehört das rechtzeitige Lernen, das Wiederholen von Stoff und das Üben von Aufgaben. Zeitmanagement spielt eine große Rolle. Wer früh beginnt, vermeidet unnötigen Druck. Während der Prüfung ist es wichtig, ruhig zu bleiben und die Aufgaben sorgfältig zu lesen. Fehler entstehen oft durch Unachtsamkeit. Nach der Prüfung sollte man die Ergebnisse analysieren, um aus Fehlern zu lernen. Prüfungen sind nicht nur ein Test des Wissens, sondern auch der Konzentration und Disziplin. Sie können Motivation sein, sich intensiver mit einem Thema auseinanderzusetzen. Obwohl sie manchmal belastend wirken, helfen Prüfungen dabei, Fortschritte sichtbar zu machen. Mit der richtigen Einstellung und einer strukturierten Vorbereitung lassen sich auch schwierige Prüfungen erfolgreich bestehen.`

];

let selectedText = "";
let timeLeft = 0;
let timer = null;

function startTest() {
    const select = document.getElementById("timerSelect");
    timeLeft = parseInt(select.value);

    selectedText = texts[Math.floor(Math.random() * texts.length)];

    document.getElementById("textDisplay").innerText = selectedText;
    document.getElementById("textInput").value = "";
    document.getElementById("textInput").disabled = false;
    document.getElementById("textInput").focus();
    document.getElementById("result").innerText = "";

    document.getElementById("countdown").innerText = "Time: " + timeLeft;

    clearInterval(timer);
    timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
    timeLeft--;
    document.getElementById("countdown").innerText = "Time: " + timeLeft;

    if (timeLeft <= 0) {
        clearInterval(timer);
        finishTest();
    }
}

function finishTest() {
    document.getElementById("textInput").disabled = true;

    const typedText = document.getElementById("textInput").value;
    const wordsTyped = typedText.trim().split(/\s+/).length;
    const minutes = parseInt(document.getElementById("timerSelect").value) / 60;
    const wpm = Math.round(wordsTyped / minutes);

    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === selectedText[i]) {
            correctChars++;
        }
    }

    const accuracy = Math.round((correctChars / selectedText.length) * 100);

    document.getElementById("result").innerHTML =
        "WPM: " + wpm + "<br>" +
        "Accuracy: " + accuracy + "%<br>" +
        "Characters typed: " + typedText.length;
}
