//1. Uzkraunam is HTML reikiamus kintamuosius
const kainos = document.getElementsByClassName("kaina");
const kiekiai = document.getElementsByClassName("kiekis");
const eiluciuSumos = document.getElementsByClassName("lineTotal");
let rezultatas = document.getElementById("cost");
const mygtukas = document.getElementById("atsakymas");
// 2. Jei eilutes celeje yra neskaitines reiksmes atsikratome siuksliu  Funkcijos nebutina jei laukeliuose yra svarus skaicius
function parseKaina(text) {
  // paliekam tik skaičius ir tašką/kablelį
  // pvz "2.00 eur" -> "2.00"
  const cleaned = text
    .toLowerCase()
    .replace("eur", "")
    .replace(",", ".")
    .trim();
  const value = parseFloat(cleaned);
  return Number.isFinite(value) ? value : 0;
}
// 3. Patogiai issikeliame funkcijas i atskiras dalis
// Pirma funkcija traukia is lenteles masyvo reikalingas reiksmes per cikla
function perskaiciuotiEilutes() {
  for (let i = 0; i < kainos.length; i++) {
    const kaina = parseKaina(kainos[i].textContent);
    const kiekis = Number(kiekiai[i].value);
    const line = kaina * (Number.isFinite(kiekis) ? kiekis : 0);
    // Atvaizduoja eilutes suma
    eiluciuSumos[i].textContent = `${line.toFixed(2)} Eur.`;
  }
}
function perskaiciuotiBendraSuma() {
  let suma = 0;
  for (let i = 0; i < kainos.length; i++) {
    const lineText = eiluciuSumos[i].textContent; // pvz "35.00 eur"
    const line = parseKaina(lineText);
    suma += line;
  }

  // Uz pirmo ciklo ribu isveda bendra kiekio ir kainos visu eiluciu suma
  rezultatas.textContent = `Uzsakymo suma:${suma.toFixed(2)} Eur.`;
}
for (let i = 0; i < kiekiai.length; i++) {
  kiekiai[i].addEventListener("input", perskaiciuotiEilutes);
}
// Pirmo ciklo pabaiga
// Mygtukas Atnaujinti tik po paspaudimo
mygtukas.addEventListener("click", perskaiciuotiBendraSuma);
// Perskaiciuojame automatiskai kai keiciasi kiekis

// Pirmas skaiciavimas uzkrovus puslapi
perskaiciuotiEilutes();
