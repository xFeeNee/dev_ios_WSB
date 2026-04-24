// Zadanie 6 - katalog filmow do obejrzenia
const movies = [
  { title: "Arrival", category: "sci-fi", rating: 8.1, watched: true, year: 2016 },
  { title: "Whiplash", category: "drama", rating: 8.5, watched: false, year: 2014 },
  { title: "Dune", category: "sci-fi", rating: 8.0, watched: false, year: 2021 },
  { title: "Inside Out", category: "animation", rating: 8.1, watched: true, year: 2015 }
];

const notWatchedMovies = movies.filter((movie) => !movie.watched);
const highRatedMovies = movies.filter((movie) => movie.rating > 8.0);
const notWatchedTitles = notWatchedMovies.map((movie) => movie.title);
const highRatedTitles = highRatedMovies.map((movie) => movie.title);

console.log("Filmy jeszcze nieobejrzane:");
notWatchedMovies.forEach((movie) => console.log(`- ${movie.title} (${movie.category}, ${movie.year})`));

console.log("Filmy z ocena powyzej 8.0:");
highRatedMovies.forEach((movie) => console.log(`- ${movie.title} (${movie.rating})`));

console.log(`Tytuly nieobejrzanych: ${notWatchedTitles.join(", ")}`);
console.log(`Tytuly wysoko ocenianych: ${highRatedTitles.join(", ")}`);