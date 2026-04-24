// Zadanie 2 - kalkulator budzetu tygodniowego
const expenses = [55, 43.22, 9.99, 27, 62.3, 13, 33.5];

const totalExpenses = expenses.reduce((sum, expense) => sum + expense, 0);
const averageExpense = totalExpenses / expenses.length;
const maxExpense = Math.max(...expenses);
const budgetState = averageExpense > 30 ? "wysoki" : "umiarkowany";

console.log(`Suma wydatkow: ${totalExpenses.toFixed(2)} zl`);
console.log(`Sredni wydatek: ${averageExpense.toFixed(2)} zl`);
console.log(`Najwiekszy wydatek: ${maxExpense.toFixed(2)} zl`);
console.log(`Ocena budzetu: ${budgetState}`);