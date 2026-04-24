// Zadanie 7 - rejestr napraw w serwisie
const repairs = [
  { id: 1, client: "Anna", device: "laptop", status: "nowe", priority: "wysoki" },
  { id: 2, client: "Piotr", device: "telefon", status: "w trakcie", priority: "sredni" },
  { id: 3, client: "Ola", device: "tablet", status: "zakończone", priority: "niski" }
];

const repairIdToFind = 2;
const foundRepair = repairs.find((repair) => repair.id === repairIdToFind);

const updatedRepairs = repairs.map((repair) =>
  repair.id === repairIdToFind ? { ...repair, status: "gotowe do odbioru" } : repair
);

const inProgressCount = repairs.filter((repair) => repair.status === "w trakcie").length;

console.log("Znalezione zgloszenie:", foundRepair);
console.log("Oryginalna tablica:", repairs);
console.log("Zaktualizowana tablica:", updatedRepairs);
console.log(`Liczba zgloszen w trakcie: ${inProgressCount}`);