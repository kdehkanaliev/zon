// //filmli masla

// class Film {
//   constructor(title, genre, duration, availableSeats) {
//     this.title = title;
//     this.genre = genre;
//     this.duration = duration;
//     this.availableSeats = availableSeats;
//   }

//   getDetails() {
//     return `Film nomi ${this.title},janri ${this.genre}, davomiylig ${this.duration} minut,Bosh orindiqlar soni ${this.availableSeats} ta`;
//   }
//   bookSeats() {
//     if (this.availableSeats > 0) {
//       this.availableSeats--;
//     }
//   }
//   cancelSeat() {
//     this.availableSeats++;
//   }
// }

// let film1 = new Film("gary", "fantastik", 120, 5);
// let film2 = new Film("Novda", "Badiiy", 120, 6);
// let film3 = new Film("Breaking Bad", "realistik", 120, 2);
// let film4 = new Film("Game of Thrones", "fantastik", 120, 7);

// class Theatre {
//   constructor(name, movies = []) {
//     this.name = name;
//     this.movies = movies;
//   }

//   getMovies() {
//     return this.movies;
//   }

//   addMovie(movie) {
//     this.movies.push(movie);
//   }

//   removeMovie(title) {
//     this.movies = this.movies.filter((movie) => movie.title !== title);
//   }

//   searchByGenre(genre) {
//     return this.movies.filter((movie) => movie.genre === genre);
//   }
//   listAvailableMovies() {
//     return this.movies.filter((n) => n.availableSeats > 0);
//   }
// }

// let teatre = new Theatre([]);

// teatre.addMovie(film1);
// teatre.addMovie(film2);
// teatre.addMovie(film3);
// teatre.addMovie(film4);

// class User {
//   constructor(name, bookedMovies) {
//     this.name = name;
//     this.bookedMovies = bookedMovies;
//   }
//   getBookedMovies() {
//     return this.bookedMovies;
//   }

//   bookMovie(title) {
//     const movieToBook = teatre.movies.find((n) => n.title === title);
//     if (movieToBook) {
//       this.bookedMovies.push(movieToBook);
//     } else {
//       console.log("Bunday film topilmadi");
//     }
//   }

//   cancelMovie(movie) {
//     this.bookedMovies = this.bookedMovies.filter((n) => n.title !== movie);
//   }
// }

// let newUser = new User("Kamoliddin", []);

// //students masala
// let students = [
//   {
//     name: "Kamoliddin",
//     grades: [95, 100, 100, 90],
//   },
//   {
//     name: "Jasurbel",
//     grades: [100, 85, 90, 90],
//   },
//   {
//     name: "Ravshanbek",
//     grades: [100, 90, 10, 50],
//   },
// ];

// let newStudents = students;

// let q = students.map((n) => n.grades.reduce((a, b) => a + b, 0));
// for (let i = 0; i < students.length; i++) {
//   newStudents[i].grades = q[i] / students[i].grades.length;
// }

// let uniqueStudents = newStudents.filter((n) => n.grades >= 90);
// uniqueStudents.sort().reverse();

// //Mahsulotlar inventori
// let products = [
//   { id: 1, name: "olma", price: 5, stock: 100 },
//   { id: 2, name: "behi", price: 3, stock: 0 },
//   { id: 3, name: "shaptoli", price: 2, stock: 70 },
//   { id: 4, name: "anjir", price: 9, stock: 10 },
//   { id: 5, name: "anor", price: 10, stock: 50 },
// ];

// let ombordaBori = products.filter((n) => n.stock > 0);
// let c = [];
// sumValue = [];

// for (let i = 0; i < ombordaBori.length; i++) {
//   let name = ombordaBori[i].name;
//   let totalValue = ombordaBori[i].price * ombordaBori[i].stock;
//   c.push({ name: name, totalValue: totalValue });
//   sumValue.push(totalValue);
// }
// c.sort((a, b) => b.totalValue - a.totalValue);

// //kino teati

// let movies = [
//   { title: "gary", totalSeats: 30, reservedSeats: 20 },
//   { title: "Novda", totalSeats: 30, reservedSeats: 29 },
//   { title: "Interstellar", totalSeats: 30, reservedSeats: 25 },
//   { title: "Breaking Bad", totalSeats: 30, reservedSeats: 10 },
// ];

// let boshOrinlar = movies.map((n) => n.totalSeats - n.reservedSeats);
// let i = movies.filter((n) => n.totalSeats - n.reservedSeats > 0);
// i.sort((a, b) => a.reservedSeats - b.reservedSeats);
// console.log(i);

// //So‘zlar tahlili
// let satr = "Salom dunyo, bu ChatGPT misolidir!".split(" ");

// class sumSatr {
//   constructor(word, length) {
//     this.word = word;
//     this.length = length;
//   }
//   addNewWord(word) {
//     this.word = word;
//     this.length = word.length;
//   }
// }

// let forSumSatr = satr.map((n) => (n = new sumSatr(n, n.length)));
// let newSatr = satr
//   .map((n) => (n = new sumSatr(n, n.length)))
//   .sort((a, b) => a.length - b.length)
//   .reverse();
// console.log(newSatr[0]);

// //Palindrom
// let UserText = "Aziza kiyik Salom";
// let checkPalindrom = UserText.split(" ")
//   .map((n) => n.toLowerCase())
//   .filter((n) => n == n.split("").reverse().join(""));
// console.log(checkPalindrom.length);

// //Harflarni hisoblash
// let UserText = "salom alik nimadur";
// let setUserText = [...new Set(UserText)];
// let c = {};

// for (let i = 0; i < setUserText.length; i++) {
//   let q = 0;
//   for (let j = 0; j < UserText.length; j++) {
//     if (UserText[j] === setUserText[i]) {
//       q++;
//     }
//   }
//   c[setUserText[i]] = q;
// }
// let maxLetter = c.sort((a, b) => a - b);

// //Shifrlash
// let UserText = "Salom dunyo, ChatGPT bilan ishlaymiz!"
//   .split("")
//   .filter((n) => n !== " ")
//   .map((n) => n.charCodeAt());
// console.log(
//   UserText.filter((_, i) => i % 2 === 1)
//     .reverse()
//     .join("")
// );
