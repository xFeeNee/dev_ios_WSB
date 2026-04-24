// Zadanie 9 - prosty koszyk sklepu
const cart = [
  { name: "Chleb", price: 4.5, quantity: 2, category: "pieczywo" },
  { name: "Ser", price: 9.9, quantity: 1, category: "nabial" },
  { name: "Sok", price: 6.2, quantity: 3, category: "napoje" }
];

const discountThreshold = 30;
const discountPercent = 10;

const itemValues = cart.map((item) => ({
  ...item,
  total: item.price * item.quantity
}));

const itemDescriptions = itemValues.map((item) => `${item.quantity} x ${item.name}`);
const cartTotal = itemValues.reduce((sum, item) => sum + item.total, 0);

let finalTotal = cartTotal;
let discountValue = 0;

if (cartTotal > discountThreshold) {
  discountValue = cartTotal * (discountPercent / 100);
  finalTotal = cartTotal - discountValue;
}

console.log("Pozycje w koszyku:");
itemDescriptions.forEach((item) => console.log(`- ${item}`));
console.log(`Suma przed rabatem: ${cartTotal.toFixed(2)} zl`);
console.log(`Rabat: ${discountValue.toFixed(2)} zl`);
console.log(`Suma po rabacie: ${finalTotal.toFixed(2)} zl`);