// Zadanie 8 - system ocen studentow
const PASS_THRESHOLD = 3.0;

function evaluateGrades(grades) {
  const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
  const passed = average >= PASS_THRESHOLD;
  const status = passed ? "zaliczone" : "niezaliczone";

  let classification = "dostateczny";
  if (average >= 4.75) {
    classification = "bardzo dobry";
  } else if (average >= 4.0) {
    classification = "dobry";
  } else if (average >= 3.5) {
    classification = "plus dostateczny";
  }

  return {
    average: Number(average.toFixed(2)),
    passed,
    status,
    classification
  };
}

const result = evaluateGrades([3.0, 4.0, 5.0, 3.5, 4.5]);
console.log(result);