// Zadanie 14 - lista to do ze statusem
let todos = [
  { id: 1, title: "Oddać projekt", done: false, priority: "wysoki" },
  { id: 2, title: "Przeczytać rozdział", done: true, priority: "niski" },
  { id: 3, title: "Przygotować prezentację", done: false, priority: "sredni" }
];

function addTodo(list, newTodo) {
  return [...list, newTodo];
}

function markTodoDone(list, id) {
  return list.map((todo) => (todo.id === id ? { ...todo, done: true } : todo));
}

function getPendingTodos(list) {
  return list.filter((todo) => !todo.done);
}

function printTodos(label, list) {
  console.log(label);
  list.forEach((todo) => console.log(`- ${todo.id}: ${todo.title} (${todo.done ? "zrobione" : "do zrobienia"})`));
}

const afterAdd = addTodo(todos, { id: 4, title: "Kupic notatnik", done: false, priority: "sredni" });
const afterUpdate = markTodoDone(afterAdd, 1);
const pendingTodos = getPendingTodos(afterUpdate);

printTodos("Oryginalna lista:", todos);
printTodos("Po dodaniu zadania:", afterAdd);
printTodos("Po oznaczeniu jako wykonane:", afterUpdate);
printTodos("Zadania niewykonane:", pendingTodos);