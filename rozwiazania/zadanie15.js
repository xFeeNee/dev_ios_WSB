// Zadanie 15 - prosty planer zajec
const schedule = [
  { day: "poniedziałek", subject: "Programowanie", room: "A12", online: false, teacher: "dr Kowalski" },
  { day: "wtorek", subject: "Bazy danych", room: "online", online: true, teacher: "mgr Nowak" },
  { day: "czwartek", subject: "Grafika", room: "B03", online: false, teacher: "dr Lis" },
  { day: "piątek", subject: "UX", room: "online", online: true, teacher: "mgr Marek" }
];

function getClassesForDay(day, list) {
  return list.filter((item) => item.day === day);
}

function formatClass(item) {
  const mode = item.online ? "online" : "stacjonarne";
  return `${item.subject} — ${item.room} — ${mode}`;
}

function getOnlineClasses(list) {
  return list.filter((item) => item.online);
}

const chosenDay = "wtorek";
const classesForDay = getClassesForDay(chosenDay, schedule);
const formattedClasses = classesForDay.map(formatClass);
const totalClasses = schedule.length;
const onlineClasses = getOnlineClasses(schedule).map(formatClass);

console.log(`Lacznie w planie tygodnia jest ${totalClasses} zajec.`);
console.log(`Zajecia na ${chosenDay}:`);
formattedClasses.forEach((item) => console.log(`- ${item}`));
console.log("Zajecia online:");
onlineClasses.forEach((item) => console.log(`- ${item}`));