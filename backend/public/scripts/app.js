import { fetchImg } from "./api.js";

let adoptedCount = 0;
let rejectedCount = 0;
const adoptedAnimals = [];
let currentAnimal = null;

nextAnimal();

function updateCounters() {
  const total = adoptedCount + rejectedCount;
  const rate = total > 0 ? Math.round((adoptedCount / total) * 100) : 0;
  document.getElementById("adoptedCount").textContent = adoptedCount;
  document.getElementById("rejectedCount").textContent = rejectedCount;
  document.getElementById("adoptionRate").textContent = rate + "%";
}

function showAnimal(animal) {
  const card = document.getElementById("animalCard");
  // fade out existing
  card.classList.add("fade-out");

  setTimeout(() => {
    // change content
    document.getElementById("animalImage").src = animal.image;
    document.getElementById("animalImage").alt = animal.name;
    document.getElementById("animalName").textContent = animal.name;
    document.getElementById("ugliness").textContent = animal.ugliness;
    document.getElementById("charisma").textContent = animal.charisma;
    document.getElementById("specialPower").textContent = animal.specialPower;

    // apply shake if very ugly
    if (animal.ugliness > 90) {
      card.classList.add("shake");
      setTimeout(() => card.classList.remove("shake"), 500);
    }

    // fade back in
    card.classList.remove("fade-out");
    card.classList.add("fade-in");
    setTimeout(() => card.classList.remove("fade-in"), 500);
  }, 300);

  currentAnimal = animal;
}

async function nextAnimal() {
  const animal = await fetchImg();
  console.log(animal);
  showAnimal(animal);
}

function handleAdopt() {
  if (!currentAnimal) return;
  adoptedCount += 1;
  adoptedAnimals.push(currentAnimal);
  updateCounters();
  nextAnimal();
}

function handlePass() {
  if (!currentAnimal) return;
  rejectedCount += 1;
  updateCounters();
  nextAnimal();
}

// wire events once DOM loaded
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("adoptBtn").addEventListener("click", handleAdopt);
  document.getElementById("passBtn").addEventListener("click", handlePass);
  document.getElementById("skipBtn").addEventListener("click", nextAnimal);
  nextAnimal();
});
