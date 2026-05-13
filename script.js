let phrase = "Bonjour je suis Giovanni.";

let longueur = 0;
let mots = 1;
let voyelles = 0;

let i = 0;

while (phrase[i] !== ".") {

    longueur++;

    if (phrase[i] === " ") {
        mots++;
    }

    if (
        phrase[i] === "a" ||
        phrase[i] === "e" ||
        phrase[i] === "i" ||
        phrase[i] === "o" ||
        phrase[i] === "u" ||
        phrase[i] === "y" ||
        phrase[i] === "A" ||
        phrase[i] === "E" ||
        phrase[i] === "I" ||
        phrase[i] === "O" ||
        phrase[i] === "U" ||
        phrase[i] === "Y"
    ) {
        voyelles++;
    }

    i++;
}

console.log("Longueur de la phrase :", longueur);
console.log("Nombre de mots :", mots);
console.log("Nombre de voyelles :", voyelles);