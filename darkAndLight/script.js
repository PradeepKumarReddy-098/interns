// let a = 10;
// let b = "abe";
// let isBool = true;

// const c = 20;
// const d = "askdj";
// const isTrue = false;

// a = "Name";
// console.log(a);
// console.log(b);

// if (isTrue) {
//   console.log("This is True block");
// } else {
//   console.log("This is Flase block");
// }

// function sayHello() {
//   console.log("HI, I'm Calling from function sayhello");
// }

// sayHello();

// let isDarkMode = false;
// function onChangeModeBtn() {
//   if (isDarkMode) {
//     container.classList.remove("dark");
//     container.classList.add("light");
//     modeBtn.textContent = "Dark Mode";
//     isDarkMode = false;
//   } else {
//     container.classList.remove("light");
//     container.classList.add("dark");
//     modeBtn.textContent = "Light Mode";
//     isDarkMode = true;
//   }
// }

// const modeBtn = document.getElementById("modeBtn");
// const container = document.getElementById("containsContainer");

// modeBtn.addEventListener("click", onChangeModeBtn);

// let n = 10;
// let m = 10.5;
// let s = "Hello";
// let a = true;
// let b;
// let e = null;
// let big = 654491650446515694616594165421n;

// console.log(typeof n);
// console.log(typeof m);
// console.log(typeof s);
// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof e);

// let arr = [10, 20, "array", "a"];
// let userName = {
//   name: "john",
//   age: 20,
//   isActive: true,
// };

// function decleration
// function add(a, b) {
//   return a + b;
// }

// // function expressions
// const add1 = function (a, b) {
//   return a + b;
// };

// // arrow functions
// const add2 = (a, b) => a + b;
// console.log(add(2, 3));

// let fruits = ["apple", "banana", "mango"];
// console.log(fruits[1]);
// console.log(fruits.length);
// fruits[1] = "orange";
// console.log(fruits);

// fruits.push("grapes");
// console.log(fruits);

// fruits.push(2);
// console.log(fruits);

// fruits.pop();
// console.log(fruits);

// fruits.shift();
// console.log(fruits);

// fruits.unshift("banana");
// console.log(fruits);

// let n = 5;
// for (let i = 1; i < n; i++) {
//   console.log(i + " logging");
// }

// let bool = false;
// while (bool) {
//   bool = false;
//   console.log("logging form while loop");
// }

// do {
//   console.log("logging form do while loop");
// } while (bool);

// console.log(10 + "Hello");
// console.log(10 + "10");
// console.log(10 - "adsf");

// function greet(morningMessage) {
//   console.log("Hi user");
//   morningMessage();
// }

// function morningMessage() {
//   console.log("Good Morning");
// }

// greet(morningMessage);

// let numbers = [1, 2, 3, 4, 5];

// numbers.forEach((i) => console.log(i));

// let doubledNums = numbers.map((n) => n * 2);
// console.log(doubledNums);
// console.log(numbers);

// let filterdnums = numbers.filter((n) => n % 2 === 0);
// console.log(filterdnums);

// console.log(10 === "10");
// console.log(10 == "10");

// let person = {
//   name: "John",
//   age: 20,
//   isActive: true,
//   skills: ["Python", "java script", "HTML"],
//   greet: function () {
//     console.log("Hello, JOhn");
//   },
// };

// console.log(person.age);
// console.log(person["name"]);

// person.city = "Hyderabad";
// console.log(person);
// delete person.skills;

// console.log(person);

// let student = [
//   { name: "Ravi", marks: 50 },
//   { name: "Priya", marks: 40 },
//   { name: "Arun", marks: 60 },
// ];

// let names = student.map((o) => o.name);
// console.log(names);

// let arr1 = [10, 20, 320, 450];
// let arr2 = [50, 100, 250];

// let allArr = [...arr1, ...arr2, 10, 50, 30];
// console.log(allArr);

// let user = { name: "john", age: 20 };

// let updateUser = { ...user, city: "Delhi", name: "james" };
// console.log(user);
// console.log(updateUser);

// function abc() {
//   console.log("showing after 5 seconds");
// }

// function xyz() {
//   if (count > 3) {
//     clearInterval(timderId);
//   }
//   count++;
//   console.log("showing each second");
// }

// const timderId = setTimeout(abc, 5000);

// clearTimeout(timderId);

// let count = 1;

// const timderId = setInterval(xyz, 2000);

// console.log("1.Logging");
// console.log("2.Logging");
// console.log("3.Logging");

// console.log("1. Logging");
// setTimeout(() => console.log("2. Logging"), 1000);
// console.log("3. logging");

// const examResult = new Promise((resolve, reject) => {
//   const marks = 75;

//   setTimeout(() => {
//     if (marks >= 50) {
//       resolve("Student is passed with marks " + marks);
//     } else {
//       reject("Failed with " + marks);
//     }
//   }, 2000);
// });

// examResult
//   .then((msg) => console.log(msg))
//   .catch((err) => console.log(err))
//   .finally(() => console.log("promis complected"));

// console.log("todo some other work");

// fetch("https://jsonplaceholder.typicode.com/users/1")
//   .then((abc) => abc.json())
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err))
//   .finally(() => {
//     console.log("fetch is complected");
//   });

// const userContainer = document.getElementById("users");

// async function getData() {
//   try {
//     const response = await fetch(
//       "https://jsonplaceholder.typicode.com/users/1",
//     );
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log("The fetch is complected");
//   }
// }

// const usersData = getData();

// document.createElement("div");

// function counterA() {
//   let count = 0;
//   return function () {
//     count++;
//     return count;
//   };
// }

// const counter1 = counterA();
// console.log(counter1());
// console.log(counter1());
// console.log(counter1());
// console.log(counter1());

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     return `Hi i'm ${this.name}`;
//   }

//   getUserDetails() {
//     return `User name is ${this.name} and age is ${this.age}`;
//   }
// }

// class Student extends Person {
//   constructor(name, age, rollNo) {
//     super(name, age);
//     this.rollNo = rollNo;
//   }

//   greetStudentDetails() {
//     return `username is ${this.name} age is ${this.age} and rollNo is ${this.rollNo}`;
//   }

//   getResult() {
//     this.writeTheExam();
//     this.passTheExam();
//     console.log("Student Get Result");
//   }

//   writeTheExam() {
//     console.log("Stuendt write the exame");
//   }

//   passTheExam() {
//     console.log("Student Pass the exame");
//   }
// }

// const userA = new Student("John", 20, 123);
// console.log(userA.greet());
// userA.getResult();
