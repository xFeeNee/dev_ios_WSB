// Zadanie 5 - generator planu dnia
const defaultTasks = ["zajecia", "zakupy", "trening"];

function createDayPlan(name, tasks = defaultTasks) {
  const numberedTasks = tasks.map((task, index) => `${index + 1}. ${task}`);
  return `${name} ma dzisiaj ${tasks.length} zadania: ${numberedTasks.join(", ")}.`;
}

console.log(createDayPlan("Ola"));
console.log(createDayPlan("Piotr", ["praca", "siłownia", "nauka"]));
console.log(createDayPlan("Ania", ["projekt", "spacer"]));