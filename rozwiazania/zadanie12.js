// Zadanie 12 - wyszukiwarka kontaktow
const contacts = [
  { name: "Anna Nowak", phone: "500-100-200", city: "Katowice", favorite: true, nickname: "Ania" },
  { name: "Piotr Lis", phone: "501-300-700", city: "Sosnowiec", favorite: false, nickname: "Piter" },
  { name: "Ola Marek", phone: "502-400-900", city: "Katowice", favorite: true, nickname: "Ola" }
];

function getContactsByCity(city, list) {
  return list.filter((contact) => contact.city === city);
}

function getFavoriteContacts(list) {
  return list.filter((contact) => contact.favorite);
}

function searchContactsByNamePart(fragment, list) {
  const normalizedFragment = fragment.toLowerCase();
  return list.filter((contact) => contact.name.toLowerCase().includes(normalizedFragment));
}

function formatContacts(list) {
  return list.map((contact) => `${contact.name} — ${contact.phone}`);
}

console.log("Kontakty z Katowic:");
formatContacts(getContactsByCity("Katowice", contacts)).forEach((item) => console.log(`- ${item}`));

console.log("Ulubione kontakty:");
formatContacts(getFavoriteContacts(contacts)).forEach((item) => console.log(`- ${item}`));

console.log("Kontakty z fragmentem nazwy 'an':");
formatContacts(searchContactsByNamePart("an", contacts)).forEach((item) => console.log(`- ${item}`));