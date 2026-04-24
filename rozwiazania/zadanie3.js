// Zadanie 3 - lista zakupow z priorytetami
const shoppingList = [
  { name: "chleb", quantity: 2, urgent: true, category: "pieczywo" },
  { name: "mleko", quantity: 1, urgent: false, category: "nabial" },
  { name: "jajka", quantity: 10, urgent: true, category: "nabial" },
  { name: "makaron", quantity: 3, urgent: false, category: "produkty sypkie" }
];

const allProducts = shoppingList.map((item) => `${item.name} x${item.quantity}`);
const urgentProducts = shoppingList.filter((item) => item.urgent);
const urgentNamesUpper = urgentProducts.map((item) => item.name.toUpperCase());

console.log("Wszystkie produkty:");
allProducts.forEach((item) => console.log(`- ${item}`));

console.log(`Liczba pozycji pilnych: ${urgentProducts.length}`);
console.log("Nazwy pilnych produktow wielkimi literami:");
urgentNamesUpper.forEach((item) => console.log(`- ${item}`));