"use strict";

/*
  JavaScript Code Challenge Questions — 30 Complete Solutions
  Run with:
    node "JavaScript 30 Basic Code Challenges Solutions.js"
*/

// =========================================================
// Section 1: console.log & Comments — Questions 1-5
// =========================================================

// 1) Print a message.
console.log("1:", "Hello JavaScript World");

// 2) This is a single-line comment.
/*
  This is a multi-line comment.
  It can explain more than one line of code.
*/
console.log("2:", "Comments do not appear in the output.");

// 3) Log name, age, and country in one line.
const myName = "Nader";
const myAge = 22;
const myCountry = "Palestine";
console.log("3:", myName, myAge, myCountry);

// 4) String + number causes string concatenation.
const answer04 = "5" + 5;
console.log("4:", answer04); // "55"

// 5) Addition happens first, then string concatenation.
const answer05 = 10 + 20 + "30";
console.log("5:", answer05); // "3030"

// =========================================================
// Section 2: var, let, const — Questions 6-10
// =========================================================

// 6) var can be redeclared in the same scope.
var xVar = 5;
var xVar = 10;
console.log("6:", xVar); // 10

// 7) let cannot be redeclared in the same scope.
let xLet = 5;
xLet = 10; // Reassignment is allowed.
console.log("7:", xLet);

/*
  This invalid example must remain commented because it is a SyntaxError:

  let value = 5;
  let value = 10; // SyntaxError: Identifier 'value' has already been declared
*/

// 8) A const value cannot be reassigned.
const PI = 3.14;
let answer08;
try {
  // Using eval lets this file demonstrate the error without failing to parse.
  eval("PI = 3.14159");
} catch (error) {
  answer08 = error.name;
}
console.log("8:", PI, answer08); // 3.14, TypeError

// 9) Global/function scope compared with block scope.
var globalMessage = "I am available outside the block";
let blockScopeResult;
{
  var functionScoped = "var escapes the block";
  let blockScoped = "let stays inside the block";
  blockScopeResult = blockScoped;
}
console.log("9:", globalMessage, functionScoped, blockScopeResult);

/*
  console.log(blockScoped);
  The previous line would throw ReferenceError because blockScoped exists
  only inside the block.
*/

// 10) Reassigning city throws TypeError.
const city = "Paris";
let answer10;
try {
  eval('city = "London"');
} catch (error) {
  answer10 = error.name;
}
console.log("10:", city, answer10); // Paris, TypeError

// =========================================================
// Section 3: Data Types — Questions 11-15
// =========================================================

// 11) Five common data types.
const numberValue = 25;
const stringValue = "JavaScript";
const booleanValue = true;
let undefinedValue;
const nullValue = null;

console.log(
  "11:",
  numberValue,
  stringValue,
  booleanValue,
  undefinedValue,
  nullValue,
);

// 12) Print the type of each value.
const answer12 = [
  typeof numberValue,
  typeof stringValue,
  typeof booleanValue,
  typeof undefinedValue,
  typeof nullValue,
];
console.log("12:", ...answer12);

// 13) typeof null is "object" because of a historical JavaScript behavior.
const answer13 = typeof null;
console.log("13:", answer13); // object

// 14) Array and its second value.
const colors = ["red", "green", "blue"];
console.log("14:", colors[1]); // green

// 15) Object and one property.
const person = {
  name: "Lina",
  age: 25,
  job: "Developer",
};
console.log("15:", person, person.job);

// =========================================================
// Section 4: Arithmetic Operators — Questions 16-20
// =========================================================

// 16) Arithmetic expression.
const answer16 = (15 + 3) * 2 - 8 / 4;
console.log("16:", answer16); // 34

// 17) Check even or odd with modulus.
function evenOrOdd(number) {
  return number % 2 === 0 ? "even" : "odd";
}
console.log("17:", evenOrOdd(7)); // odd

// 18) Sum, difference, and product.
function calculateTwoNumbers(a, b) {
  return {
    sum: a + b,
    difference: a - b,
    product: a * b,
  };
}
const answer18 = calculateTwoNumbers(10, 4);
console.log("18:", answer18);

// 19) Multiplication has higher precedence than addition.
const answer19 = 5 + 10 * 2;
console.log("19:", answer19); // 25

// 20) Increment in three different ways.
let incrementExample = 0;
incrementExample++;
++incrementExample;
incrementExample += 1;
console.log("20:", incrementExample); // 3

// =========================================================
// Section 5: Assignment Operators — Questions 21-24
// =========================================================

// 21) Use +=, -=, *=, /=, and %=.
let num = 10;
num += 5; // 15
num -= 3; // 12
num *= 2; // 24
num /= 4; // 6
num %= 4; // 2
const answer21 = num;
console.log("21:", answer21);

// 22) Final value: ((5 + 10 - 3) * 2) = 24.
let x = 5;
x += 10;
x -= 3;
x *= 2;
const answer22 = x;
console.log("22:", answer22); // 24

// 23) Concatenate strings using +=.
let sentence = "JavaScript";
sentence += " is fun";
console.log("23:", sentence);

// 24) Square a number using **=.
let squareNumber = 6;
squareNumber **= 2;
console.log("24:", squareNumber); // 36

// =========================================================
// Section 6: Comparison Operators — Questions 25-28
// =========================================================

// 25) == converts types; === compares type and value.
const answer25 = {
  looseEquality: 5 == "5",
  strictEquality: 5 === "5",
};
console.log("25:", answer25);

// 26) true then false.
const answer26 = [5 == "5", 5 === "5"];
console.log("26:", ...answer26);

// 27) Greater than 10 and less than 50.
function isBetweenTenAndFifty(number) {
  return number > 10 && number < 50;
}
console.log("27:", isBetweenTenAndFifty(30)); // true

// 28) != converts types; !== also compares the types.
const answer28 = [10 != "10", 10 !== "10"];
console.log("28:", ...answer28); // false, true

// =========================================================
// Section 7: Logical & String Operators — Questions 29-30
// =========================================================

// 29) Age between 18 and 60 inclusive.
function isWorkingAge(age) {
  return age >= 18 && age <= 60;
}
console.log("29:", isWorkingAge(25)); // true

// 30) Combine strings with + and with a template literal.
const firstText = "JavaScript";
const secondText = "is fun";
const usingPlus = firstText + " " + secondText;
const usingTemplateLiteral = `${firstText} ${secondText}`;
console.log("30:", usingPlus, usingTemplateLiteral);

module.exports = {
  answer04,
  answer05,
  xVar,
  xLet,
  PI,
  answer08,
  answer10,
  answer12,
  answer13,
  colors,
  person,
  answer16,
  evenOrOdd,
  calculateTwoNumbers,
  answer18,
  answer19,
  incrementExample,
  answer21,
  answer22,
  sentence,
  squareNumber,
  answer25,
  answer26,
  isBetweenTenAndFifty,
  answer28,
  isWorkingAge,
  usingPlus,
  usingTemplateLiteral,
};
