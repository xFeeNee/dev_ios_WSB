// Zadanie 1 - wizytówka użytkownika
const user = {
  firstName: "Filip",
  lastName: "En",
  city: "Trzebinia",
  age: 26,
  fieldOfStudy: "informatyka",
  favoriteLanguage: "TypeScript"
};

const fullName = `${user.firstName} ${user.lastName}`;
console.log(fullName);

const profileMessage = `Uzytkownik mieszka w ${user.city} i studiuje ${user.fieldOfStudy}.`;
console.log(profileMessage);

const ageMessage = user.age >= 18 ? "Uzytkownik jest pelnoletni." : "Uzytkownik jest niepelnoletni.";
console.log(ageMessage);

const languageMessage = `Ulubiony jezyk programowania to ${user.favoriteLanguage}.`;
console.log(languageMessage);