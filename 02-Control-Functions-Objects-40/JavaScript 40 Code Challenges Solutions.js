"use strict";

/*
  JavaScript 40 Code Challenges — Complete Solutions
  Topics: control structures, functions, objects, and arrays.
  Run with: node "JavaScript 40 Code Challenges Solutions.js"
*/

// =========================================================
// A) Control Structures
// =========================================================

// 1) child / teen / adult
function getAgeStatus(age) {
  if (age < 13) {
    return "child";
  } else if (age < 18) {
    return "teen";
  }
  return "adult";
}

// 2) x = 0 is falsy, so the output is "falsy".
function getTruthinessLabel(value) {
  if (value) {
    return "truthy";
  }
  return "falsy";
}

// 3) positive / negative / zero
function getNumberSign(num) {
  if (num > 0) {
    return "positive";
  } else if (num < 0) {
    return "negative";
  }
  return "zero";
}

// 4) Loose equality and strict equality
function compareValues(a, b) {
  return {
    looseMessage: a == b ? "a == b is true" : "a == b is false",
    strictMessage: a === b ? "a === b is true" : "a === b is false",
  };
}

// 5) Grade from 0 to 100
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  }
  return "F";
}

// 6) temp = 30 must be "warm".
function getTemperatureLabel(temp) {
  if (temp > 30) {
    return "hot";
  } else if (temp > 20) {
    return "warm";
  }
  return "cold";
}

// 7) even / odd
function getParity(n) {
  if (n % 2 === 0) {
    return "even";
  }
  return "odd";
}

// 8) Edit permission
function getEditPermission(user) {
  if (
    (user.role === "admin" || user.role === "editor") &&
    user.active === true
  ) {
    return "can-edit";
  }
  return "cannot-edit";
}

// 9) Sum 1..100 with a for loop
function sumFromOneToHundred() {
  let sum = 0;
  for (let i = 1; i <= 100; i += 1) {
    sum += i;
  }
  return sum;
}

// 10) Count from 5 down to 1 with a while loop
function countdownFromFive() {
  const numbers = [];
  let number = 5;
  while (number >= 1) {
    numbers.push(number);
    number -= 1;
  }
  return numbers;
}

// 11) do...while runs at least once
function countToThreeWithDoWhile() {
  const values = [];
  let count = 0;
  do {
    count += 1;
    values.push(count);
  } while (count < 3);
  return values;
}

// 12) First ten multiples of 3
function firstTenMultiplesOfThree() {
  const multiples = [];
  for (let i = 1; i <= 10; i += 1) {
    multiples.push(i * 3);
  }
  return multiples;
}

// 13) Fixed loop: i must be incremented.
function fixedWhileLoop() {
  const values = [];
  let i = 0;
  while (i < 3) {
    values.push(i);
    i += 1;
  }
  return values;
}

// 14) Factorial
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}

// 15) Build "#####" with a loop
function buildHashes() {
  let result = "";
  for (let i = 0; i < 5; i += 1) {
    result += "#";
  }
  return result;
}

// 16) Divisible by both 2 and 5 in 1..50
function countDivisibleByTwoAndFive() {
  let count = 0;
  for (let i = 1; i <= 50; i += 1) {
    if (i % 2 === 0 && i % 5 === 0) {
      count += 1;
    }
  }
  return count;
}

// 17) Weekday / weekend
function getDayType(day) {
  switch (day) {
    case "Mon":
    case "Tue":
    case "Wed":
    case "Thu":
    case "Fri":
      return "weekday";
    case "Sat":
    case "Sun":
      return "weekend";
    default:
      return "unknown";
  }
}

// 18) Month number to season
function getSeason(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return "Winter";
    case 3:
    case 4:
    case 5:
      return "Spring";
    case 6:
    case 7:
    case 8:
      return "Summer";
    case 9:
    case 10:
    case 11:
      return "Autumn";
    default:
      return "Invalid month";
  }
}

// 19) color = "green" reaches default, so the output is "go".
function getTrafficInstruction(color) {
  switch (color) {
    case "red":
      return "stop";
    case "yellow":
      return "slow";
    default:
      return "go";
  }
}

// 20) Command switch
function start() {
  return "started";
}

function stop() {
  return "stopped";
}

function pause() {
  return "paused";
}

function executeCommand(command) {
  switch (command) {
    case "start":
      return start();
    case "stop":
      return stop();
    case "pause":
      return pause();
    default:
      return "unknown";
  }
}

// =========================================================
// B) Functions
// =========================================================

// 21) Function Declaration
function add(a, b) {
  return a + b;
}

// 22) Function Expression
const greet = function (name) {
  return `Hello, ${name}`;
};

// 23) Anonymous function passed to setTimeout
function logDoneAfter500ms(logger = console.log) {
  return setTimeout(function () {
    logger("done");
  }, 500);
}

// 24) Hoisting comparison
function demonstrateHoisting() {
  const result = {
    declaredBeforeDefinition: declared(),
    expressedBeforeAssignment: "",
    expressedAfterAssignment: "",
  };

  try {
    result.expressedBeforeAssignment = expressed();
  } catch (error) {
    result.expressedBeforeAssignment = error.name;
  }

  function declared() {
    return "A";
  }

  const expressed = function () {
    return "B";
  };

  result.expressedAfterAssignment = expressed();
  return result;
}

/*
  Explanation for challenge 24:
  - declared() works before its declaration because function declarations
    are hoisted with their function body.
  - expressed() throws ReferenceError before the const assignment because
    the variable is in the temporal dead zone.
*/

// 25) Boolean isEven
function isEven(n) {
  return n % 2 === 0;
}

// 26) Default exponent
function pow(base, exp = 2) {
  return base ** exp;
}

// 27) Default last name and trim
function formatName(first, last = "") {
  return `${first} ${last}`.trim();
}

// 28) Safe division
function safeDivide(a, b = 1) {
  if (b === 0) {
    return "∞";
  }
  return a / b;
}

// 29) Discount with a default of 10%
function applyDiscount(price, percent = 10) {
  return price - price * (percent / 100);
}

// 30) Repeat text without arrays
function repeatText(text, times = 1) {
  let result = "";
  for (let i = 0; i < times; i += 1) {
    result += text;
  }
  return result;
}

// =========================================================
// C) Objects & Arrays
// =========================================================

// 31) Object literal
function createBook() {
  const book = {
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
  };
  return book;
}

// 32) Add pages, then delete year
function changeBookProperties() {
  const book = createBook();
  book.pages = 464;
  const afterAddingPages = { ...book };
  delete book.year;
  const afterDeletingYear = { ...book };
  return { afterAddingPages, afterDeletingYear };
}

// 33) Full name from an object
function fullName(user) {
  return `${user.first} ${user.last}`;
}

// 34) Update age and retain snapshots for logging
function updatePersonAge(person, newAge) {
  const before = { ...person };
  person.age = newAge;
  const after = { ...person };
  return { before, after };
}

// 35) Toggle theme with if
function toggleTheme(settings) {
  if (settings.theme === "light") {
    settings.theme = "dark";
  } else {
    settings.theme = "light";
  }
  return settings;
}

// 36) push, shift, and length
function updateNums() {
  const nums = [5, 2, 9, 1];
  nums.push(10);
  nums.shift();
  return { nums, length: nums.length };
}

// 37) Alphabetical sorting
function sortLetters() {
  const letters = ["b", "a", "c"];
  letters.sort();
  return letters;
}

// 38) Numeric ascending sorting
function sortScores() {
  const scores = [40, 100, 1, 5, 25, 10];
  scores.sort((a, b) => a - b);
  return scores;
}

// 39) Insert with splice
function insertBlue() {
  const colors = ["red", "green"];
  colors.splice(1, 0, "blue");
  return colors;
}

// 40) Remove two items from index 1
function removeCities() {
  const cities = ["Cairo", "Dubai", "Amman", "Doha", "Riyadh"];
  cities.splice(1, 2);
  return cities;
}

function runExamples() {
  console.log("1:", getAgeStatus(16)); // teen
  console.log("2:", getTruthinessLabel(0)); // falsy
  console.log("3:", getNumberSign(-5)); // negative

  const comparison = compareValues("10", 10);
  console.log("4:", comparison.looseMessage, comparison.strictMessage);

  console.log("5:", getGrade(85)); // B
  console.log("6:", getTemperatureLabel(30)); // warm
  console.log("7:", getParity(7)); // odd
  console.log(
    "8:",
    getEditPermission({ role: "editor", active: true }),
  ); // can-edit
  console.log("9:", sumFromOneToHundred()); // 5050
  console.log("10:", ...countdownFromFive()); // 5 4 3 2 1
  console.log("11:", ...countToThreeWithDoWhile()); // 1 2 3
  console.log("12:", ...firstTenMultiplesOfThree());
  console.log("13:", ...fixedWhileLoop()); // 0 1 2
  console.log("14:", factorial(5)); // 120
  console.log("15:", buildHashes()); // #####
  console.log("16:", countDivisibleByTwoAndFive()); // 5
  console.log("17:", getDayType("Sat")); // weekend
  console.log("18:", getSeason(7)); // Summer
  console.log("19:", getTrafficInstruction("green")); // go
  console.log("20:", executeCommand("start")); // started
  console.log("21:", add(4, 6)); // 10
  console.log("22:", greet("Nader")); // Hello, Nader
  logDoneAfter500ms((message) => console.log("23:", message));
  console.log("24:", demonstrateHoisting());

  const number = 8;
  if (isEven(number)) {
    console.log("25: even");
  } else {
    console.log("25: odd");
  }

  console.log("26:", pow(5), pow(2, 3)); // 25 8
  console.log("27:", formatName("Nader"), formatName("Nader", "Hantash"));
  console.log("28:", safeDivide(10), safeDivide(10, 0)); // 10 ∞
  console.log("29:", applyDiscount(100), applyDiscount(100, 20)); // 90 80
  console.log("30:", repeatText("Hi", 3)); // HiHiHi

  const book = createBook();
  console.log("31:", book.title);
  console.log("32:", changeBookProperties());
  console.log("33:", fullName({ first: "Nader", last: "Hantash" }));
  console.log("34:", updatePersonAge({ name: "Lina", age: 25 }, 26));
  console.log("35:", toggleTheme({ theme: "light", lang: "en" }));
  console.log("36:", updateNums());
  console.log("37:", sortLetters());
  console.log("38:", sortScores());
  console.log("39:", insertBlue());
  console.log("40:", removeCities());
}

if (require.main === module) {
  runExamples();
}

module.exports = {
  getAgeStatus,
  getTruthinessLabel,
  getNumberSign,
  compareValues,
  getGrade,
  getTemperatureLabel,
  getParity,
  getEditPermission,
  sumFromOneToHundred,
  countdownFromFive,
  countToThreeWithDoWhile,
  firstTenMultiplesOfThree,
  fixedWhileLoop,
  factorial,
  buildHashes,
  countDivisibleByTwoAndFive,
  getDayType,
  getSeason,
  getTrafficInstruction,
  executeCommand,
  add,
  greet,
  logDoneAfter500ms,
  demonstrateHoisting,
  isEven,
  pow,
  formatName,
  safeDivide,
  applyDiscount,
  repeatText,
  createBook,
  changeBookProperties,
  fullName,
  updatePersonAge,
  toggleTheme,
  updateNums,
  sortLetters,
  sortScores,
  insertBlue,
  removeCities,
  runExamples,
};
