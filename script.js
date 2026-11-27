
const onglets = document.querySelectorAll(".onglet");
const panneaux = document.querySelectorAll(".panneau");

function afficherPanneau(numero) {
  for (let i = 0; i < onglets.length; i++) {
    onglets[i].classList.remove("actif");
    panneaux[i].hidden = true;
  }
  onglets[numero].classList.add("actif");
  panneaux[numero].hidden = false;
}


for (let i = 0; i < onglets.length; i++) {
  onglets[i].addEventListener("click", function () {
    afficherPanneau(i);
  });
}


function seulementLettres(texte) {
  const lettres = "abcdefghijklmnopqrstuvwxyzàâäçéèêëîïôöùûüÿ -";
  texte = texte.toLowerCase();

  for (let i = 0; i < texte.length; i++) {
    if (lettres.includes(texte[i]) === false) {
      return false;
    }
  }
  return true;
}


function emailValide(email) {
  const arobase = email.indexOf("@");
  const point = email.lastIndexOf(".");

  if (email.includes(" ")) {
    return false;
  }
  if (arobase < 1) {
    return false; 
  }
  if (point < arobase + 2) {
    return false; 
  }
  if (point > email.length - 3) {
    return false; 
  }
  return true;
}

function testerNom() {
  const nom = document.getElementById("nom").value.trim();
  const erreur = document.getElementById("erreur-nom");

  if (nom === "") {
    erreur.textContent = "Veuillez saisir votre nom.";
    return false;
  }
  if (seulementLettres(nom) === false) {
    erreur.textContent = "Le nom doit contenir uniquement des lettres.";
    return false;
  }
  erreur.textContent = "";
  return true;
}

function testerPrenom() {
  const prenom = document.getElementById("prenom").value.trim();
  const erreur = document.getElementById("erreur-prenom");

  if (prenom === "") {
    erreur.textContent = "Veuillez saisir votre prénom.";
    return false;
  }
  if (seulementLettres(prenom) === false) {
    erreur.textContent = "Le prénom doit contenir uniquement des lettres.";
    return false;
  }
  erreur.textContent = "";
  return true;
}

function testerEmail() {
  const email = document.getElementById("email").value.trim();
  const erreur = document.getElementById("erreur-email");

  if (email === "") {
    erreur.textContent = "Veuillez saisir votre email.";
    return false;
  }
  if (emailValide(email) === false) {
    erreur.textContent = "Email invalide (exemple : nom@gmail.com).";
    return false;
  }
  erreur.textContent = "";
  return true;
}

function testerObjet() {
  const objet = document.getElementById("objet").value;
  const erreur = document.getElementById("erreur-objet");

  if (objet === "") {
    erreur.textContent = "Veuillez choisir un objet.";
    return false;
  }
  erreur.textContent = "";
  return true;
}

function testerMessage() {
  const message = document.getElementById("message").value.trim();
  const erreur = document.getElementById("erreur-message");

  if (message.length < 20) {
    erreur.textContent = "Le message doit contenir au moins 20 caractères.";
    return false;
  }
  erreur.textContent = "";
  return true;
}

const formulaire = document.getElementById("formulaire-contact");

if (formulaire) {

  document.getElementById("nom").addEventListener("blur", testerNom);
  document.getElementById("prenom").addEventListener("blur", testerPrenom);
  document.getElementById("email").addEventListener("blur", testerEmail);
  document.getElementById("objet").addEventListener("change", testerObjet);
  document.getElementById("message").addEventListener("blur", testerMessage);

  
  formulaire.addEventListener("submit", function (e) {
    e.preventDefault(); 
    const nomOk = testerNom();
    const prenomOk = testerPrenom();
    const emailOk = testerEmail();
    const objetOk = testerObjet();
    const messageOk = testerMessage();

    const confirmation = document.getElementById("confirmation");
    confirmation.textContent = "";
    if (nomOk && prenomOk && emailOk && objetOk && messageOk) {
      const prenom = document.getElementById("prenom").value.trim();
      confirmation.textContent = "Merci " + prenom + " ! Message envoyé.";
      formulaire.reset();
    }
  });
}