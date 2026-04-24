// Zadanie 10 - dziennik aktywnosci sportowej
const activities = [
  { type: "bieg", minutes: 35, calories: 320, intensity: "wysoka" },
  { type: "rower", minutes: 50, calories: 410, intensity: "srednia" },
  { type: "spacer", minutes: 20, calories: 90, intensity: "niska" },
  { type: "siłownia", minutes: 60, calories: 450, intensity: "wysoka" }
];

const totalMinutes = activities.reduce((sum, activity) => sum + activity.minutes, 0);
const totalCalories = activities.reduce((sum, activity) => sum + activity.calories, 0);
const longerActivities = activities.filter((activity) => activity.minutes > 30);
const mostCaloricActivity = activities.reduce((best, activity) =>
  activity.calories > best.calories ? activity : best
);

const report = `W tygodniu zrobiono ${activities.length} aktywnosci, laczny czas to ${totalMinutes} minut, a spalono ${totalCalories} kcal. Najbardziej kaloryczny trening to ${mostCaloricActivity.type} (${mostCaloricActivity.calories} kcal).`;

console.log(report);
console.log("Aktywnosci dluzsze niz 30 minut:");
longerActivities.forEach((activity) => console.log(`- ${activity.type} (${activity.minutes} min, ${activity.intensity})`));