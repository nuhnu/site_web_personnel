function validerFormulaire() {
    var lang = localStorage.getItem("langue") === "en" ? "en" : "fr";
    var nom = document.getElementById("nom").value;
    var prenom = document.getElementById("prenom").value;
    var email = document.getElementById("email").value;
    var sujet = document.getElementById("sujet").value;
    var msg = document.getElementById("msg").value;

    if (nom === "" || prenom === "" || email === "" || msg === "") {
        if (lang === "en") {
            alert("Please fill in all required fields (Last Name, First Name, Email, and Message).");
        } else {
            alert("Veuillez remplir tous les champs obligatoires (Nom, Prénom, Email et Message).");
        }
        return false;
    }

    if (sujet === "") {
        if (lang === "en") {
            alert("Please select a subject.");
        } else {
            alert("Veuillez sélectionner un sujet.");
        }
        return false;
    }

    var zone = document.getElementById("zone-confirmation");
    if (lang === "en") {
        zone.innerHTML = "Thank you " + prenom + " " + nom + "! Your message regarding « " + sujet + " » is ready to be sent.";
    } else {
        zone.innerHTML = "Merci " + prenom + " " + nom + " ! Votre message concernant « " + sujet + " » est prêt à être envoyé.";
    }
    zone.style.display = "block";

    return true;
}
