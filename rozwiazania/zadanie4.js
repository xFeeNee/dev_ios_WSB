// Zadanie 4 - decyzja: co zabrac na uczelnie
const hasLaptop = true;
const hasCharger = false;
const hasNotebook = true;
const hasStudentId = true;
const dayType = "laboratorium";

const isReady = hasLaptop && hasNotebook && hasStudentId;

if (isReady) {
  console.log("Student jest gotowy na zajecia.");
} else {
  console.log("Student nie jest jeszcze gotowy na zajecia.");
}

const readinessMessage = isReady ? "Status: gotowy" : "Status: niegotowy";
console.log(readinessMessage);

!hasCharger && console.log("Ostrzezenie: brak ladowarki.");

const dayMessage = dayType === "laboratorium"
  ? "Dzisiaj sa zajecia laboratoryjne."
  : "Dzisiaj jest wyklad.";
console.log(dayMessage);

console.log(hasStudentId ? "Legitymacja jest spakowana." : "Brakuje legitymacji studenckiej.");