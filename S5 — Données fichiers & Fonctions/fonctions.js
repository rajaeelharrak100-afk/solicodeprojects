// tache 5 
function afficherBienvenue() {
    console.log("=== Bienvenue sur le système ===");
    console.log("Statut : Utilisateur connecté");
}

afficherBienvenue();
afficherBienvenue();



// tache 6

function afficherFin() {
    console.log("=== Session terminée ===");
}

function afficherDemarrage() {
    console.log("=== Démarrage du système ===");
    console.log("Statut : Opérationnel");
}

afficherDemarrage();
afficherFin();



// tache 7


function calculerTotal(prixUnitaire, quantite) {
    return prixUnitaire * quantite;
}

let total = calculerTotal(25, 4);

console.log("Total calculé : " + total + " DH");

// tache 8

// 1. Fonction de calcul
function calculerSurface(longueur, largeur) {
    return longueur * largeur;
}

// 2. Fonction de décision
function estGrand(surface) {
    return surface >= 100;
}

// 3. Exécution et exploitation des résultats
let surfacePiece = calculerSurface(12, 10);
let grandePiece = estGrand(surfacePiece);

// 4. Affichage des résultats
console.log("Surface calculée : " + surfacePiece + " m²");
console.log("Grande pièce : " + grandePiece);

// 5. Fonction de selection 
function trouveMaximum(a, b) {
    if ( a > b) {
        return a;
    }
    return b;
}

let plusGrand = trouveMaximum(23, 35);
console.log("Le plus grand nombre est :" + plusGrand);

// tache 9
function calculerMoyenne(notes) {
    let somme = 0;

    for (let i = 0; i < notes.length; i++) {
        somme += notes[i];
    }

    return somme / notes.length;
}

let groupeA = [12, 14, 16];
let groupeB = [10, 18, 11, 13];

console.log("Moyenne Groupe A : " + calculerMoyenne(groupeA));
console.log("Moyenne Groupe B : " + calculerMoyenne(groupeB));

// tache 10 
function calculerSomme(tableau) {
let somme = 0;
for ( let i = 0; i < tableau.length; i++) {
    somme += tableau[i];
}
return somme;
}

function calculerMoyenne(tableau) {
let somme = calculerSomme(tableau);
return somme/tableau.length;
}

function trouveMaximum(tableau) {
    let max = tableau[0];
    for ( let i = 1; i < tableau.length ; i++) {
        if ( max < tableau[i]) {
            max = tableau[i];
        }
    }
    return max;
}

let notes = [15, 12, 18, 11];

let moyenne = calculerMoyenne(notes);
let noteMax = trouveMaximum(notes);

console.log("=== BILAN DE CLASSE ===");
console.log("Moyenne : " + moyenne + " / 20");
console.log("Meilleure note : " + noteMax + " / 20");