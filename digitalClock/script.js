// const clock = document.getElementById("clock");
// const stopBtn = document.getElementById("stopBtn");
// const startBtn = document.getElementById("startBtn");
// const divContainer = document.getElementById("container");

// let timerId;

// const addZero = (num) => {
//   if (num < 10) {
//     return "0" + num;
//   }
//   return num;
// };

// function updateClock() {
//   const now = new Date();
//   const h = addZero(now.getHours());
//   const m = addZero(now.getMinutes());
//   const s = addZero(now.getSeconds());
//   clock.textContent = h + ":" + m + ":" + s;
// }

// startBtn.addEventListener("click", () => {
//   divContainer.innerHTML = "";
//   const currentTime = new Date();
//   divContainer.innerHTML = `<p>The user click on start button at ${currentTime}</p>`;
//   timerId = setInterval(updateClock, 1000);
// });

// stopBtn.addEventListener("click", () => {
//   clearInterval(timerId);
//   divContainer.innerHTML = "";
//   const para = document.createElement("p");
//   para.textContent = "The colck is stopped at " + new Date();
//   divContainer.appendChild(para);
// });

// let fruits = ["apple", "banana", "mango"];

// for (let abc of fruits) {
//   console.log(abc);
// }

// let name = "Javascript@";
// console.log(name[0]);
// console.log(name[4]);
// console.log(name.length);
// console.log(name.toUpperCase());
// console.log(name.toLowerCase());
// console.log(name.includes("@"));
// console.log(name.trim());
// console.log(name.slice(0, 4));

// let name = "john";
// let age = 20;

// console.log("HI, My name is " + name + " and I am " + age + " years old");
// console.log(`Hi, MY name is ${name} and I am ${age} years old`);

// console.log(Math.random());
// console.log(Math.floor(2.8));
// console.log(Math.ceil(2.1));
// console.log(Math.round(2.6));

// console.log(Math.floor(Math.random() * 10 + 1));

// let marks = 70;
// if (marks > 50) {
//   console.log("pass");
// } else {
//   console.log("Fail");
// }

// marks > 50 ? console.log("Pass") : console.log("Fail");

// let user = {
//   name: "john",
//   age: 20,
//   city: "Hyderabad",
// };

// const { name, age } = user;
// console.log(user.name);
// console.log(name);
// console.log(age);

// let arr = ["red", "blue", "green", "white"];
// let [first, seconde, asdfk] = arr;

// console.log(asdfk);
