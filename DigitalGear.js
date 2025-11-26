const prompt = require("prompt-sync")();
// let livres = [];
const livres = [
  {
    id: 1,
    titre: "Zorro",
    auteur: "John Smith",
    annee: 2010,
    disponible: true,
  },
  {
    id: 2,
    titre: "Alice au pays des merveilles",
    auteur: "Lewis Carroll",
    annee: 1865,
    disponible: false,
  },
  {
    id: 3,
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    annee: 1943,
    disponible: false,
  },
  {
    id: 4,
    titre: "Harry Potter",
    auteur: "J. K. Rowling",
    annee: 1997,
    disponible: true,
  },
];
let compteur = 1;
function AjouterLivre() {
  let titre = prompt("entrer un titre de livre : ");
  let auteur = prompt("entre auteur de livre : ");
  let annee = Number(prompt("entre annee de livre  : "));

  let newLivre = {
    id: compteur++,
    titre: titre,
    auteur: auteur,
    annee: annee,
    disponible: true,
  };
  livres.push(newLivre);
  // console.log(livres);
}
// Gestion des operation sur les livres
function AfficherLivres() {
  console.table(livres);
}
function TriepTitre() {
  const trie = prompt("if you want men A a Z do A else do Z");
  if (trie === "A") {
    var tietab = livres.sort((a, b) => a.titre.localeCompare(b.titre));
  } else if (trie === "Z") {
    var tietab = livres.sort((a, b) => b.titre.localeCompare(a.titre));
  }
  console.table(tietab);
}
function TriepAnnee() {
  console.table(livres.sort((a, b) => b.annee - a.annee));
}
function nombreDisponnible() {
  let livdisp = livres.filter((livre) => livre.disponible === true);
  console.log(livdisp);
}
function RecherchepId() {
  let Id = Number(prompt("recherche about livre par Id"));
  let livreId = livres.filter((obj) => obj.id === Id);
  console.table(livreId);
}
let arrayAbonne = [];
function ajouteAbonne() {
  const prenom = prompt("entrer votre prenom");
  const email = prompt("entrer un email");
  const nom = prompt("entrer un nom");
  let newabonne = {
    id: compteur++,
    nom: nom,
    prenom: prenom,
    email: email,
  };
  arrayAbonne.push(newabonne);
}
function AfficherAbonne() {
  console.table(arrayAbonne);
}
let arrayEmprunt = [];
function emprunt() {
  let ID = Number(prompt("enter somme Id"));
  let LivreWTemprunt = livres.find((el) => el.id === ID);
  if (!LivreWTemprunt) {
    console.log("Livre introuvable !");
    return;
  } else if (!LivreWTemprunt.disponible) {
    console.log("livre est deja emprunt");
    return;
  } else {
    LivreWTemprunt.disponible = false;
    arrayEmprunt.push(LivreWTemprunt);
    console.table(arrayEmprunt);
  }

  // let newemprunt = {
  //   Id: compteur++,
  //   idEmprunt: ID,
  //   date: date(),
  // };
  // arrayEmprunt.push(newemprunt);
}

while (true) {
  const quiter = Number(prompt("give me what  you want"));
  if (quiter === 0) {
    break;
  }
  switch (quiter) {
    case 0:
      break;
    case 1:
      AjouterLivre();
      break;
    case 2:
      AfficherLivres();
      break;
    case 3:
      TriepTitre();
      break;
    case 4:
      TriepAnnee();
      break;
    case 5:
      nombreDisponnible();
      break;
    case 6:
      RecherchepId();
      break;
    case 7:
      ajouteAbonne();
      AfficherAbonne();
      break;
    case 8:
      emprunt();
      break;
    default:
      break;
  }
}
