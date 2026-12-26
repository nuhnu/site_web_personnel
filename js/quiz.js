function calculerScore() {
    var form = document.quizForm;
    var lang = localStorage.getItem("langue") === "en" ? "en" : "fr";
    var score = 0;
    var total = 12;
    var i, j;

    var bonnesReponses = {
        q1: "a",
        q2: "b",
        q4: "b",
        q5: "c",
        q6: "a",
        q7: "b",
        q8: "a",
        q10: "b",
        q11: "a",
        q12: "c"
    };

    var corrigeFr = [
        "1. Institut International de Technologie de Sfax (IIT)",
        "2. Baccalauréat Mathématiques (Juin 2023)",
        "3. Licence en Génie Logiciel et Systèmes d'Information",
        "4. ITANIS",
        "5. Une application mobile de gestion des tâches et du temps",
        "6. MVVM",
        "7. Istadni (Flutter + APIs météorologiques)",
        "8. .NET avec le modèle MVC",
        "9. Windows et Linux",
        "10. Un robot suiveur de ligne",
        "11. Secrétaire (maintenance du site web)",
        "12. 4 langues (Arabe, Français, Anglais, Allemand)"
    ];

    var corrigeEn = [
        "1. International Institute of Technology of Sfax (IIT)",
        "2. Baccalaureate in Mathematics (June 2023)",
        "3. Bachelor's Degree in Software Engineering",
        "4. ITANIS",
        "5. Mobile application for task and time management",
        "6. MVVM",
        "7. Istadni (Flutter + Weather APIs)",
        "8. .NET (MVC)",
        "9. Windows and Linux",
        "10. A line-following robot",
        "11. Secretary (website maintenance)",
        "12. 4 languages (Arabic, French, English, German)"
    ];

    var corrige = lang === "en" ? corrigeEn : corrigeFr;
    var etats = [];
    var questionsRadio = [1, 2, 4, 5, 6, 7, 8, 10, 11, 12];

    for (i = 0; i < questionsRadio.length; i++) {
        var num = questionsRadio[i];
        var nom = "q" + num;
        var boutons = form[nom];
        var choix = "";

        for (j = 0; j < boutons.length; j++) {
            if (boutons[j].checked === true) {
                choix = boutons[j].value;
            }
        }

        if (choix === bonnesReponses[nom]) {
            score = score + 1;
            etats[num - 1] = true;
            document.getElementById("question" + num).style.borderColor = "#4caf50";
        } else {
            etats[num - 1] = false;
            document.getElementById("question" + num).style.borderColor = "#e74c3c";
        }
    }

    var q3Val = document.getElementById("q3").value;
    if (q3Val === "a") {
        score = score + 1;
        etats[2] = true;
        document.getElementById("question3").style.borderColor = "#4caf50";
    } else {
        etats[2] = false;
        document.getElementById("question3").style.borderColor = "#e74c3c";
    }

    var q9a = document.getElementById("q9a").checked;
    var q9b = document.getElementById("q9b").checked;
    var q9c = document.getElementById("q9c").checked;
    if (q9a === true && q9b === true && q9c === false) {
        score = score + 1;
        etats[8] = true;
        document.getElementById("question9").style.borderColor = "#4caf50";
    } else {
        etats[8] = false;
        document.getElementById("question9").style.borderColor = "#e74c3c";
    }

    var message = "";
    var couleurFond = "";
    var couleurBordure = "";

    if (score >= 10) {
        message = lang === "en"
            ? "Expert Recruiter! You know Ahmed FEKI's profile inside out!"
            : "Recruteur Expert ! Vous connaissez parfaitement le profil d'Ahmed FEKI !";
        couleurFond = "#1a2e22";
        couleurBordure = "#4caf50";
    } else if (score >= 6) {
        message = lang === "en"
            ? "Well done! You already know the essentials of Ahmed's background."
            : "Bien joué ! Vous connaissez déjà l'essentiel du parcours d'Ahmed.";
        couleurFond = "#2e2a1a";
        couleurBordure = "#ffdb70";
    } else {
        message = lang === "en"
            ? "Keep exploring! Browse the portfolio pages to learn more about Ahmed FEKI."
            : "À découvrir ! Parcourez les pages du portfolio pour mieux connaître Ahmed FEKI.";
        couleurFond = "#2e1a1a";
        couleurBordure = "#e74c3c";
    }

    var zone = document.getElementById("zone-resultat");
    var titreScore = lang === "en" ? "Your score: " : "Votre score : ";
    var titreCorrige = lang === "en" ? "Detailed answers:" : "Corrigé détaillé :";

    var html = "<h3 style='color:#ffdb70;'>" + titreScore + score + " / " + total + "</h3>";
    html = html + "<p style='font-weight:bold; color:#ffffff;'>" + message + "</p>";
    html = html + "<p><strong>" + titreCorrige + "</strong></p><ul>";

    for (i = 0; i < total; i++) {
        if (etats[i] === true) {
            html = html + "<li style='color:#81c784;'>&#10004; " + corrige[i] + "</li>";
        } else {
            html = html + "<li style='color:#ff8a80;'>&#10008; " + corrige[i] + "</li>";
        }
    }

    html = html + "</ul>";
    zone.innerHTML = html;
    zone.style.backgroundColor = couleurFond;
    zone.style.border = "2px solid " + couleurBordure;
    zone.style.display = "block";

    if (lang === "en") {
        alert("Quiz completed! Your score: " + score + " / " + total);
    } else {
        alert("Quizz terminé ! Vous avez obtenu : " + score + " / " + total);
    }
}

function resetQuiz() {
    var i;
    for (i = 1; i <= 12; i++) {
        document.getElementById("question" + i).style.borderColor = "#383838";
    }
    var zone = document.getElementById("zone-resultat");
    zone.style.display = "none";
    zone.innerHTML = "";
}
