// Zadanie 11 - podzial kosztow wyjazdu
const tripCosts = [
  { label: "nocleg", amount: 420, paidBy: "Anna" },
  { label: "paliwo", amount: 260, paidBy: "Piotr" },
  { label: "jedzenie", amount: 180, paidBy: "Anna" },
  { label: "bilety", amount: 140, paidBy: "Ola" }
];

const totalTripCost = tripCosts.reduce((sum, cost) => sum + cost.amount, 0);

const costsByPerson = tripCosts.reduce((summary, cost) => {
  summary[cost.paidBy] = (summary[cost.paidBy] || 0) + cost.amount;
  return summary;
}, {});

const people = Object.keys(costsByPerson);
const equalShare = totalTripCost / people.length;

const settlement = people.map((person) => ({
  person,
  paid: costsByPerson[person],
  balance: Number((costsByPerson[person] - equalShare).toFixed(2))
}));

const topPayer = settlement.reduce((best, current) =>
  current.paid > best.paid ? current : best
);

console.log(`Calkowity koszt wyjazdu: ${totalTripCost.toFixed(2)} zl`);
console.log(`Najwiecej zaplacil: ${topPayer.person} (${topPayer.paid.toFixed(2)} zl)`);
console.log(`Rowny udzial na osobe: ${equalShare.toFixed(2)} zl`);
console.log("Rozbicie na osoby:");
settlement.forEach((item) => {
  const direction = item.balance >= 0 ? "powinien otrzymac" : "powinien oddac";
  console.log(`- ${item.person}: zaplacil ${item.paid.toFixed(2)} zl, ${direction} ${Math.abs(item.balance).toFixed(2)} zl`);
});